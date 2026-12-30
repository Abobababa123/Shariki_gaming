// Вступительная катсцена Orblend.
// Подключи в world.html ПЕРЕД игровым <script>:  <script src="cutscene.js"></script>
(() => {
  const frames = [
    { color: '#2a1440', text: 'Много лет назад над Шарлэндом нависла тьма.' },
    { color: '#173a5e', text: 'Три великих мага заточили её в древний амулет.' },
    { color: '#4a4232', text: 'Прошли годы. Правда стала легендой.' },
    { color: '#1f3d2b', text: 'Ширеона называли безумцем. Но он искал… и нашёл.' },
    { color: '#3b0d16', text: 'Тьма вернулась.' }
  ];
  // Чтобы добавить картинку в кадр: image: 'img/intro1.png'

  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;inset:0;z-index:9999;display:flex;' +
    'align-items:flex-end;justify-content:center;background-size:cover;' +
    'background-position:center;touch-action:manipulation;user-select:none';

  const text = document.createElement('p');
  text.style.cssText = 'margin:0 16px 12vh;padding:16px;max-width:600px;width:100%;' +
    'min-height:4.5em;background:rgba(0,0,0,.7);color:#fff;border-radius:12px;' +
    'font:20px/1.5 sans-serif';

  const skip = document.createElement('button');
  skip.textContent = 'Пропустить';
  skip.style.cssText = 'position:absolute;top:16px;right:16px;padding:10px 16px;' +
    'font-size:16px;border:0;border-radius:8px;background:#fff;color:#000';

  box.append(text, skip);
  document.body.append(box);

  let index = 0, timer = null;

  // Пока идёт катсцена, игровой цикл стоит на паузе.
  const realRAF = window.requestAnimationFrame.bind(window);
  const waiting = [];
  window.requestAnimationFrame = cb => { waiting.push(cb); return 0; };

  function show() {
    const f = frames[index];
    box.style.backgroundColor = f.color;
    box.style.backgroundImage = f.image ? `url("${f.image}")` : 'none';
    let n = 0;
    text.textContent = '';
    timer = setInterval(() => {
      text.textContent = f.text.slice(0, ++n);
      if (n >= f.text.length) stop();
    }, 35);
  }

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  function finish() {
    stop();
    box.remove();
    window.requestAnimationFrame = realRAF;
    waiting.forEach(cb => realRAF(cb));
    if (window.showMessage) window.showMessage('Добро пожаловать в открытый мир!');
    // Игра может дождаться конца: window.addEventListener('cutscene-end', ...)
    window.dispatchEvent(new Event('cutscene-end'));
  }

  box.addEventListener('click', () => {
    if (timer) {               // первый тап дописывает текст
      stop();
      text.textContent = frames[index].text;
    } else if (++index < frames.length) {
      show();
    } else {
      finish();
    }
  });

  skip.addEventListener('click', e => {
    e.stopPropagation();
    finish();
  });

  show();
})();
