
<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<title>Шарики</title>
<style>
*{box-sizing:border-box;margin:0}
body{overflow:hidden;background:#5aa845;font-family:system-ui,sans-serif;position:fixed;inset:0}
canvas{display:block;touch-action:none}
input,button{font:16px system-ui;border:0;border-radius:12px;padding:12px}
button{background:#ffd43b;font-weight:700}
#menu{position:fixed;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:14px;background:#2f6b2a;color:#fff}
#menu input,#menu button{width:240px;text-align:center}
#chat{position:fixed;top:8px;left:8px;width:min(300px,80vw);display:none}
#log{font-size:14px;color:#fff;background:#0006;border-radius:12px;padding:6px 10px;height:110px;overflow-y:auto;margin-bottom:6px;overflow-wrap:anywhere}
#form{display:flex;gap:6px}
#text{flex:1;min-width:0}
#hit{position:fixed;right:20px;bottom:30px;width:90px;height:90px;border-radius:50%;font-size:40px;display:none;touch-action:none;user-select:none}
#dash{position:fixed;right:125px;bottom:30px;width:70px;height:70px;border-radius:50%;font-size:30px;display:none;touch-action:none;user-select:none}
#menu .list{display:none;grid-template-columns:1fr 1fr;gap:8px;width:240px}
#menu .list.open{display:grid}
#menu .list button{width:auto;background:#fff3;color:#fff}
#menu .list button.on{background:#ffd43b;color:#000}
#menu .pick{background:#fff3;color:#fff}
#menu{overflow-y:auto;justify-content:safe center;padding:12px 0}
#exit{position:fixed;top:64px;right:8px;width:48px;height:48px;padding:0;font-size:22px;display:none}
#chatbtn{position:fixed;top:8px;right:8px;width:48px;height:48px;padding:0;font-size:22px;display:none}
#chatbtn.off{opacity:.5}
#menu #settings{display:none;flex-direction:column;align-items:center;gap:10px}
#menu #settings.open{display:flex}
#menu #hitbox.on{background:#ffd43b;color:#000}
#menu #hitbox,#menu #gear{background:#fff3;color:#fff}
#menu #help{position:absolute;top:12px;right:12px;width:48px;height:48px;padding:0;font-size:24px}
#info{position:fixed;inset:0;z-index:2;display:none;overflow-y:auto;background:#2f6b2a;color:#fff;padding:20px;line-height:1.45}
#info.open{display:block}
#info>div{max-width:420px;margin:0 auto}
#info h2{margin-bottom:8px}
#info h3{margin:16px 0 6px}
#info p{margin-bottom:6px}
#info button{width:100%;margin-top:16px}
#worldMenu{display:none;flex-direction:column;align-items:center;gap:12px;width:240px}
</style>
</head>
<body>
<canvas id="c"></canvas>
<div id="menu">
  <button id="help" aria-label="Об игре">?</button>
  <h1>Шарики</h1>
  <input id="name" maxlength="12" placeholder="Твой ник">
  <button id="wopen" class="pick"></button>
  <div id="weapons" class="list">
    <button data-w="sword" class="on">⚔️ Меч</button><button data-w="spear">🔱 Копьё</button><button data-w="bow">🏹 Лук</button><button data-w="bomb">💣 Бомба</button>
  </div>
  <button id="aopen" class="pick"></button>
  <div id="abilities" class="list">
    <button data-a="dash" class="on">💨 Рывок</button><button data-a="shield">🛡️ Щит</button><button data-a="heal">❤️ Лечение</button>
  </div>
  <button id="play">⚔️ PvP Арена</button>
  <button id="world">🌍 Открытый мир</button>
  <div id="worldMenu">
    <h2>Открытый мир</h2>
    <button id="onlineWorld">🌐 Онлайн</button>
    <button id="offlineWorld">👤 Офлайн</button>
    <button id="worldBack">Назад</button>
  </div>
  <button id="gear">⚙️ Настройки</button>
  <div id="settings">
    <button id="hitbox"></button>
  </div>
  <p id="status"></p>
</div>
<div id="info">
  <div>
    <h2>Шарики</h2>
    <p>Игра про простую драку: выбери оружие и сражайся с другими шариками. В комнате до 7 игроков.</p>
    <p><b>Версия:</b> 0.2.0</p>
    <h3>Оружие</h3>
    <p>У каждого игрока 100 здоровья.</p>
    <p>⚔️ <b>Меч</b>: урон 25, удар раз в 0,5 с. Бьёт близко, но широко.</p>
    <p>🔱 <b>Копьё</b>: урон 35, удар раз в 0,8 с. Бьёт дальше меча, но узко.</p>
    <p>🏹 <b>Лук</b>: урон 20, выстрел раз в 0,9 с. Бьёт дальше всех.</p>
    <p>💣 <b>Бомба</b>: урон 50, бросок раз в 2,5 с. Взрывается через 1,2 с и может ранить тебя самого.</p>
    <h3>Способности</h3>
    <p>💨 <b>Рывок</b>: быстрый бросок в сторону движения, раз в 2 с.</p>
    <p>🛡️ <b>Щит</b>: 2 с без урона, раз в 8 с.</p>
    <p>❤️ <b>Лечение</b>: +30 здоровья, раз в 10 с.</p>
    <h3>Телефон</h3>
    <p>Веди пальцем по полю, чтобы ходить. Удар идёт туда, куда смотрят глаза.</p>
    <h3>Компьютер</h3>
    <p>Ходить: WASD или стрелки. Целиться: мышь.</p>
    <p>Бить: левая кнопка мыши или пробел.</p>
    <p>Способность: Shift или E. Чат: Enter.</p>
    <h3>Кнопки</h3>
    <p>💬 Скрыть или показать чат. 🚪 Выйти в меню.</p>
    <button id="close">Назад</button>
  </div>
</div>
<button id="hit">⚔️</button>
<button id="dash">💨</button>
<button id="chatbtn" aria-label="Скрыть или показать чат">💬</button>
<button id="exit" aria-label="Выйти в меню">🚪</button>
<div id="chat">
  <div id="log"></div>
  <form id="form"><input id="text" maxlength="120" placeholder="Сообщение" autocomplete="off"><button>➤</button></form>
</div>
<script>
const $ = id => document.getElementById(id);
const cv = $("c"), g = cv.getContext("2d"), SIZE = 2000, R = 24;
let ws, me, players = {}, stick = null, dx = 0, dy = 0, lastSend = 0, sx, sy, prev = 0, dashEnd = 0, dashReady = 0;

function resize(){ cv.width = innerWidth; cv.height = innerHeight; }
addEventListener("resize", resize); resize();

let weapon = "sword", ability = "dash", arrows = [], bombs = [];

// Локальное сохранение настроек и отдельного слота открытого мира
const SAVE_KEY = "shariki_save_v1";

function loadSave() {
  try {
    return JSON.parse(localStorage.getItem(SAVE_KEY)) || {};
  } catch {
    return {};
  }
}

let saveData = loadSave();

if (!saveData.world) {
  saveData.world = {
    level: 1,
    xp: 0,
    coins: 0,
    health: 100,
    position: { x: 1000, y: 1000 },
    checkpoint: { x: 1000, y: 1000 },
    inventory: [],
    completedQuests: [],
    discoveredLocations: []
  };
}

function saveGame() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
  } catch (e) {
    console.error("Не удалось сохранить игру", e);
  }
}

function saveSettings() {
  saveData.settings = {
    name: $("name").value,
    weapon,
    ability
  };
  saveGame();
}

if (saveData.settings) {
  $("name").value = saveData.settings.name || "";
  weapon = saveData.settings.weapon || "sword";
  ability = saveData.settings.ability || "dash";

  document.querySelectorAll("[data-w]").forEach(b =>
    b.classList.toggle("on", b.dataset.w === weapon)
  );

  document.querySelectorAll("[data-a]").forEach(b =>
    b.classList.toggle("on", b.dataset.a === ability)
  );
}

let mouse = null, dashX = 0, dashY = 0;
const keys = new Set();
const SKILL_CD = { dash: 2000, shield: 8000, heal: 10000 };
const ICON = { dash: "💨", shield: "🛡️", heal: "❤️" };
const label = id => document.querySelector(`#${id} .on`).textContent;

function drawPicks(){
  $("wopen").textContent = "Оружие: " + label("weapons");
  $("aopen").textContent = "Способность: " + label("abilities");
  $("hit").textContent = label("weapons").split(" ")[0];
}
drawPicks();

function openList(id){
  for (const l of ["weapons", "abilities", "settings"]) {
    $(l).classList.toggle("open", l === id && !$(l).classList.contains("open"));
  }
}

$("wopen").onclick = () => openList("weapons");
$("aopen").onclick = () => openList("abilities");

for (const b of document.querySelectorAll("#menu .list button")) {
  b.onclick = () => {
    if (b.dataset.w) weapon = b.dataset.w;
    else ability = b.dataset.a;

    b.parentNode.querySelector(".on").classList.remove("on");
    b.classList.add("on");
    b.parentNode.classList.remove("open");
    drawPicks();
    saveSettings();
  };
}

$("name").addEventListener("change", saveSettings);

let showHitbox = false, showChat = true;

try {
  showHitbox = localStorage.getItem("hitbox") === "1";
} catch {}

function drawSetting(){
  $("hitbox").textContent = "Хитбоксы: " + (showHitbox ? "вкл" : "выкл");
  $("hitbox").classList.toggle("on", showHitbox);
}
drawSetting();

$("gear").onclick = () => openList("settings");

$("hitbox").onclick = () => {
  showHitbox = !showHitbox;
  drawSetting();
  try {
    localStorage.setItem("hitbox", showHitbox ? "1" : "0");
  } catch {}
};

$("chatbtn").onclick = () => {
  showChat = !showChat;
  $("chat").style.display = showChat ? "block" : "none";
  $("chatbtn").classList.toggle("off", !showChat);
  $("log").scrollTop = $("log").scrollHeight;
};

$("help").onclick = () => $("info").classList.add("open");
$("close").onclick = () => $("info").classList.remove("open");

const add = p => players[p.id] = {...p, tx:p.x, ty:p.y, lx:0, ly:1};

function toMenu(text){
  me = null;
  players = {};
  arrows = [];
  bombs = [];
  stick = null;
  dx = dy = 0;
  $("menu").style.display = "flex";
  $("chat").style.display = "none";
  $("hit").style.display = $("dash").style.display = $("chatbtn").style.display = $("exit").style.display = "none";
  keys.clear();
  mouse = null;
  dashEnd = dashReady = 0;
  $("play").disabled = false;
  $("status").textContent = text;
}

$("play").onclick = () => {
  $("play").disabled = true;
  $("status").textContent = "Подключаюсь…";
  let full = false;
  ws = new WebSocket(location.origin.replace("http", "ws") + "/ws");

  ws.onopen = () => {
    saveSettings();
    ws.send(JSON.stringify({t:"join", name:$("name").value, w:weapon, ab:ability}));
  };

  ws.onclose = () => toMenu(full ? "Комната занята: уже 7 игроков" : "Нет связи. Нажми «PvP Арена» ещё раз");

  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.t === "full") full = true;

    if (m.t === "hi") {
      players = {};
      m.list.forEach(add);
      me = players[m.id];
      $("menu").style.display = "none";
      $("chat").style.display = showChat ? "block" : "none";
      $("hit").style.display = $("dash").style.display = $("chatbtn").style.display = $("exit").style.display = "block";
      $("log").textContent = "";
    }

    if (m.t === "add") add(m.p);
    if (m.t === "del") delete players[m.id];

    const q = players[m.id];

    if (m.t === "move" && q) {
      q.tx = m.x;
      q.ty = m.y;
    }

    if (m.t === "swing" && q) {
      q.a = m.a;
      q.swing = performance.now();
    }

    if (m.t === "hp" && q) {
      if (m.hp < q.hp) q.hurt = performance.now();
      if (m.hp > q.hp) q.healed = performance.now();
      q.hp = m.hp;
      if (q === me && !q.hp) leaveGame("Тебя убил " + m.by);
    }

    if (m.t === "skill" && q) {
      if (m.ab === "shield") q.guard = performance.now() + 2000;
      if (q === me) dashReady = performance.now() + SKILL_CD[m.ab];
    }

    if (m.t === "arrow") arrows.push({x:m.x, y:m.y, a:m.a, t:performance.now()});

    if (m.t === "stop") {
      const now = performance.now();
      const off = r => Math.hypot(r.x + Math.cos(r.a) * (now - r.t) * .6 - m.x, r.y + Math.sin(r.a) * (now - r.t) * .6 - m.y);
      let best = 0;
      arrows.forEach((r, i) => {
        if (off(r) < off(arrows[best])) best = i;
      });
      arrows.splice(best, 1);
    }

    if (m.t === "bomb") bombs.push({x:m.x, y:m.y, t:performance.now()});

    if (m.t === "chat") {
      const line = document.createElement("div"), who = document.createElement("b");
      who.textContent = m.sys ? "" : (m.name || "Шарик") + ": ";
      if (m.color) who.style.color = m.color;
      line.append(who, document.createTextNode(m.text));
      $("log").append(line);
      $("log").scrollTop = $("log").scrollHeight;
    }
  };
};

function attack(){
  if (!me || me.hp <= 0 || !ws || ws.readyState !== 1) return;
  ws.send(JSON.stringify({t:"attack", a:Math.atan2(me.ly, me.lx)}));
}

$("hit").onpointerdown = e => {
  e.preventDefault();
  attack();
};

$("exit").onclick = () => leaveGame("");

function leaveGame(text){
  if (ws) {
    ws.onopen = ws.onmessage = ws.onclose = null;
    ws.close();
    ws = null;
  }
  toMenu(text);
}

addEventListener("pagehide", () => leaveGame(""));
document.addEventListener("visibilitychange", () => {
  if (document.hidden && ws) leaveGame("Ты вышел из игры");
});

setInterval(() => {
  if (me && ws && ws.readyState === 1) ws.send('{"t":"ping"}');
}, 2000);

function useSkill(){
  const now = performance.now();
  if (!me || me.hp <= 0 || now < dashReady) return;

  if (ability !== "dash") {
    if (ws.readyState === 1) ws.send('{"t":"skill"}');
    return;
  }

  const d = Math.hypot(dx, dy);
  dashX = d ? dx / d : me.lx;
  dashY = d ? dy / d : me.ly;
  dashEnd = now + 180;
  dashReady = now + SKILL_CD.dash;
}

$("dash").onpointerdown = e => {
  e.preventDefault();
  useSkill();
};

// Компьютер: клавиши по физическому расположению, раскладка не важна
const MOVE = {
  KeyW:[0,-1], KeyS:[0,1], KeyA:[-1,0], KeyD:[1,0],
  ArrowUp:[0,-1], ArrowDown:[0,1], ArrowLeft:[-1,0], ArrowRight:[1,0]
};

function keyMove(){
  let x = 0, y = 0;
  for (const k of keys) {
    x += MOVE[k][0];
    y += MOVE[k][1];
  }
  x = Math.sign(x);
  y = Math.sign(y);
  const d = Math.hypot(x, y) || 1;
  dx = x / d;
  dy = y / d;
}

addEventListener("keydown", e => {
  if (!me) return;
  if (e.target === $("text")) {
    if (e.code === "Escape") $("text").blur();
    return;
  }
  if (MOVE[e.code]) {
    e.preventDefault();
    keys.add(e.code);
    keyMove();
  }
  else if (e.code === "Space") {
    e.preventDefault();
    attack();
  }
  else if (["ShiftLeft", "ShiftRight", "KeyE"].includes(e.code)) useSkill();
  else if (e.code === "Enter") {
    e.preventDefault();
    if (!showChat) $("chatbtn").click();
    $("text").focus();
  }
});

addEventListener("keyup", e => {
  if (keys.delete(e.code)) keyMove();
});

function dropKeys(){
  keys.clear();
  keyMove();
}

addEventListener("blur", dropKeys);
$("text").addEventListener("focus", dropKeys);

addEventListener("pointermove", e => {
  if (e.pointerType === "mouse") mouse = {x:e.clientX, y:e.clientY};
});

addEventListener("pointerdown", e => {
  if (e.pointerType !== "mouse") mouse = null;
});

$("form").onsubmit = e => {
  e.preventDefault();
  const text = $("text").value.trim();
  if (text && ws && ws.readyState === 1) ws.send(JSON.stringify({t:"chat", text}));
  $("text").value = "";
  $("text").blur();
};

cv.onpointerdown = e => {
  if (e.pointerType === "mouse") {
    if (e.button === 0) {
      e.preventDefault();
      $("text").blur();
      mouse = {x:e.clientX, y:e.clientY};
      aim();
      attack();
    }
    return;
  }
  if (!stick) {
    stick = {id:e.pointerId, x:e.clientX, y:e.clientY};
    cv.setPointerCapture(e.pointerId);
  }
};

function aim(){
  if (!me || !mouse) return;
  const x = mouse.x - cv.width / 2, y = mouse.y - cv.height / 2, d = Math.hypot(x, y);
  if (d > 1) {
    me.lx = x / d;
    me.ly = y / d;
  }
}

cv.onpointermove = e => {
  if (!stick || e.pointerId !== stick.id) return;
  const x = e.clientX - stick.x, y = e.clientY - stick.y, k = Math.max(50, Math.hypot(x, y));
  dx = x / k;
  dy = y / k;
};

cv.onpointerup = cv.onpointercancel = e => {
  if (stick && e.pointerId === stick.id) {
    stick = null;
    dx = dy = 0;
  }
};

function circle(x, y, r, color){
  g.fillStyle = color;
  g.beginPath();
  g.arc(x, y, r, 0, 7);
  g.fill();
}

function zone(x, y, a, w, color){
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.fillStyle = color;
  g.strokeStyle = "#fff9";
  g.lineWidth = 2;
  g.beginPath();

  if (w === "sword") {
    g.moveTo(0, 0);
    g.arc(0, 0, 95, -1.2, 1.2);
    g.closePath();
  }
  else if (w === "spear") {
    g.moveTo(0, 0);
    g.arc(0, 0, 140, -.35, .35);
    g.closePath();
  }
  else if (w === "bow") {
    g.arc(30, 0, 32, Math.PI / 2, -Math.PI / 2);
    g.arc(540, 0, 32, -Math.PI / 2, Math.PI / 2);
    g.closePath();
  }
  else g.arc(180, 0, 115, 0, 7);

  g.fill();
  g.stroke();
  g.restore();
}

let seed = 7;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const stones = Array.from({length:110}, () => ({
  x:20 + rnd() * (SIZE - 40),
  y:20 + rnd() * (SIZE - 40),
  r:4 + rnd() * 10,
  a:rnd() * 3
}));

const paths = [
  [0, 700, 500, 600, 1000, 1000, 1500, 1400, 2000, 1250],
  [800, 0, 650, 500, 1000, 1000, 1350, 1500, 1150, 2000]
];

function ground(ox, oy){
  g.lineCap = "round";
  for (const [color, width] of [["#a8894f", 74], ["#c2a366", 62]]) {
    g.strokeStyle = color;
    g.lineWidth = width;
    for (const [a, b, c, d, e, f, h, i, j, k] of paths) {
      g.beginPath();
      g.moveTo(ox + a, oy + b);
      g.quadraticCurveTo(ox + c, oy + d, ox + e, oy + f);
      g.quadraticCurveTo(ox + h, oy + i, ox + j, oy + k);
      g.stroke();
    }
  }

  g.lineCap = "butt";
  for (const s of stones) {
    for (const [color, shift, size] of [["#0003", 3, 1], ["#8d949a", 0, 1], ["#b5bcc2", -2, .55]]) {
      g.fillStyle = color;
      g.beginPath();
      g.ellipse(ox + s.x + shift, oy + s.y + shift, s.r * size, s.r * size * .7, s.a, 0, 7);
      g.fill();
    }
  }
}

function frame(t){
  requestAnimationFrame(frame);
  const dt = Math.min((t - prev) / 1000, .05);
  prev = t;
  g.fillStyle = "#24511f";
  g.fillRect(0, 0, cv.width, cv.height);
  if (!me) return;

  if (me.hp > 0 && (dx || dy)) {
    me.x = Math.max(0, Math.min(SIZE, me.x + dx * 220 * dt));
    me.y = Math.max(0, Math.min(SIZE, me.y + dy * 220 * dt));
  }

  if (t < dashEnd) {
    me.x = Math.max(0, Math.min(SIZE, me.x + dashX * 700 * dt));
    me.y = Math.max(0, Math.min(SIZE, me.y + dashY * 700 * dt));
  }

  $("dash").style.opacity = t < dashReady ? .4 : 1;
  const wait = t < dashReady ? String(Math.ceil((dashReady - t) / 1000)) : ICON[ability];
  if ($("dash").textContent !== wait) $("dash").textContent = wait;

  if (t - lastSend > 100 && (me.x !== sx || me.y !== sy) && ws.readyState === 1) {
    lastSend = t;
    sx = me.x;
    sy = me.y;
    ws.send(JSON.stringify({t:"move", x:Math.round(sx), y:Math.round(sy)}));
  }

  const ox = cv.width / 2 - me.x, oy = cv.height / 2 - me.y;
  g.fillStyle = "#5aa845";
  g.fillRect(ox - R, oy - R, SIZE + R * 2, SIZE + R * 2);
  g.strokeStyle = "#478f36";
  g.lineWidth = 2;

  for (let x = 30; x < SIZE; x += 90) for (let y = 30; y < SIZE; y += 90) {
    const px = ox + x + (y * 7) % 41, py = oy + y + (x * 3) % 37;
    g.beginPath();
    g.moveTo(px - 6, py - 8);
    g.lineTo(px, py);
    g.lineTo(px + 6, py - 8);
    g.stroke();
  }

  ground(ox, oy);
  aim();

  if (showHitbox && me.hp > 0) zone(ox + me.x, oy + me.y, Math.atan2(me.ly, me.lx), me.w, "#ffffff22");

  for (const p of Object.values(players)) {
    const mx = p === me ? dx : p.tx - p.x, my = p === me ? dy : p.ty - p.y, d = Math.hypot(mx, my);
    if (d > .1 && !(p === me && mouse)) {
      p.lx = mx / d;
      p.ly = my / d;
    }
    if (p !== me) {
      const k = Math.min(1, dt * 12);
      p.x += mx * k;
      p.y += my * k;
    }

    const x = ox + p.x, y = oy + p.y;
    if (p.hp <= 0) continue;

    const age = t - (p.swing || -999), swinging = age < 200;
    let a = swinging ? p.a : Math.atan2(p.ly, p.lx) + (p.w === "sword" ? .7 : 0);
    if (swinging && p.w === "sword") a += -1.2 + age / 200 * 2.4;
    if (showHitbox && swinging) zone(x, y, p.a, p.w, "#ff000044");

    g.save();
    g.translate(x, y);
    g.rotate(a);

    if (p.w === "sword") {
      g.fillStyle = "#7a4a21";
      g.fillRect(R - 2, -3, 14, 6);
      g.fillStyle = "#ffd43b";
      g.fillRect(R + 12, -10, 5, 20);
      g.fillStyle = "#e9ecef";
      g.beginPath();
      g.moveTo(R + 17, -5);
      g.lineTo(R + 48, -4);
      g.lineTo(R + 58, 0);
      g.lineTo(R + 48, 4);
      g.lineTo(R + 17, 5);
      g.fill();
    }
    else if (p.w === "spear") {
      const push = swinging ? Math.sin(age / 200 * Math.PI) * 40 : 0;
      g.translate(push, 0);
      g.fillStyle = "#7a4a21";
      g.fillRect(0, -3, 85, 6);
      g.fillStyle = "#e9ecef";
      g.beginPath();
      g.moveTo(85, -9);
      g.lineTo(108, 0);
      g.lineTo(85, 9);
      g.fill();
    }
    else if (p.w === "bow") {
      g.strokeStyle = "#7a4a21";
      g.lineWidth = 5;
      g.beginPath();
      g.arc(R - 6, 0, 22, -1.3, 1.3);
      g.stroke();
      g.strokeStyle = "#fff";
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(R, -21);
      g.lineTo(R, 21);
      g.stroke();
    }
    else {
      circle(R + 12, 0, 10, "#222");
      circle(R + 20, -8, 3, "#ffa94d");
    }

    g.restore();
    circle(x, y, R, p.color);

    const red = p.hurt ? Math.max(0, 1 - (t - p.hurt) / 2000) : 0;
    if (red) {
      circle(x, y, R, `rgba(255,0,0,${red * .8})`);
      g.strokeStyle = `rgba(255,40,40,${red})`;
      g.lineWidth = 4;
      g.beginPath();
      g.arc(x, y, R + 3, 0, 7);
      g.stroke();
    }

    if (t - p.healed < 800) {
      g.strokeStyle = "#8ce99a";
      g.lineWidth = 5;
      g.beginPath();
      g.arc(x, y, R + 4 + (t - p.healed) / 60, 0, 7);
      g.stroke();
    }

    if (t < p.guard) {
      circle(x, y, R + 12, "#4dabf755");
      g.strokeStyle = "#a5d8ff";
      g.lineWidth = 3;
      g.beginPath();
      g.arc(x, y, R + 12, 0, 7);
      g.stroke();
    }

    for (const side of [-9, 9]) {
      circle(x + side, y - 5, 7, "#fff");
      circle(x + side + p.lx * 3, y - 5 + p.ly * 3, 3.5, "#000");
    }

    g.fillStyle = "#fff";
    g.font = "bold 14px system-ui";
    g.textAlign = "center";
    g.fillText(p.name, x, y - R - 18);
    g.fillStyle = "#400";
    g.fillRect(x - 25, y - R - 13, 50, 7);
    g.fillStyle = "#f03e3e";
    g.fillRect(x - 25, y - R - 13, p.hp / 2, 7);
  }

  arrows = arrows.filter(r => t - r.t < 900);
  for (const r of arrows) {
    const d = (t - r.t) * .6;
    g.save();
    g.translate(ox + r.x + Math.cos(r.a) * d, oy + r.y + Math.sin(r.a) * d);
    g.rotate(r.a);
    g.fillStyle = "#5c3a17";
    g.fillRect(-28, -2, 28, 4);
    g.fillStyle = "#e9ecef";
    g.beginPath();
    g.moveTo(0, -6);
    g.lineTo(12, 0);
    g.lineTo(0, 6);
    g.fill();
    g.restore();
  }

  bombs = bombs.filter(b => t - b.t < 1500);
  for (const b of bombs) {
    const x = ox + b.x, y = oy + b.y;
    if (t - b.t < 1200) {
      circle(x, y, 115, "#ff000022");
      circle(x, y, 14, Math.floor((t - b.t) / 150) % 2 ? "#e03131" : "#222");
    } else circle(x, y, 115, "#ff922bbb");
  }

  if (stick) {
    circle(stick.x, stick.y, 50, "#fff3");
    circle(stick.x + dx * 40, stick.y + dy * 40, 22, "#fff8");
  }
}

// Меню открытого мира. Сам игровой режим будет добавлен отдельно.
const menuItems = ["name", "wopen", "aopen", "weapons", "abilities", "play", "gear", "settings", "status"];

$("world").onclick = () => {
  for (const id of menuItems) $(id).style.display = "none";
  $("help").style.display = "none";
  $("world").style.display = "none";
  $("worldMenu").style.display = "flex";
  $("status").textContent = "";
};

$("worldBack").onclick = () => {
  $("worldMenu").style.display = "none";
  for (const id of ["name", "wopen", "aopen", "play", "gear"]) $(id).style.display = "";
  $("help").style.display = "";
  $("world").style.display = "";
  $("status").style.display = "";
};

$("onlineWorld").onclick = () => {
  $("status").textContent = "Онлайн-открытый мир появится в следующем обновлении.";
};

$("offlineWorld").onclick = () => {
  $("status").textContent = "Офлайн-открытый мир появится в следующем обновлении.";
};

requestAnimationFrame(frame);
</script>
</body>
</html>
