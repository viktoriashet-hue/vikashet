/* Всплывающее окно «подарок за email» на статьях блога.
   Почта уходит в ту же Google-форму, что и на странице агентов.
   Показ: через 30 секунд на странице и повторно через 3 минуты.
   После двух показов пауза 3 дня, после отправки почты больше не показывается. */
(function () {
  var FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSebmJuYbejrq0Xh-JkarMgQ0T8QlohPtAJfuXLUx0DLLoZBjA/formResponse';
  var F_MAIL = 'entry.132187692', F_WHAT = 'entry.1240388898';

  var THREADS = {
    id: 'threads-agent',
    tag: 'Подарок',
    title: 'ИИ-агент, который пишет залётные ветки Threads',
    text: 'Мой ассистент в ChatGPT: даёте тему, он выдаёт ветку с хуком, шагами и призывом. Работает на бесплатной версии ChatGPT. Оставьте почту, и ссылка откроется сразу.',
    btn: 'Забрать агента',
    gift: 'https://chatgpt.com/g/g-692013724b98819183a07e05fac90991-shirokookhvatnyi-kontent-dlia-treads',
    giftText: 'Открыть ИИ-агента для Threads →'
  };
  var CAROUSEL = {
    id: 'carousel-guide',
    tag: 'Подарок',
    title: 'Инструкция: карусели через ИИ-агентов',
    text: 'Как я делаю посты-карусели с помощью Claude и ChatGPT, включая оформление без Canva. Оставьте почту, и инструкция откроется сразу.',
    btn: 'Забрать инструкцию',
    gift: 'https://viktoriashet-hue.github.io/karusel/',
    giftText: 'Открыть инструкцию →'
  };
  var GTM = {
    id: 'gtm-kp',
    tag: 'Для бизнеса',
    title: 'Как найти B2B-клиентов по сигналам покупки',
    text: 'Коммерческое предложение по GTM-маркетингу: этапы, сроки, пакеты и цены. Оставьте почту, и предложение откроется сразу.',
    btn: 'Получить предложение',
    gift: '/get/gtm/',
    giftText: 'Открыть предложение →'
  };
  var FACTORY = {
    id: 'kontent-zavod-kp',
    tag: 'Для экспертов',
    title: 'Контент-завод на ИИ: что входит и сколько стоит',
    text: 'Предложение по контент-заводу: сколько публикаций в месяц, какие соцсети, как работает автопостинг. Оставьте почту, и предложение откроется сразу.',
    btn: 'Получить предложение',
    gift: '/get/kontent-zavod/',
    giftText: 'Открыть предложение →'
  };

  var ZASTR = {
    id: 'kp-zastroyshchik',
    tag: 'Для застройщиков',
    title: 'Пример КП: соцсети застройщика под ключ',
    text: '34 страницы: аудит, стратегия, контент-план, рубрики, YouTube, жители и блогеры, стоимость и модель окупаемости. Оставьте почту, и PDF откроется сразу.',
    btn: 'Получить PDF',
    gift: '/files/kp-zastroyshchik-socseti-obrazec.pdf',
    giftText: 'Открыть пример КП (PDF) →'
  };

  var MAP = {
    'sotsseti-dlya-zastroyshchika': ZASTR,
    'threads-dlya-psihologa': THREADS,
    'threads-telegram-voronka': THREADS,
    'telegram-kanal-dlya-psihologa': THREADS,
    'kak-psihologu-nahodit-klientov-v-krizis': THREADS,
    'trendovye-karuseli-instagram': CAROUSEL,
    'instagram-karuseli-dlya-psihologov': CAROUSEL,
    'claude-code': CAROUSEL,
    'ii-kiborgi-kentavry-obertka': CAROUSEL,
    'gtm-marketing-signaly-pokupki': GTM,
    'email-rassylka-individualnye-offery': GTM,
    'kontent-zavod-na-ii': FACTORY
  };

  var m = location.pathname.match(/\/blog\/([^\/]+?)(\.html)?$/);
  if (!m || !MAP[m[1]]) return;
  var C = MAP[m[1]];
  var KEY_DONE = 'lp_done_' + C.id, KEY_SEEN = 'lp_seen';
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  if (get(KEY_DONE)) {
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-leadpop]');
      if (b) { e.preventDefault(); window.open(C.gift, '_blank', 'noopener'); }
    });
    return;
  }
  var seen = +get(KEY_SEEN) || 0;
  var cooldown = Date.now() - seen < 3 * 24 * 3600 * 1000;

  function track(name) {
    try { if (window.gtag) gtag('event', name, { gift: C.id }); } catch (e) {}
    try { if (window.ym) ym(114270520, 'reachGoal', name); } catch (e) {}
  }

  var css = '' +
    '.lp-wrap{position:fixed;inset:0;background:rgba(5,5,10,.72);display:flex;align-items:center;justify-content:center;z-index:2147483000;padding:1rem;opacity:0;transition:opacity .25s}' +
    '.lp-wrap.on{opacity:1}' +
    '.lp-card{position:relative;background:#1A1A1A;border:1px solid rgba(255,255,255,.1);border-radius:18px;max-width:430px;width:100%;padding:1.8rem 1.5rem 1.5rem;color:#fff;font-family:inherit;box-shadow:0 20px 60px rgba(0,0,0,.5);background-image:radial-gradient(circle at 100% 0,rgba(168,85,247,.18),transparent 55%)}' +
    '.lp-tag{display:inline-block;background:#E8372C;color:#fff;font-size:.72rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:.3rem .6rem;border-radius:6px}' +
    '.lp-card h3{font-size:1.35rem;line-height:1.25;margin:.8rem 0 .5rem;color:#fff}' +
    '.lp-card p{color:#CCC;font-size:.95rem;line-height:1.5;margin:0 0 1rem}' +
    '.lp-card input[type=email]{width:100%;box-sizing:border-box;background:#101010;border:1px solid rgba(255,255,255,.15);color:#fff;padding:.85rem 1rem;font:inherit;font-size:1rem;border-radius:10px}' +
    '.lp-ok{display:flex;gap:.5rem;align-items:flex-start;font-size:.78rem;color:#888;margin:.7rem 0 1rem}' +
    '.lp-ok a{color:#A855F7}' +
    '.lp-btn{display:block;width:100%;box-sizing:border-box;text-align:center;background:#E8372C;color:#fff;border:0;border-radius:10px;padding:.95rem 1rem;font:inherit;font-weight:700;font-size:1rem;cursor:pointer;text-decoration:none}' +
    '.lp-btn:hover{background:#FF5A4E}' +
    '.lp-x{position:absolute;top:.5rem;right:.7rem;background:none;border:0;color:#888;font-size:1.7rem;line-height:1;cursor:pointer}' +
    '.lp-done p{margin-bottom:1.1rem}';
  var st = document.createElement('style'); st.textContent = css;

  var wrap = document.createElement('div');
  wrap.className = 'lp-wrap';
  wrap.setAttribute('role', 'dialog');
  wrap.setAttribute('aria-modal', 'true');
  wrap.innerHTML =
    '<div class="lp-card">' +
      '<button class="lp-x" type="button" aria-label="Закрыть">×</button>' +
      '<form class="lp-form">' +
        '<span class="lp-tag"></span>' +
        '<h3></h3><p class="lp-text"></p>' +
        '<input type="email" required placeholder="Ваша почта" autocomplete="email">' +
        '<label class="lp-ok"><input type="checkbox" required checked> <span>Согласна(-ен) с <a href="/privacy.html" target="_blank">политикой конфиденциальности</a> и на письма от Виктории Щет</span></label>' +
        '<button class="lp-btn" type="submit"></button>' +
      '</form>' +
      '<div class="lp-done" hidden>' +
        '<span class="lp-tag">Готово</span>' +
        '<h3>Спасибо! Ваш подарок здесь</h3>' +
        '<p>Сохраните ссылку себе в закладки, чтобы не потерять.</p>' +
        '<a class="lp-btn lp-gift" target="_blank" rel="noopener"></a>' +
      '</div>' +
    '</div>';
  wrap.querySelector('.lp-form .lp-tag').textContent = C.tag;
  wrap.querySelector('.lp-form h3').textContent = C.title;
  wrap.querySelector('.lp-text').textContent = C.text;
  wrap.querySelector('.lp-form .lp-btn').textContent = C.btn;
  var gift = wrap.querySelector('.lp-gift');
  gift.href = C.gift; gift.textContent = C.giftText;

  var shows = 0, open = false;
  function show() {
    if (open || get(KEY_DONE)) return;
    open = true; shows++;
    if (!st.isConnected) document.head.appendChild(st);
    document.body.appendChild(wrap);
    requestAnimationFrame(function () { wrap.classList.add('on'); });
    if (shows >= 2) set(KEY_SEEN, String(Date.now()));
    track('leadpop_show');
  }
  function close() { open = false; wrap.classList.remove('on'); setTimeout(function () { wrap.remove(); }, 250); }
  wrap.querySelector('.lp-x').onclick = close;
  wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && shown) close(); });

  wrap.querySelector('.lp-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var mail = wrap.querySelector('input[type=email]').value.trim();
    var fd = new FormData();
    fd.append(F_MAIL, mail);
    fd.append(F_WHAT, 'Попап статьи: ' + C.title + ' (' + m[1] + ')');
    try { fetch(FORM, { method: 'POST', mode: 'no-cors', body: fd }); } catch (er) {}
    set(KEY_DONE, '1');
    set('pb_mail', mail);
    track('leadpop_email');
    wrap.querySelector('.lp-form').hidden = true;
    wrap.querySelector('.lp-done').hidden = false;
  });
  gift.addEventListener('click', function () { track('leadpop_gift'); });

  // Первый показ через 30 секунд на странице, повторный через 3 минуты, если почту не оставили
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-leadpop]');
    if (b) { e.preventDefault(); show(); }
  });
  if (!cooldown) {
    setTimeout(show, 30000);
    setTimeout(show, 180000);
  }
})();
