import { DurableObject } from "cloudflare:workers";
const MAX = 7, SIZE = 2000;

export default {
  fetch(req, env) {
    if (new URL(req.url).pathname !== "/ws") return new Response("Not found", { status: 404 });
    if (req.headers.get("Upgrade") !== "websocket") return new Response("WebSocket only", { status: 426 });
    return env.ROOM.get(env.ROOM.idFromName("main")).fetch(req);
  }
};

export class Room extends DurableObject {
  players() {
    return this.ctx.getWebSockets().filter(w => w.readyState === 1 && w.deserializeAttachment());
  }
  send(msg, except) {
    const s = JSON.stringify(msg);
    for (const w of this.players()) if (w !== except) try { w.send(s); } catch {}
  }
  fetch(req) {
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    return new Response(null, { status: 101, webSocket: client });
  }
  webSocketMessage(ws, raw) {
    if (typeof raw !== "string" || raw.length > 600) return;
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m) return;
    let p = ws.deserializeAttachment();
    if (!p) {
      if (m.t !== "join") return;
      const others = this.players();
      if (others.length >= MAX) { ws.send('{"t":"full"}'); ws.close(1000); return; }
      p = {
        id: crypto.randomUUID(),
        name: String(m.name || "").trim().slice(0, 12) || "Шарик",
        color: `hsl(${Math.floor(Math.random() * 360)} 80% 55%)`,
        x: 900 + Math.random() * 200, y: 900 + Math.random() * 200
      };
      ws.serializeAttachment(p);
      ws.send(JSON.stringify({ t: "hi", id: p.id, list: this.players().map(w => w.deserializeAttachment()) }));
      this.send({ t: "add", p }, ws);
      return;
    }
    if (m.t === "move" && Number.isFinite(m.x) && Number.isFinite(m.y)) {
      p.x = Math.max(0, Math.min(SIZE, m.x));
      p.y = Math.max(0, Math.min(SIZE, m.y));
      ws.serializeAttachment(p);
      this.send({ t: "move", id: p.id, x: p.x, y: p.y }, ws);
    } else if (m.t === "chat") {
      const text = String(m.text || "").trim().slice(0, 120);
      if (text) this.send({ t: "chat", name: p.name, color: p.color, text });
    }
  }
  webSocketClose(ws) { this.leave(ws); }
  webSocketError(ws) { this.leave(ws); }
  leave(ws) {
    const p = ws.deserializeAttachment();
    if (p) this.send({ t: "del", id: p.id }, ws);
    try { ws.close(1000); } catch {}
  }
}
