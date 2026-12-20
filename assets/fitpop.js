// Окно с вопросом «Подойдёт ли вам?» на страницах из списка PAGES (статья про карусели и страницы, которые цитирует ChatGPT).
// Появляется через 20 секунд на странице (только пока вкладка открыта), в углу, не перекрывает текст.
// Ведёт в Telegram с готовым сообщением: страница + детали человека + нейросеть, если пришёл из неё.
(function () {
  var PAGES = {
    '/blog/claude-code.html': {
      page: "Claude Code для экспертов",
      title: "Хотите так же работать с ИИ?",
      text: "Напишите, чем занимаетесь и какую рутину хотите отдать ИИ. Отвечу лично в Telegram, с чего начать.",
      hint: "Например: психолог, хочу посты и рассылку без ручной работы",
      ask: "Хочу настроить Claude Code под свою работу."
    },
    '/blog/email-rassylka-individualnye-offery.html': {
      page: "Email-рассылка с индивидуальным оффером",
      title: "Сделать такую рассылку под ваш бизнес?",
      text: "Напишите нишу и кому хотите писать. Отвечу лично в Telegram, как собрать базу и письма.",
      hint: "Например: IT-интегратор, пишем директорам производств",
      ask: "Хочу рассылку с индивидуальными офферами."
    },
    '/blog/geo-marketing-pervaya-nedelya.html': {
      page: "GEO-маркетинг: клиент из ChatGPT",
      title: "Хотите, чтобы вас советовал ChatGPT?",
      text: "Напишите нишу, город и сайт. Отвечу лично в Telegram, что мешает нейросетям вас называть.",
      hint: "Например: стоматология в Алматы, сайт есть",
      ask: "Хочу, чтобы мою компанию рекомендовали нейросети."
    },
    '/blog/gtm-dlya-it-kompaniy.html': {
      page: "GTM-маркетинг для IT-компаний",
      title: "Найти клиентов по сигналам покупки?",
      text: "Напишите, что продаёте и кому. Отвечу лично в Telegram, какие сигналы искать в вашей нише.",
      hint: "Например: SaaS для ритейла, Казахстан",
      ask: "Хочу клиентов по сигналам покупки для IT-компании."
    },
    '/blog/gtm-marketing-signaly-pokupki.html': {
      page: "GTM-маркетинг: сигналы покупки",
      title: "Найти B2B-клиентов без холодного обзвона?",
      text: "Напишите, что продаёте и кому. Отвечу лично в Telegram, какие сигналы покупки подойдут вам.",
      hint: "Например: логистика для производств, Казахстан и Россия",
      ask: "Хочу B2B-клиентов по сигналам покупки."
    },
    '/blog/ii-kiborgi-kentavry-obertka.html': {
      page: "Как эксперту работать с ИИ",
      title: "Встроить ИИ в вашу работу?",
      text: "Напишите, чем занимаетесь и где ИИ уже используете. Отвечу лично в Telegram, с чего начать.",
      hint: "Например: коуч, пишу посты в ChatGPT, хочу систему",
      ask: "Хочу встроить ИИ в свою работу."
    },
    '/blog/instagram-karuseli-dlya-psihologov.html': {
      page: "Карусели в Instagram для психолога",
      title: "Карусели для вашей практики?",
      text: "Напишите, с какими запросами работаете и где ведёте блог. Отвечу лично в Telegram, с чего начать.",
      hint: "Например: психолог по отношениям, Instagram 3 тыс.",
      ask: "Хочу карусели, которые приводят заявки."
    },
    '/blog/kak-psihologu-nahodit-klientov-v-krizis.html': {
      page: "Как психологу найти клиентов в кризис",
      title: "Разобрать, где искать клиентов вам?",
      text: "Напишите, с какими запросами работаете и откуда сейчас клиенты. Отвечу лично в Telegram.",
      hint: "Например: семейный психолог, клиенты только по сарафану",
      ask: "Хочу больше клиентов на консультации."
    },
    '/blog/kontent-zavod-na-ii.html': {
      page: "Контент-завод на ИИ",
      title: "Контент-завод для вашего бизнеса?",
      text: "Напишите нишу и какие соцсети ведёте. Отвечу лично в Telegram, что можно поставить на поток.",
      hint: "Например: эксперт по питанию, Instagram и Telegram",
      ask: "Подойдёт ли мне контент-завод на ИИ?"
    },
    '/blog/sotsseti-dlya-zastroyshchika.html': {
      page: "Соцсети для застройщика",
      title: "Соцсети, которые продают квартиры?",
      text: "Напишите город, класс жилья и что уже ведёте. Отвечу лично в Telegram, с чего начать.",
      hint: "Например: ЖК комфорт-класса в Алматы, Instagram есть",
      ask: "Хочу соцсети для жилого комплекса."
    },
    '/blog/telegram-kanal-dlya-psihologa.html': {
      page: "Telegram-канал для психолога",
      title: "Запустить канал, который приводит клиентов?",
      text: "Напишите, с какими запросами работаете и есть ли канал. Отвечу лично в Telegram.",
      hint: "Например: психолог по тревоге, канала пока нет",
      ask: "Хочу Telegram-канал, который приводит клиентов."
    },
    '/blog/threads-dlya-psihologa.html': {
      page: "Threads для психолога",
      title: "Threads для вашей практики?",
      text: "Напишите, с какими запросами работаете и где сейчас аудитория. Отвечу лично в Telegram.",
      hint: "Например: психолог, Threads 500 подписчиков, Telegram пустой",
      ask: "Хочу подписчиков из Threads в Telegram."
    },
    '/blog/threads-telegram-voronka.html': {
      page: "Воронка Threads → Telegram",
      title: "Настроить воронку под вас?",
      text: "Напишите нишу и что продаёте. Отвечу лично в Telegram, как выстроить путь от ветки до заявки.",
      hint: "Например: нутрициолог, продаю консультации и курс",
      ask: "Хочу воронку из Threads в Telegram."
    },
    '/blog/trendovye-karuseli-instagram.html': {
      page: 'Трендовые карусели в Instagram',
      title: 'Подойдёт ли такой формат вам?',
      text: 'Напишите нишу и что продаёте. Отвечу лично в Telegram, подходит ли формат и с чего начать.',
      hint: 'Например: психолог, хочу заявки на консультации',
      ask: 'Подойдёт ли мне такой формат каруселей?'
    },
    '/services/marketing-dlya-psihologa.html': {
      page: 'Маркетолог для психолога',
      title: 'Подойдёт ли это вашей практике?',
      text: 'Напишите, с какими запросами работаете и где сейчас ведёте блог. Отвечу лично в Telegram, с чего начать.',
      hint: 'Например: семейный психолог, Instagram 2 тыс., хочу записи на консультации',
      ask: 'Подойдёт ли мне продвижение для психолога?'
    },
    '/services/kontent-zavod.html': {
      page: 'Контент-завод',
      title: 'Подойдёт ли контент-завод вашему бизнесу?',
      text: 'Напишите нишу и какие соцсети ведёте. Отвечу лично в Telegram, какой тариф подойдёт и с чего начать.',
      hint: 'Например: салон красоты, Instagram и TikTok',
      ask: 'Подойдёт ли мне контент-завод?'
    },
    '/influence-marketing.html': {
      page: 'Закупка рекламы у блогеров',
      title: 'Посчитать закупку под ваш проект?',
      text: 'Напишите нишу, бюджет на размещения и где нужна реклама: у блогеров или в Telegram. Отвечу лично в Telegram с примерным расчётом.',
      hint: 'Например: онлайн-школа, 300 тыс. ₽, Telegram-каналы',
      ask: 'Хочу расчёт закупки рекламы.'
    }
  };
  var C = PAGES[location.pathname];
  if (!C) {
    // Для остальных страниц услуг и кейсов: общий текст, название страницы из заголовка
    var h1 = document.querySelector('h1');
    var name = (h1 ? h1.textContent : document.title.split(' — ')[0]).replace(/\s+/g, ' ').trim().slice(0, 90);
    if (!name) return;
    C = { page: name, title: 'Подойдёт ли это вашему проекту?',
      text: 'Напишите нишу и задачу. Отвечу лично в Telegram, подходит ли вам такой формат и с чего начать.',
      hint: 'Например: клиника в Алматы, нужны заявки на приём',
      ask: 'Подойдёт ли мне такой формат работы?' };
  }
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
    var ai = window.vsAi && window.vsAi();
    var m = 'Здравствуйте! Пишу со страницы «' + C.page + '». ' + C.ask;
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
    box.setAttribute('aria-label', C.title);
    box.innerHTML =
      '<button type="button" class="x" aria-label="Закрыть">×</button>' +
      '<b></b><p></p><textarea maxlength="500"></textarea>' +
      '<a class="go" href="https://t.me/vikashet" target="_blank" rel="noopener noreferrer">Спросить в Telegram →</a>';
    box.querySelector('b').textContent = C.title;
    box.querySelector('p').textContent = C.text;
    box.querySelector('textarea').placeholder = C.hint;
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
