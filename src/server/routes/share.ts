import { Hono } from "hono";
import { context, reddit, redis } from "@devvit/web/server";
import type { ShareResponse } from "../../shared/api";
import { getPuzzleNumber } from "../core/puzzle";

/**
 * POST /api/share: posts the player's result as a comment on the game post.
 *
 * Only the score and the 🟩/🟥 row come from the client, and both are validated.
 * The puzzle number and streak are read on the server, so a comment can't claim a
 * streak the player doesn't have. Logged-out visitors can't share: without this
 * check the old fallback let anyone make the app account comment anything.
 */
export const share = new Hono();

export const MAX_SCORE = 500;
const RESULT_ROW = /^(?:🟩|🟥){0,5}$/u;

type T3 = `t3_${string}`;
const isT3 = (id: string): id is T3 => id.startsWith("t3_");

const fail = (error: string): ShareResponse => ({ type: "share", commentId: "", ok: false, error });

export function shareText(opts: { puzzleNumber: number; score: number; emoji: string; streak: number }): string {
  const days = `${opts.streak}-day streak`;
  return `Tandem Daily #${opts.puzzleNumber} · ${opts.score}/${MAX_SCORE} ${opts.emoji} · 🔥 ${days}`;
}

share.post("/", async (c) => {
  const rawPostId = String(context.postId ?? "");
  if (!rawPostId) return c.json(fail("postId is required"), 400);
  const postId = isT3(rawPostId) ? rawPostId : `t3_${rawPostId}`;
  if (!isT3(postId)) return c.json(fail("postId is required"), 400);

  const username = context.userId ? await reddit.getCurrentUsername().catch(() => undefined) : undefined;
  if (!username) return c.json(fail("Log in to Reddit to share your score"), 401);

  const body: unknown = await c.req.json().catch(() => ({}));
  const fields = typeof body === "object" && body !== null ? { ...body } : {};
  const score = "score" in fields && typeof fields.score === "number" ? fields.score : NaN;
  const emoji = "emoji" in fields && typeof fields.emoji === "string" ? fields.emoji : "";
  if (!Number.isInteger(score) || score < 0 || score > MAX_SCORE) return c.json(fail("Invalid score"), 400);
  if (!RESULT_ROW.test(emoji)) return c.json(fail("Invalid result row"), 400);

  try {
    const streak = parseInt((await redis.get(`streak:${username}`)) ?? "0", 10) || 0;
    const text = shareText({ puzzleNumber: getPuzzleNumber(new Date()), score, emoji, streak });
    let comment;
    try {
      comment = await reddit.submitComment({ id: postId, text, runAs: "USER" });
    } catch {
      // The user hasn't granted comment permission: post as the app, but say who it's for.
      comment = await reddit.submitComment({ id: postId, text: `u/${username}: ${text}` });
    }
    return c.json<ShareResponse>({ type: "share", commentId: comment.id, ok: true });
  } catch (error) {
    console.error("API Share Error:", error);
    return c.json(fail(`Share failed: ${error instanceof Error ? error.message : "unknown error"}`));
  }
});
