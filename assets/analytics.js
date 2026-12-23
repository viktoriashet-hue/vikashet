/* Счётчики и cookie-согласие для сайта vikashet.
   Google Analytics 4 работает в Consent Mode v2: до согласия — без cookie,
   после «Принять» — полностью. Яндекс Метрика загружается только после согласия. */

/* Готовое первое сообщение в WhatsApp и Telegram: с какой страницы пишет человек
   и, если он пришёл из нейросети, из какой. Источник запоминается на всю сессию. */
(function () {
  var AI = [['chatgpt', 'ChatGPT'], ['openai', 'ChatGPT'], ['perplexity', 'Perplexity'], ['gemini', 'Gemini'],
    ['copilot', 'Copilot'], ['deepseek', 'DeepSeek'], ['claude.ai', 'Claude'], ['grok', 'Grok'],
    ['alice.yandex', 'Алиса'], ['qwen', 'Qwen'], ['kimi', 'Kimi']];
  function detect(s) {
    s = (s || '').toLowerCase();
    for (var i = 0; i < AI.length; i++) if (s.indexOf(AI[i][0]) >= 0) return AI[i][1];
    return '';
  }
  var ai = '';
  try {
    var ref = '';
    try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
    ai = detect(new URLSearchParams(location.search).get('utm_source')) || detect(ref);
    if (ai) sessionStorage.setItem('vs_ai', ai); else ai = sessionStorage.getItem('vs_ai') || '';
  } catch (e) {}
  window.vsAi = function () { return ai; };

  var NAMES = {
    '/': 'Главная',
    '/influence-marketing.html': 'Закупка рекламы у блогеров',
    '/event-marketing.html': 'Маркетинг мероприятий',
    '/it-marketing.html': 'Маркетинг для IT',
    '/marketing-polsha.html': 'Маркетолог в Польше',
    '/portfolio-content.html': 'Портфолио контента',
    '/cases/marketing-metrics.html': 'Кейсы',
    '/services/ai-obrabotka-zayavok.html': 'ИИ-обработка заявок',
    '/services/avtovoronka-telegram.html': 'Автоворонка в Telegram',
    '/services/blogery-dlya-kliniki.html': 'Блогеры для клиники',
    '/services/growth-marketing-edtech-saas.html': 'Маркетинг для EdTech и SaaS',
    '/services/gtm-marketing.html': 'GTM-маркетинг',
    '/services/ii-agenty-dlya-biznesa.html': 'ИИ-агенты для бизнеса',
    '/services/influence-marketing-it.html': 'Блогеры для IT и приложений',
    '/services/kontent-zavod.html': 'Контент-завод',
    '/services/marketing-dlya-psihologa.html': 'Маркетолог для психолога',
    '/services/pr-i-iventy-dlya-lichnogo-brenda.html': 'Пиар личного бренда',
    '/services/prodvizhenie-instagram.html': 'Продвижение в Instagram',
    '/services/prodvizhenie-marafonov-i-vebinarov.html': 'Продвижение марафонов и вебинаров',
    '/services/prodvizhenie-threads.html': 'Продвижение в Threads',
    '/services/prodvizhenie-tiktok.html': 'Продвижение в TikTok',
    '/services/smm-almaty.html': 'SMM в Алматы',
    '/services/smm-dlya-zastroyshchika.html': 'SMM для застройщика',
    '/services/target-instagram-tiktok.html': 'Таргет в Instagram и TikTok',
    '/services/ugc-dlya-zastroyshchika.html': 'UGC для застройщика',
    '/services/zakupka-reklamy-telegram.html': 'Закупка рекламы в Telegram'
  };
  function label() {
    var path = location.pathname.replace(/index\.html$/, '');
    if (NAMES[path]) return NAMES[path];
    var h = document.querySelector('h1');
    var t = ((h && h.textContent) || document.title || '').replace(/\s+/g, ' ').trim().split(/[:—|]/)[0].trim();
    return t.length > 60 ? t.slice(0, 57) + '…' : t;
  }
  window.vsPageLabel = label;
  function message() {
    return 'Здравствуйте! Пишу со страницы «' + label() + '».' + (ai ? ' Ссылку на сайт дал ' + ai + '.' : '');
  }
  var WA = /^https:\/\/wa\.me\/(\d+)/, TG = /^https:\/\/t\.me\/vikashet\/?(\?|$)/;
  function prefill(a) {
    var h = a.getAttribute('href') || '', m = h.match(WA), text = encodeURIComponent(message());
    if (m) a.setAttribute('href', 'https://wa.me/' + m[1] + '?text=' + text);
    else if (TG.test(h)) a.setAttribute('href', 'https://t.me/vikashet?text=' + text);
  }
  function run() {
    var lang = (document.documentElement.getAttribute('lang') || 'ru').toLowerCase();
    if (lang.indexOf('ru') !== 0) return; // польские и английские страницы не трогаем
    var links = document.querySelectorAll('a[href^="https://wa.me/"], a[href^="https://t.me/vikashet"]');
    for (var i = 0; i < links.length; i++) prefill(links[i]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();

(function () {
  var GA_ID = 'G-ZQ5NM312RY';
  var YM_ID = 114270520; // номер счётчика Яндекс Метрики
  var KEY = 'vs_cookie_consent_v2'; // v2: в согласие добавлена реклама Google — спрашиваем заново // 'granted' | 'denied'
  var BASE = '/';

  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  // --- Google tag + Consent Mode v2 ---
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  var choice = getChoice();
  gtag('consent', 'default', {
    ad_storage: choice === 'granted' ? 'granted' : 'denied',
    ad_user_data: choice === 'granted' ? 'granted' : 'denied',
    ad_personalization: choice === 'granted' ? 'granted' : 'denied',
    analytics_storage: choice === 'granted' ? 'granted' : 'denied',
    wait_for_update: 500
  });
  var g = document.createElement('script');
  g.async = true;
  g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(g);
  gtag('js', new Date());
  // Свои заходы: открыть сайт один раз с ?me=1 на своём телефоне и компьютере (?me=0 — отменить).
  // Такие визиты помечаются traffic_type=internal и отсекаются фильтром в GA4, Метрика для них не грузится.
  var INTERNAL = false;
  try {
    var me = new URLSearchParams(location.search).get('me');
    if (me === '1') localStorage.setItem('vs_internal', '1');
    if (me === '0') localStorage.removeItem('vs_internal');
    INTERNAL = localStorage.getItem('vs_internal') === '1';
  } catch (e) {}
  gtag('config', GA_ID, INTERNAL ? { traffic_type: 'internal' } : {});

  // --- Cloudflare Web Analytics: без cookie и без личных данных, поэтому грузится сразу, без согласия ---
  if (!INTERNAL) {
    var cf = document.createElement('script');
    cf.defer = true;
    cf.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    cf.setAttribute('data-cf-beacon', '{"token": "05ec622ef2664569bb67cd187f08499b"}');
    document.head.appendChild(cf);
  }

  // --- Яндекс Метрика (только после согласия) ---
  var ymLoaded = false;
  function loadYM() {
    if (ymLoaded || !YM_ID || INTERNAL) return;
    ymLoaded = true;
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      k = e.createElement(t); a = e.getElementsByTagName(t)[0];
      k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');
    window.ym(YM_ID, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true });
  }


  // --- Пиксель Meta (только на выбранных страницах и только после согласия) ---
  var FB_ID = '1218306117191130';
  var FB_PAGES = /\/blog\/trendovye-karuseli-instagram/;
  var fbLoaded = false;
  function loadFB() {
    if (fbLoaded || INTERNAL || !FB_PAGES.test(location.pathname)) return;
    fbLoaded = true;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', FB_ID);
    window.fbq('track', 'PageView');
    window.fbq('track', 'ViewContent', { content_name: document.title, content_category: 'Трендовые карусели' });
  }
  window.vsFb = function (ev, params, custom) {
    if (!fbLoaded || !window.fbq) return;
    window.fbq(custom ? 'trackCustom' : 'track', ev, params || {});
  };

  function grant() {
    setChoice('granted');
    gtag('consent', 'update', { analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' });
    loadYM();
    loadFB();
  }
  function deny() { setChoice('denied'); }

  // --- Цели: клики по Telegram/WhatsApp/почте ---
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    var goal = /t\.me\//.test(h) ? 'click_telegram' : /wa\.me|whatsapp/.test(h) ? 'click_whatsapp' : /^mailto:/.test(h) ? 'click_email' : /\.pdf(\?|$)/i.test(h) ? 'download_kp' : null;
    if (!goal) return;
    var ctx = {
      link_url: h,
      contact_page: window.vsPageLabel ? window.vsPageLabel() : location.pathname,
      ai_source: (window.vsAi && window.vsAi()) || 'нет'
    };
    gtag('event', goal, ctx);
    if (/t\.me\/tribute/.test(h)) {
      var m = (a.textContent || '').replace(/\s/g, '').match(/(\d+)₽/);
      window.vsFb('InitiateCheckout', { value: m ? +m[1] : 0, currency: 'RUB', content_name: (a.textContent || '').trim() });
    } else if (goal === 'click_telegram') {
      window.vsFb('Lead', { content_name: 'Telegram-канал' });
    } else {
      window.vsFb('Contact');
    }
    if (window.ym && YM_ID) window.ym(YM_ID, 'reachGoal', goal, { page: ctx.contact_page, ai: ctx.ai_source });
  });

  if (choice === 'granted') { loadYM(); loadFB(); return; }
  if (choice === 'denied') return;

  // --- Баннер ---
  function showBanner() {
    var b = document.createElement('div');
    b.id = 'cookie-banner';
    b.setAttribute('role', 'dialog');
    b.innerHTML =
      '<p>Я использую cookie, сервисы аналитики (Яндекс Метрика, Google Analytics), рекламные метки Google и пиксель Meta, чтобы понимать, какие материалы полезны, и показывать рекламу тем, кому они интересны. ' +
      '<a href="' + BASE + 'privacy.html">Подробнее</a></p>' +
      '<div><button type="button" data-c="no">Только необходимые</button>' +
      '<button type="button" data-c="yes">Принять</button></div>';
    var s = document.createElement('style');
    s.textContent =
      '#cookie-banner{position:fixed;left:16px;right:16px;bottom:16px;max-width:min(620px,calc(100vw - 32px));margin:0 auto;z-index:9999;' +
      'background:#1A1A1A;color:#fff;border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:16px 18px;' +
      'font:500 14px/1.5 Manrope,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.4);display:flex;gap:14px;align-items:center;flex-wrap:wrap}' +
      '#cookie-banner,#cookie-banner *{box-sizing:border-box}#cookie-banner p{flex:1 1 220px;min-width:0;margin:0;color:#ccc}#cookie-banner a{color:#A855F7}' +
      '#cookie-banner div{display:flex;flex-wrap:wrap;gap:8px}#cookie-banner button{cursor:pointer;border-radius:10px;padding:9px 14px;' +
      'font:700 13px Manrope,system-ui,sans-serif;border:1px solid rgba(255,255,255,.2);background:transparent;color:#fff}' +
      '#cookie-banner button{flex:1 1 auto;min-width:0}#cookie-banner button[data-c=yes]{background:#E8372C;border-color:#E8372C}';
    document.head.appendChild(s);
    document.body.appendChild(b);
    b.addEventListener('click', function (e) {
      var c = e.target.getAttribute && e.target.getAttribute('data-c');
      if (!c) return;
      c === 'yes' ? grant() : deny();
      b.remove();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showBanner);
  else showBanner();
})();

/* Цели: клик по кнопке с data-goal (например, покупка агента) */
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('[data-goal]');
  if (!a) return;
  var goal = a.getAttribute('data-goal');
  try { if (window.gtag) gtag('event', goal, { link_url: a.href }); } catch (er) {}
  try { if (window.ym) ym(114270520, 'reachGoal', goal); } catch (er) {}
}, true);

// Попап «подарок за email» на статьях блога
(function () {
  if (!/\/blog\/[^\/]+/.test(location.pathname)) return;
  if (/trendovye-karuseli-instagram/.test(location.pathname)) return; // на этой странице попап не показываем
  var s = document.createElement('script');
  s.src = '/assets/leadpop.js?v=3'; s.defer = true;
  document.head.appendChild(s);
})();

/* Пиксель Meta: переход к примерам агентов и подарок за email */
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href*="karusel-agent"]');
  if (a && window.vsFb) window.vsFb('ViewAgents', { link_url: a.href }, true);
}, true);
(function () {
  var g = window.gtag; if (!g) return;
  window.gtag = function (type, name) {
    try { if (type === 'event' && name === 'leadpop_email' && window.vsFb) window.vsFb('CompleteRegistration', { content_name: 'Подарок за email' }); } catch (e) {}
    return g.apply(this, arguments);
  };
})();
