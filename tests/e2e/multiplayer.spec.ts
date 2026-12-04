import { test, expect, type Browser, type Page, type TestInfo } from '@playwright/test';
import type { RoomPlayer, RoomState } from '../../src/shared/room';

// Multiplayer UI is hidden for the Kiroween submission; skip these E2E tests
// (the file is kept intact for post-hackathon re-enablement).
test.beforeEach(() => {
  test.skip(true, 'Multiplayer UI hidden for Kiroween submission');
});

// In-memory stand-in for /api/rooms, shared by every browser context in a test.
// Each context is a different Reddit user; the "server" derives identity from the
// context, never from the request body, exactly like src/server/routes/rooms.ts.
type FakeServer = { room: RoomState | null };

const option = (o: string[], correct: number) => ({ options: o, correct, drop: [0, 1, 2, 3].filter((i) => i !== correct).slice(0, 2) });
const CARDS = ['手紙', '大丈夫', '勉強', '新聞', '先生'].map((form, i) => ({
  word: {
    id: i + 1, form, zhForm: form, reading: `r${i}`, pinyin: `p${i}`, ja: `ja${i}`, zh: `zh${i}`,
    relation: 'false' as const, category: 'false', example: '', facts: [`fact ${i}`],
  },
  ...option([`ja${i}`, 'map', 'book', 'tree'], 0),
  zh: option(['map', `zh${i}`, 'book', 'tree'], 1),
}));

function viewFor(room: RoomState, me: string): RoomState {
  const role = room.players.find((p) => p.id === me)?.role ?? 'player';
  const channel = role === 'spectator' ? 'spectators' : 'players';
  const players = room.players.map((p) =>
    room.phase === 'question' && p.id !== me && p.choice !== null ? { ...p, choice: -1 } : p
  );
  return { ...room, players, chat: room.chat.filter((m) => m.channel === channel) };
}

function handle(server: FakeServer, me: string, name: string, path: string, body: Record<string, unknown>) {
  const reveal = (room: RoomState) => {
    const card = room.cards[room.round - 1];
    room.phase = 'reveal';
    for (const p of room.players) {
      const right = p.dir === 'ja2zh' ? card?.zh.correct : card?.correct;
      if (p.role === 'player' && p.choice === right) p.score += 100;
    }
  };
  if (path === '/api/rooms') {
    const host: RoomPlayer = { id: me, name, dir: 'zh2ja', role: 'player', score: 0, choice: null };
    server.room = { code: 'PARTY', phase: 'waiting', round: 0, creatorId: me, cards: [], players: [host], chat: [], deadline: 0 };
    return { status: 201, room: server.room };
  }
  const room = server.room;
  if (!room || !path.startsWith('/api/rooms/PARTY')) return { status: 404 };
  const action = path.split('/')[4] ?? '';
  const self = room.players.find((p) => p.id === me);
  if (action === 'join' && !self) {
    room.players.push({ id: me, name, dir: 'zh2ja', role: room.phase === 'waiting' ? 'player' : 'spectator', score: 0, choice: null });
  } else if (action === 'start' && me === room.creatorId) {
    Object.assign(room, { cards: CARDS, round: 1, phase: 'question', deadline: Date.now() + 600_000 });
  } else if (action === 'answer' && self?.role === 'player' && self.choice === null && room.phase === 'question') {
    self.choice = Number(body.choice);
    if (room.players.filter((p) => p.role === 'player').every((p) => p.choice !== null)) reveal(room);
  } else if (action === 'next' && me === room.creatorId) {
    if (room.phase === 'question') reveal(room);
    else if (room.phase === 'reveal') {
      Object.assign(room, { round: room.round + 1, phase: 'question', deadline: Date.now() + 600_000 });
      for (const p of room.players) Object.assign(p, { role: 'player', choice: null });
    }
  } else if (action === 'chat' && self) {
    const channel = self.role === 'spectator' ? 'spectators' : 'players';
    room.chat.push({ id: `${room.chat.length}`, name: self.name, text: String(body.text), channel });
  }
  return { status: 200, room };
}

async function seat(browser: Browser, testInfo: TestInfo, server: FakeServer, me: string, name: string) {
  const ctx = await browser.newContext({
    baseURL: 'http://127.0.0.1:5173',
    viewport: testInfo.project.use.viewport ?? { width: 1280, height: 800 },
  });
  const page = await ctx.newPage();
  page.on('pageerror', (err) => {
    throw err;
  });
  await page.addInitScript(() => {
    const w = window as unknown as Record<string, unknown>;
    w.__DEVIT_WEB_CLIENT__ = { requestExpandedMode: () => {}, navigateTo: () => {}, showToast: () => {}, showForm: () => {} };
    w.__TEST_PAUSE_TIMER__ = true;
  });
  await page.route('**/api/rooms**', async (route) => {
    const req = route.request();
    const path = new URL(req.url()).pathname;
    const body = req.method() === 'POST' ? JSON.parse(req.postData() || '{}') : {};
    const { status, room } = handle(server, me, name, path, body);
    if (!room) return route.fulfill({ status, json: { message: 'Room not found' } });
    return route.fulfill({ status, json: { room: viewFor(room, me), me } });
  });
  await page.goto('/game.html', { waitUntil: 'domcontentloaded' });
  await expect(page.getByTestId('start-button')).toBeVisible({ timeout: 15000 });
  return { ctx, page };
}

const POLL = { timeout: 10000 };

async function openChat(page: Page) {
  const toggle = page.getByTestId('room-chat-toggle');
  if ((await toggle.getAttribute('aria-expanded')) !== 'true') await toggle.click();
}

test('3 players: lobby, mid-round spectator, isolated chat, host-only advance', async ({ browser }, testInfo) => {
  test.setTimeout(120_000);
  const server: FakeServer = { room: null };
  const alice = await seat(browser, testInfo, server, 't2_alice', 'HostAlice');
  const bob = await seat(browser, testInfo, server, 't2_bob', 'PlayerBob');
  const cara = await seat(browser, testInfo, server, 't2_cara', 'SpectatorCara');

  // Host creates; Bob joins in the lobby; Alice's lobby updates by polling.
  await alice.page.getByTestId('create-room-button').click();
  await expect(alice.page.getByTestId('room-code-badge')).toContainText('ROOM PARTY · 1P');
  await bob.page.getByTestId('join-room-input').fill('party');
  await bob.page.getByTestId('join-room-button').click();
  await expect(bob.page.getByTestId('room-player-list')).toContainText('HostAlice (Host)');
  await expect(bob.page.getByTestId('room-start-button')).toHaveCount(0);
  await expect(alice.page.getByTestId('room-code-badge')).toContainText('2P', POLL);

  // Host deals; both players get four answers that fit the screen.
  await alice.page.getByTestId('room-start-button').click();
  for (const { page } of [alice, bob]) {
    await expect(page.getByTestId('room-round')).toHaveText('Round 1 / 5', POLL);
    for (let i = 0; i < 4; i++) await expect(page.getByTestId(`answer-option-${i}`)).toBeInViewport();
    await expect(page.getByTestId('room-chat-toggle')).toBeInViewport();
  }

  // Cara joins mid-round: spectator, no answer buttons.
  await cara.page.getByTestId('join-room-input').fill('PARTY');
  await cara.page.getByTestId('join-room-button').click();
  await expect(cara.page.getByTestId('spectator-badge')).toBeVisible();
  await expect(cara.page.getByTestId('answer-option-0')).toHaveCount(0);

  // Spectator and player chats never cross.
  await openChat(cara.page);
  await cara.page.getByTestId('room-chat-input').fill('secret spectator msg');
  await cara.page.getByTestId('room-chat-send').click();
  await expect(cara.page.getByTestId('room-chat-list')).toContainText('secret spectator msg');
  await openChat(bob.page);
  await bob.page.getByTestId('room-chat-input').fill('good luck table');
  await bob.page.getByTestId('room-chat-send').click();
  await openChat(alice.page);
  await expect(alice.page.getByTestId('room-chat-list')).toContainText('good luck table', POLL);
  await expect(alice.page.getByTestId('room-chat-list')).not.toContainText('secret spectator msg');
  await expect(cara.page.getByTestId('room-chat-list')).not.toContainText('good luck table');

  // Both players answer -> reveal; only the host may advance.
  await alice.page.getByTestId('answer-option-0').click();
  await bob.page.getByTestId('answer-option-2').click();
  for (const { page } of [alice, bob, cara]) await expect(page.getByTestId('reveal-card')).toBeVisible(POLL);
  await expect(bob.page.getByTestId('next-card-button')).toBeDisabled();
  await expect(alice.page.getByTestId('room-round-results')).toContainText('✅ HostAlice · 100');
  await expect(alice.page.getByTestId('room-round-results')).toContainText('❌ PlayerBob · 0');

  // Next card promotes Cara to player.
  await alice.page.getByTestId('next-card-button').click();
  await expect(cara.page.getByTestId('room-round')).toHaveText('Round 2 / 5', POLL);
  await expect(cara.page.getByTestId('spectator-badge')).toHaveCount(0);
  await expect(cara.page.getByTestId('answer-option-0')).toBeVisible();
  await expect(cara.page.getByTestId('room-chat-toggle')).toContainText('Table Chat');

  // Exit returns to the normal start screen.
  await bob.page.getByTestId('room-exit-button').click();
  await expect(bob.page.getByTestId('start-button')).toBeVisible();

  await Promise.all([alice.ctx.close(), bob.ctx.close(), cara.ctx.close()]);
});

test('joining an unknown room shows an error and stays on the start screen', async ({ browser }, testInfo) => {
  const server: FakeServer = { room: null };
  const { ctx, page } = await seat(browser, testInfo, server, 't2_solo', 'Solo');
  await page.getByTestId('join-room-input').fill('NOPE1');
  await page.getByTestId('join-room-button').click();
  await expect(page.getByTestId('room-error')).toHaveText('Room not found');
  await expect(page.getByTestId('start-button')).toBeVisible();
  await ctx.close();
});
