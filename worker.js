
import { DurableObject } from "cloudflare:workers";

const MAX = 10;
const SIZE = 2000;
const CD = { sword: 500, spear: 800, bow: 900, bomb: 2500 };
const SKILL_CD = { dash: 2000, shield: 8000, heal: 10000 };
const SESSION_DAYS = 30;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}

function randomToken() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
}

function normalizeNick(n) {
  return String(n || "").trim().toLocaleLowerCase("ru");
}

function validNick(n) {
  return n.length >= 3 &&
    n.length <= 20 &&
    /^[\p{L}\p{N}_]+$/u.test(n);
}

async function hashPassword(password, salt) {
  const enc = new TextEncoder();

  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  const bits = await crypto.subtle.deriveBits({
    name: "PBKDF2",
    salt,
    iterations: 100000,
    hash: "SHA-256"
  }, key, 256);

  return Array.from(new Uint8Array(bits), b =>
    b.toString(16).padStart(2, "0")
  ).join("");
}

function randomSalt() {
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  return b;
}

function saltHex(b) {
  return Array.from(b, x => x.toString(16).padStart(2, "0")).join("");
}

function hexBytes(s) {
  const out = new Uint8Array(s.length / 2);

  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(s.slice(i * 2, i * 2 + 2), 16);
  }

  return out;
}

export default {
  async fetch(req, env) {
    const path = new URL(req.url).pathname;

    if (path.startsWith("/api/")) {
      return env.ROOM.get(
        env.ROOM.idFromName("main")
      ).fetch(req);
    }

    if (path !== "/ws") {
      return new Response("Not found", { status: 404 });
    }

    if (req.headers.get("Upgrade") !== "websocket") {
      return new Response("WebSocket only", { status: 426 });
    }

    return env.ROOM.get(
      env.ROOM.idFromName("main")
    ).fetch(req);
  }
};

export class Room extends DurableObject {

  players() {
    return this.ctx.getWebSockets().filter(w => {
      try {
        return w.readyState === 1 &&
          !!w.deserializeAttachment();
      } catch {
        return false;
      }
    });
  }

  send(msg, except) {
    const s = JSON.stringify(msg);

    for (const w of this.players()) {
      if (w !== except) {
        try {
          w.send(s);
        } catch {}
      }
    }
  }

  async fetch(req) {
    try {
      return await this.handleRequest(req);
    } catch (error) {
      console.error(
        "SHARIKI SERVER ERROR:",
        error?.stack || error
      );

      return json({
        error: "Внутренняя ошибка сервера",
        debug: String(error?.message || error)
      }, 500);
    }
  }

  async handleRequest(req) {
    const path = new URL(req.url).pathname;

    if (path.startsWith("/api/")) {

      if (req.method !== "POST" && path !== "/api/me") {
        return json({
          error: "Метод не поддерживается"
        }, 405);
      }

      if (path === "/api/me") {
        const token = (req.headers.get("Authorization") || "")
          .replace(/^Bearer\s+/i, "");

        const session = token
          ? await this.ctx.storage.get("session:" + token)
          : null;

        if (!session || session.expires < Date.now()) {
          if (session) {
            await this.ctx.storage.delete("session:" + token);
          }

          return json({ error: "Сессия истекла" }, 401);
        }

        return json({ nickname: session.nickname });
      }

      let body;

      try {
        body = await req.json();
      } catch {
        return json({ error: "Некорректный запрос" }, 400);
      }

      const nickname = String(body.nickname || "").trim();
      const password = String(body.password || "");

      if (!validNick(nickname)) {
        return json({
          error: "Никнейм должен быть 3–20 символов: буквы, цифры или _"
        }, 400);
      }

      if (password.length < 5 || password.length > 18) {
        return json({
          error: "Пароль должен быть от 5 до 18 символов"
        }, 400);
      }

      const key = "account:" + normalizeNick(nickname);

      if (path === "/api/register") {
        const existing = await this.ctx.storage.get(key);

        if (existing) {
          return json({
            error: "Этот никнейм уже занят"
          }, 409);
        }

        const salt = randomSalt();
        const hash = await hashPassword(password, salt);

        const account = {
          nickname,
          salt: saltHex(salt),
          hash,
          created: Date.now()
        };

        await this.ctx.storage.put(key, account);

        const token = randomToken();

        await this.ctx.storage.put("session:" + token, {
          nickname,
          expires: Date.now() + SESSION_DAYS * 86400000
        });

        return json({ token, nickname }, 201);
      }

      if (path === "/api/login") {
        const account = await this.ctx.storage.get(key);

        if (!account) {
          return json({
            error: "Неверный никнейм или пароль"
          }, 401);
        }

        const hash = await hashPassword(
          password,
          hexBytes(account.salt)
        );

        if (hash !== account.hash) {
          return json({
            error: "Неверный никнейм или пароль"
          }, 401);
        }

        const token = randomToken();

        await this.ctx.storage.put("session:" + token, {
          nickname: account.nickname,
          expires: Date.now() + SESSION_DAYS * 86400000
        });

        return json({
          token,
          nickname: account.nickname
        });
      }

      return json({ error: "Неизвестный адрес" }, 404);
    }

    if (path !== "/ws") {
      return new Response("Not found", { status: 404 });
    }

    if (req.headers.get("Upgrade") !== "websocket") {
      return new Response("WebSocket only", { status: 426 });
    }

    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];

    this.ctx.acceptWebSocket(server);

    return new Response(null, {
      status: 101,
      webSocket: client
    });
  }

  async webSocketMessage(ws, raw) {
    if (typeof raw !== "string" || raw.length > 600) return;

    let m;

    try {
      m = JSON.parse(raw);
    } catch {
      return;
    }

    if (!m) return;

    let p = ws.deserializeAttachment();

    if (!p) {
      if (m.t !== "join") return;

      const token = String(m.token || "");

      const session = token
        ? await this.ctx.storage.get("session:" + token)
        : null;

      if (!session || session.expires < Date.now()) {
        ws.send(JSON.stringify({
          t: "auth",
          error: "Войди в аккаунт заново"
        }));

        ws.close(1008, "Authentication required");
        return;
      }

      const others = this.players();

      if (others.length >= MAX) {
        ws.send('{"t":"full"}');
        ws.close(1000);
        return;
      }

      p = {
        id: crypto.randomUUID(),
        name: session.nickname,
        color: `hsl(${Math.floor(Math.random() * 360)} 80% 55%)`,
        x: 900 + Math.random() * 200,
        y: 900 + Math.random() * 200,
        hp: 100,
        hit: 0,
        w: Object.hasOwn(CD, m.w) ? m.w : "sword",
        seen: Date.now(),
        ab: Object.hasOwn(SKILL_CD, m.ab) ? m.ab : "dash",
        used: 0,
        shield: 0
      };

      ws.serializeAttachment(p);

      await this.ctx.storage.setAlarm(Date.now() + 5000);

      const list = this.players().map(w =>
        w.deserializeAttachment()
      );

      ws.send(JSON.stringify({
        t: "hi",
        id: p.id,
        p,
        list
      }));

      this.send({ t: "add", p }, ws);

      this.send({
        t: "chat",
        sys: true,
        text: `👋 ${p.name} присоединился`
      });

      return;
    }

    p.seen = Date.now();
    ws.serializeAttachment(p);

    if (m.t === "skill") {
      if (
        p.hp <= 0 ||
        p.ab === "dash" ||
        Date.now() - p.used < SKILL_CD[p.ab]
      ) return;

      if (p.ab === "heal" && p.hp >= 100) return;

      p.used = Date.now();

      if (p.ab === "shield") {
        p.shield = Date.now() + 2000;
      } else {
        p.hp = Math.min(100, p.hp + 30);
      }

      ws.serializeAttachment(p);
      this.send({ t: "skill", id: p.id, ab: p.ab });

      if (p.ab === "heal") {
        this.send({
          t: "hp",
          id: p.id,
          hp: p.hp
        });
      }
    }

    else if (m.t === "attack" && Number.isFinite(m.a)) {
      if (p.hp <= 0 || Date.now() - p.hit < CD[p.w]) return;

      p.hit = Date.now();
      ws.serializeAttachment(p);

      this.send({ t: "swing", id: p.id, a: m.a });

      if (p.w === "bow") {
        this.arrow(p, m.a);
      }

      else if (p.w === "bomb") {
        this.bomb(p, m.a);
      }

      else {
        const [range, width, dmg] = p.w === "spear"
          ? [140, 0.35, 35]
          : [95, 1.2, 25];

        this.damage(p, dmg, q => {
          const x = q.x - p.x;
          const y = q.y - p.y;
          const d = Math.atan2(y, x) - m.a;

          return q.id !== p.id &&
            Math.hypot(x, y) <= range &&
            Math.abs(
              Math.atan2(Math.sin(d), Math.cos(d))
            ) <= width;
        });
      }
    }

    else if (
      p.hp > 0 &&
      m.t === "move" &&
      Number.isFinite(m.x) &&
      Number.isFinite(m.y)
    ) {
      p.x = Math.max(0, Math.min(SIZE, m.x));
      p.y = Math.max(0, Math.min(SIZE, m.y));

      ws.serializeAttachment(p);

      this.send({
        t: "move",
        id: p.id,
        x: p.x,
        y: p.y
      }, ws);
    }

    else if (m.t === "chat") {
      const text = String(m.text || "").trim().slice(0, 120);

      if (text) {
        this.send({
          t: "chat",
          name: p.name,
          color: p.color,
          text
        });
      }
    }
  }

  damage(p, dmg, test) {
    let count = 0;

    for (const w of this.players()) {
      const q = w.deserializeAttachment();

      if (q.hp <= 0 || !test(q)) continue;

      count++;

      if (q.shield > Date.now()) continue;

      q.hp = Math.max(0, q.hp - dmg);
      w.serializeAttachment(q);

      this.send({
        t: "hp",
        id: q.id,
        hp: q.hp,
        by: p.name
      });

      if (!q.hp) {
        this.send({
          t: "chat",
          sys: true,
          text: q.id === p.id
            ? `💥 ${p.name} подорвал себя`
            : `⚔️ ${p.name} победил ${q.name}`
        });
      }
    }

    return count;
  }

  arrow(p, a) {
    this.send({
      t: "arrow",
      x: p.x,
      y: p.y,
      a
    });

    let x = p.x;
    let y = p.y;
    let steps = 0;

    const fly = () => {
      x += Math.cos(a) * 30;
      y += Math.sin(a) * 30;

      const hit = this.damage(p, 20, q =>
        q.id !== p.id &&
        Math.hypot(q.x - x, q.y - y) < 32
      );

      if (hit) {
        this.send({ t: "stop", x, y });
      } else if (++steps < 18) {
        setTimeout(fly, 50);
      }
    };

    setTimeout(fly, 50);
  }

  bomb(p, a) {
    const x = p.x + Math.cos(a) * 180;
    const y = p.y + Math.sin(a) * 180;

    this.send({ t: "bomb", x, y });

    setTimeout(() => {
      this.damage(p, 50, q =>
        Math.hypot(q.x - x, q.y - y) < 115
      );
    }, 1200);
  }

  async alarm() {
    for (const w of this.players()) {
      if (
        Date.now() - w.deserializeAttachment().seen > 8000
      ) {
        this.leave(w);
      }
    }

    if (this.players().length) {
      await this.ctx.storage.setAlarm(Date.now() + 5000);
    }
  }

  webSocketClose(ws) {
    this.leave(ws);
  }

  webSocketError(ws) {
    this.leave(ws);
  }

  leave(ws) {
    let p;

    try {
      p = ws.deserializeAttachment();
    } catch {
      p = null;
    }

    if (p) {
      ws.serializeAttachment(null);
      this.send({ t: "del", id: p.id }, ws);
    }

    try {
      ws.close(1000);
    } catch {}
  }
}
