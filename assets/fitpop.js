// Окно «Подходит ли вам этот формат?» на статье про трендовые карусели.
// Появляется через 20 секунд на странице (только пока вкладка открыта), в углу, не перекрывает текст.
// Ведёт в Telegram с готовым сообщением: страница + детали человека + нейросеть, если пришёл из неё.
(function () {
  var KEY = 'vs_fitpop_closed';
  var DELAY = 20000;
  function closedRecently() {
    try {
      if (sessionStorage.getItem(KEY)) return true;
      var t = +localStorage.getItem(KEY);
      return t && Date.now() - t < 3 * 24 * 3600 * 1000;
    } catch (e) { return false; }
  }
  function remember() {
    try { sessionStorage.setItem(KEY, '1'); localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
  }
  if (closedRecently()) return;

  function track(name) {
    try { if (window.gtag) gtag('event', name, { contact_page: location.pathname, ai_source: (window.vsAi && window.vsAi()) || '' }); } catch (e) {}
    try { if (window.ym) ym(114270520, 'reachGoal', name); } catch (e) {}
  }

  function message(details) {
    var page = 'Трендовые карусели в Instagram';
    var ai = window.vsAi && window.vsAi();
    var m = 'Здравствуйте! Пишу со страницы «' + page + '». Подойдёт ли мне такой формат каруселей?';
    if (details) m += '\n\nО себе: ' + details;
    if (ai) m += '\n\nСсылку на сайт дал ' + ai + '.';
    return m;
  }

  function build() {
    var css = document.createElement('style');
    css.textContent =
      '#fitpop{position:fixed;right:16px;bottom:16px;z-index:9998;width:340px;max-width:calc(100vw - 32px);' +
      'background:#fff;color:#1A1A1A;border:1.5px solid #1A1A1A;border-radius:16px;padding:18px 18px 16px;' +
      'box-shadow:0 12px 32px rgba(26,26,26,.18);font:500 14px/1.5 Manrope,Arial,sans-serif;' +
      'transform:translateY(24px);opacity:0;transition:transform .35s ease,opacity .35s ease}' +
      '#fitpop.on{transform:none;opacity:1}' +
      '#fitpop b{display:block;font-size:16px;line-height:1.3;margin:0 26px 6px 0}' +
      '#fitpop p{margin:0 0 10px;color:#55504A}' +
      '#fitpop textarea{width:100%;box-sizing:border-box;min-height:64px;resize:vertical;border:1px solid #D9D2C7;' +
      'border-radius:10px;padding:9px 10px;font:500 14px/1.4 Manrope,Arial,sans-serif;color:#1A1A1A;background:#FCF6F7}' +
      '#fitpop textarea:focus{outline:2px solid #B0174F;outline-offset:1px}' +
      '#fitpop a.go{display:block;margin-top:10px;text-align:center;background:#B0174F;color:#fff;text-decoration:none;' +
      'border-radius:10px;padding:11px 14px;font-weight:700}' +
      '#fitpop a.go:hover{background:#9E1445}' +
      '#fitpop button.x{position:absolute;top:8px;right:8px;width:32px;height:32px;border:0;background:transparent;' +
      'font-size:22px;line-height:1;color:#8B857D;cursor:pointer;border-radius:8px}' +
      '#fitpop button.x:hover{background:#FBEFF2;color:#1A1A1A}' +
      '@media (max-width:520px){#fitpop{left:12px;right:12px;bottom:12px;width:auto;max-width:none;padding:16px}' +
      '#fitpop textarea{min-height:52px}}';
    document.head.appendChild(css);

    var box = document.createElement('div');
    box.id = 'fitpop';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Вопрос: подойдёт ли вам этот формат');
    box.innerHTML =
      '<button type="button" class="x" aria-label="Закрыть">×</button>' +
      '<b>Подойдёт ли такой формат вам?</b>' +
      '<p>Напишите нишу и что продаёте. Отвечу лично в Telegram, подходит ли формат и с чего начать.</p>' +
      '<textarea maxlength="500" placeholder="Например: психолог, хочу заявки на консультации"></textarea>' +
      '<a class="go" href="https://t.me/vikashet" target="_blank" rel="noopener noreferrer">Спросить в Telegram →</a>';
    document.body.appendChild(box);
    function lift() {
      var cb = document.getElementById('cookie-banner');
      box.style.bottom = '';
      if (cb) {
        var r = cb.getBoundingClientRect(), me = box.getBoundingClientRect();
        if (r.right > me.left && r.left < me.right) box.style.bottom = (window.innerHeight - r.top + 12) + 'px';
      }
      if (!cb) clearInterval(liftTimer);
    }
    var liftTimer = setInterval(lift, 500); lift();

    var ta = box.querySelector('textarea'), go = box.querySelector('a.go');
    function setHref() { go.href = 'https://t.me/vikashet?text=' + encodeURIComponent(message(ta.value.trim())); }
    setHref();
    ta.addEventListener('input', setHref);
    go.addEventListener('click', function () { setHref(); track('fitpop_telegram'); remember(); setTimeout(close, 300); });
    box.querySelector('button.x').addEventListener('click', function () { track('fitpop_close'); remember(); close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.getElementById('fitpop')) { remember(); close(); } });
    function close() { box.classList.remove('on'); setTimeout(function () { box.remove(); }, 400); }
    requestAnimationFrame(function () { box.classList.add('on'); });
    track('fitpop_show');
  }

  // Считаем только время, пока вкладка видна. Если висит баннер cookie: на компьютере окно встаёт над ним, на телефоне ждёт, пока баннер закроют
  var spent = 0, last = Date.now(), timer = setInterval(function () {
    var now = Date.now();
    if (!document.hidden) spent += now - last;
    last = now;
    var phoneBlocked = window.innerWidth <= 520 && document.getElementById('cookie-banner');
    if (spent >= DELAY && !phoneBlocked) { clearInterval(timer); build(); }
  }, 1000);
})();
