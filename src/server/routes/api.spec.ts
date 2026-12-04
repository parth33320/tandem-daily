import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

const devvit = vi.hoisted(() => {
  const store = new Map<string, string>();
  return {
    store,
    context: {
      postId: "t3_post1" as string | undefined,
      subredditName: "tandemdaily" as string | undefined,
      userId: "t2_alice" as string | undefined,
    },
    redis: {
      get: vi.fn(async (k: string) => store.get(k)),
      set: vi.fn(async (k: string, v: string) => {
        store.set(k, v);
        return "OK";
      }),
      hGetAll: vi.fn(async (_k: string): Promise<Record<string, string>> => ({})),
      hIncrBy: vi.fn(async () => 1),
      incrBy: vi.fn(async () => 1),
    },
    reddit: {
      getCurrentUsername: vi.fn(async (): Promise<string | undefined> => "alice"),
      setUserFlair: vi.fn(async () => ({})),
      submitComment: vi.fn(async (_opts: { id: string; text: string; runAs?: string }) => ({ id: "t1_c1" })),
    },
  };
});

vi.mock("@devvit/web/server", () => ({
  context: devvit.context,
  redis: devvit.redis,
  reddit: devvit.reddit,
}));

const { api } = await import("./api");

// 2025-01-10 → puzzle #10, yesterday is #9.
const TODAY = new Date("2025-01-10T12:00:00Z");

const post = (path: string, body: unknown) =>
  api.request(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(TODAY);
  devvit.store.clear();
  devvit.context.postId = "t3_post1";
  devvit.context.subredditName = "tandemdaily";
  devvit.context.userId = "t2_alice";
  vi.clearAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("GET /daily", () => {
  it("returns 400 when the post id is missing", async () => {
    devvit.context.postId = undefined;
    const res = await api.request("/daily");
    expect(res.status).toBe(400);
  });

  it("serves 5 cards, parsed stats, streak and played flag", async () => {
    devvit.store.set("streak:alice", "4");
    devvit.store.set("played:alice:10", "1");
    devvit.redis.hGetAll.mockImplementation(async (k: string): Promise<Record<string, string>> => (k === "stats:10:0" ? { "0": "3", "2": "1" } : {}));

    const res = await api.request("/daily");
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data).toMatchObject({ type: "daily", puzzleNumber: 10, seed: "2025-01-10", username: "alice", streak: 4, alreadyPlayed: true });
    expect(data.cards).toHaveLength(5);
    expect(new Set(data.cards.map((c: { word: { id: number } }) => c.word.id)).size).toBe(5);
    expect(data.cards[0].word.relation).not.toBe("false");
    expect(data.stats.card_0).toEqual({ "0": 3, "2": 1 });
    expect(Object.keys(data.stats)).toHaveLength(5);
  });

  it("deals the same hand for everyone on the same day", async () => {
    const a = await (await api.request("/daily")).json();
    devvit.reddit.getCurrentUsername.mockResolvedValueOnce("bob");
    const b = await (await api.request("/daily")).json();
    expect(b.cards.map((c: { word: { id: number } }) => c.word.id)).toEqual(
      a.cards.map((c: { word: { id: number } }) => c.word.id)
    );
  });

  it("answers 400 with a message when Redis fails", async () => {
    devvit.redis.get.mockRejectedValueOnce(new Error("redis down"));
    const res = await api.request("/daily");
    expect(res.status).toBe(400);
    expect((await res.json()).message).toContain("redis down");
  });
});

describe("POST /score", () => {
  const body = {
    puzzleNumber: 10,
    score: 300,
    direction: "zh2ja",
    answers: [
      { cardIdx: 0, choiceIdx: 1, correct: true },
      { cardIdx: 1, choiceIdx: 3, correct: false },
    ],
  };

  it("starts a 1-day streak, marks the day played and records votes", async () => {
    const res = await post("/score", body);
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ type: "score", score: 300, streak: 1, flair: "🎴 Tandem Player" });
    expect(devvit.store.get("streak:alice")).toBe("1");
    expect(devvit.store.get("played:alice:10")).toBe("1");
    expect(devvit.redis.hIncrBy).toHaveBeenCalledWith("stats:10:0", "1", 1);
    expect(devvit.redis.hIncrBy).toHaveBeenCalledWith("stats:10:1", "3", 1);
    expect(devvit.reddit.setUserFlair).toHaveBeenCalledWith({
      subredditName: "tandemdaily",
      username: "alice",
      text: "🎴 Tandem Player",
    });
  });

  it("extends the streak when yesterday was played", async () => {
    devvit.store.set("streak:alice", "6");
    devvit.store.set("played:alice:9", "1");
    const data = await (await post("/score", body)).json();
    expect(data.streak).toBe(7);
    expect(data.flair).toBe("🔥 Week Streak");
  });

  it("resets the streak after a missed day", async () => {
    devvit.store.set("streak:alice", "12");
    const data = await (await post("/score", body)).json();
    expect(data.streak).toBe(1);
  });

  it.each([
    [500, "0", "⭐ Perfect Day"],
    [500, "6", "🏆 Tandem Master"],
    [200, "29", "💎 Month Streak"],
  ])("awards the right flair (score %i, prior streak %s)", async (score, prior, flair) => {
    devvit.store.set("streak:alice", prior);
    devvit.store.set("played:alice:9", "1");
    const data = await (await post("/score", { ...body, score })).json();
    expect(data.flair).toBe(flair);
  });

  it("rejects a second submission on the same day", async () => {
    devvit.store.set("played:alice:10", "1");
    const res = await post("/score", body);
    expect(res.status).toBe(400);
    expect((await res.json()).message).toBe("Already played today");
    expect(devvit.redis.hIncrBy).not.toHaveBeenCalled();
  });

  it("requires a logged-in user", async () => {
    devvit.reddit.getCurrentUsername.mockResolvedValueOnce(undefined);
    expect((await post("/score", body)).status).toBe(400);
  });

  it("still succeeds when setting flair fails", async () => {
    devvit.reddit.setUserFlair.mockRejectedValueOnce(new Error("no perms"));
    const res = await post("/score", body);
    expect(res.status).toBe(200);
  });
});

describe("POST /share", () => {
  const body = { score: 400, emoji: "🟩🟩🟥🟩🟩" };

  it("comments as the user out of 500, with the server's puzzle number and streak", async () => {
    devvit.store.set("streak:alice", "3");
    const data = await (await post("/share", body)).json();
    expect(data).toEqual({ type: "share", commentId: "t1_c1", ok: true });
    expect(devvit.reddit.submitComment).toHaveBeenCalledWith({
      id: "t3_post1",
      text: "Tandem Daily #10 · 400/500 🟩🟩🟥🟩🟩 · 🔥 3-day streak",
      runAs: "USER",
    });
  });

  it("ignores a client-claimed puzzle number, max score and streak", async () => {
    devvit.store.set("streak:alice", "1");
    await post("/share", { ...body, puzzleNumber: 999, maxScore: 5, streak: 365 });
    const text = devvit.reddit.submitComment.mock.calls[0]?.[0].text;
    expect(text).toBe("Tandem Daily #10 · 400/500 🟩🟩🟥🟩🟩 · 🔥 1-day streak");
  });

  it("refuses logged-out visitors instead of commenting as the app", async () => {
    devvit.context.userId = undefined;
    const res = await post("/share", body);
    expect(res.status).toBe(401);
    expect(await res.json()).toMatchObject({ ok: false, error: "Log in to Reddit to share your score" });
    expect(devvit.reddit.submitComment).not.toHaveBeenCalled();
  });

  it.each([
    [{ score: 501, emoji: "🟩" }, "Invalid score"],
    [{ score: -20, emoji: "🟩" }, "Invalid score"],
    [{ score: 12.5, emoji: "🟩" }, "Invalid score"],
    [{ score: "100", emoji: "🟩" }, "Invalid score"],
    [{ score: 100, emoji: "visit spam.example" }, "Invalid result row"],
    [{ score: 100, emoji: "🟩🟩🟩🟩🟩🟩" }, "Invalid result row"],
  ])("rejects injected or out-of-range input %j", async (payload, error) => {
    const res = await post("/share", payload);
    expect(res.status).toBe(400);
    expect(await res.json()).toMatchObject({ ok: false, error });
    expect(devvit.reddit.submitComment).not.toHaveBeenCalled();
  });

  it("adds the t3_ prefix and names the user when falling back to the app account", async () => {
    devvit.context.postId = "post2";
    devvit.reddit.submitComment.mockRejectedValueOnce(new Error("user scope missing"));
    const data = await (await post("/share", body)).json();
    expect(data.ok).toBe(true);
    const calls = devvit.reddit.submitComment.mock.calls;
    expect(calls[1]?.[0]).toEqual({ id: "t3_post2", text: expect.stringMatching(/^u\/alice: Tandem Daily #10 · 400\/500/) });
  });

  it("returns ok:false with the error when both attempts fail", async () => {
    devvit.reddit.submitComment.mockRejectedValue(new Error("rate limited"));
    const data = await (await post("/share", body)).json();
    expect(data.ok).toBe(false);
    expect(data.error).toContain("rate limited");
  });

  it("returns 400 without a post id", async () => {
    devvit.context.postId = undefined;
    expect((await post("/share", body)).status).toBe(400);
  });
});
