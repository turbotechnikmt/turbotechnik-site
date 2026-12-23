/* Small centred language circles + clean original company logos on hero destination cards. */
(function () {
  var css =
    '.lang-circles{position:fixed!important;left:50%!important;right:auto!important;top:15px!important;transform:translateX(-50%)!important;z-index:10000!important;display:flex!important;gap:8px!important;background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important}' +
    '.lang-circles button{width:38px!important;height:38px!important;min-width:38px!important;border-radius:50%!important;padding:0!important;display:grid!important;place-items:center!important;font:800 11px/1 Inter,system-ui,sans-serif!important;letter-spacing:.02em!important;background:rgba(6,32,48,.72)!important;color:#dff4fb!important;border:1px solid rgba(255,255,255,.3)!important;backdrop-filter:blur(10px);cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.28);transition:transform .2s ease,background .2s ease,color .2s ease}' +
    '.lang-circles button:hover{transform:translateY(-2px)}' +
    '.lang-circles button.lc-active{background:#25e6ff!important;color:#04263a!important;border-color:#25e6ff!important}' +
    '@media(max-width:900px){.lang-circles{top:78px!important}.lang-circles button{width:34px!important;height:34px!important;min-width:34px!important}}' +
    '.dest-logo{float:left;width:82px;height:60px;margin:1px 16px 10px 0;display:grid;place-items:center;background:rgba(255,255,255,.96);border:1px solid rgba(255,255,255,.65);border-radius:15px;box-shadow:0 10px 24px rgba(0,0,0,.28);overflow:hidden}' +
    '.dest-logo svg{display:block;max-width:72px;max-height:50px}' +
    '.dest .enter{clear:both}';
  function addCss() {
    if (document.getElementById('polish-css')) return;
    var s = document.createElement('style'); s.id = 'polish-css'; s.textContent = css;
    document.head.appendChild(s);
  }
  var LOGOS = {
    ips: '<svg viewBox="0 0 84 44" width="74" height="39" aria-hidden="true"><path d="M8 6 L30 22 L8 38 Z" fill="#22d3ee"/><path d="M22 6 L44 22 L22 38 L32 38 L54 22 L32 6 Z" fill="#5b21b6" opacity=".92"/><text x="52" y="30" font-family="Inter,Arial,sans-serif" font-size="19" font-weight="900" fill="#0b2a3f">IPS</text></svg>',
    smartcloud: '<svg viewBox="0 0 84 44" width="74" height="39" aria-hidden="true"><rect x="3" y="3" width="38" height="38" rx="10" fill="#4f96cc"/><path d="M14 30h15a6 6 0 0 0 1-11.9A9 9 0 0 0 12.6 20 5.5 5.5 0 0 0 14 30Z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><circle cx="31" cy="13" r="3" fill="#d6e3f0"/><text x="46" y="20" font-family="Inter,Arial,sans-serif" font-size="10.5" font-weight="800" fill="#123c5c">Smart</text><text x="46" y="33" font-family="Inter,Arial,sans-serif" font-size="10.5" font-weight="800" fill="#4f96cc">Cloud</text></svg>',
    turbotechnik: '<svg viewBox="0 0 84 44" width="74" height="39" aria-hidden="true"><g fill="#f58220"><path d="M22 4l3.2 6.2 6.9-1.6-1 7 6.3 3.1-5 4.9 2.4 6.6-7-.6-3.4 6.1-4.4-5.5-6.8 1.9.4-7L7.4 22l5.4-4.5-2.8-6.4 7 .2z" transform="translate(2 1) scale(.92)"/><circle cx="22" cy="22" r="6.5" fill="#fff"/></g><text x="44" y="20" font-family="Inter,Arial,sans-serif" font-size="10" font-weight="900" fill="#17324a">Turbo</text><text x="44" y="33" font-family="Inter,Arial,sans-serif" font-size="10" font-weight="900" fill="#f58220">Technik</text></svg>'
  };
  function addLogos() {
    document.querySelectorAll('a.dest').forEach(function (card) {
      if (card.querySelector('.dest-logo')) return;
      var href = card.getAttribute('href') || '';
      var key = href.indexOf('ips-egy') > -1 ? 'ips' : href.indexOf('smartcloud') > -1 ? 'smartcloud' : href.indexOf('turbotechnik') > -1 ? 'turbotechnik' : null;
      if (!key) return;
      var badge = document.createElement('span');
      badge.className = 'dest-logo'; badge.setAttribute('aria-hidden', 'true');
      badge.innerHTML = LOGOS[key];
      card.insertBefore(badge, card.firstChild);
    });
  }
  var LABELS = { EN: 'EN', AR: '\u0639', RU: 'RU', ZH: '\u4e2d', '\u4e2d\u6587': '\u4e2d' };
  function langCode(btn) {
    var raw = (btn.getAttribute('data-lang') || btn.getAttribute('data-locale') || btn.textContent || '').trim().toUpperCase();
    if (raw.indexOf('AR') === 0 || raw === '\u0639') return 'AR';
    if (raw.indexOf('RU') === 0) return 'RU';
    if (raw.indexOf('ZH') === 0 || raw.indexOf('\u4e2d') === 0) return 'ZH';
    return 'EN';
  }
  function styleLanguages() {
    var buttons = Array.prototype.slice.call(document.querySelectorAll('button')).filter(function (b) {
      return /^(EN|AR|RU|ZH|\u0639|\u4e2d|\u4e2d\u6587)$/.test((b.textContent || '').trim().toUpperCase());
    });
    if (buttons.length < 3 || !buttons[0].parentElement) return false;
    var box = buttons[0].parentElement;
    box.classList.add('lang-circles');
    var current = (document.documentElement.lang || 'en').slice(0, 2).toUpperCase();
    buttons.forEach(function (b) {
      var code = langCode(b);
      if (LABELS[code]) b.textContent = LABELS[code];
      b.classList.toggle('lc-active', code === current);
      b.setAttribute('aria-label', code);
    });
    return true;
  }
  function init() {
    addCss(); addLogos();
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      if (styleLanguages() && tries > 4) clearInterval(timer);
      if (tries > 40) clearInterval(timer);
    }, 350);
    document.addEventListener('click', function () { setTimeout(styleLanguages, 60); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
