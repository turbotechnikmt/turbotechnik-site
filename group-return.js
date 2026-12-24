/* Exit gate: floating Group return, top right, blue (Smart Cloud, TurboTechnik, IPS).
   Label follows the page language dynamically: EN / AR / RU / ZH. */
(function () {
  var LABELS = {
    en: { label: 'Group', title: 'Back to group home' },
    ar: { label: 'المجموعة', title: 'العودة إلى صفحة المجموعة' },
    ru: { label: 'Группа', title: 'На главную страницу группы' },
    zh: { label: '集团', title: '返回集团首页' }
  };
  /* Two curved arrows: blue (top) and grey (bottom). */
  var ICON =
    '<svg class="gr-icon" viewBox="0 0 24 24" fill="none" stroke-width="2.4" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<path d="M20.4 9.2A8.6 8.6 0 0 0 5.4 5.3" stroke="#2f7fb8"/>' +
    '<path d="M5.1 2.4v3.1h3.1" stroke="#2f7fb8"/>' +
    '<path d="M3.6 14.8a8.6 8.6 0 0 0 15 3.9" stroke="#8a94a6"/>' +
    '<path d="M18.9 21.6v-3.1h-3.1" stroke="#8a94a6"/>' +
    '</svg>';

  function normalize(lang) {
    lang = String(lang || '').slice(0, 2).toLowerCase();
    return LABELS[lang] ? lang : null;
  }
  function storedLang() {
    try { return normalize(window.localStorage.getItem('tt-lang')); } catch (e) { return null; }
  }
  function pageLang() { return normalize(document.documentElement.lang); }

  function addGroupReturn() {
    if (!document.body || document.querySelector('.group-return')) return;
    var style = document.createElement('style');
    style.textContent =
      '.group-return{position:fixed;top:88px;right:18px;z-index:1200;display:inline-flex;align-items:center;gap:10px;padding:10px 14px;border-radius:999px;background:rgba(255,255,255,.96);color:#17375e;border:1px solid rgba(47,127,184,.45);box-shadow:0 8px 24px rgba(16,55,94,.18);font:700 15px/1 Arial,Helvetica,sans-serif;text-decoration:none;backdrop-filter:blur(8px);transition:transform .18s ease,box-shadow .18s ease,background .18s ease}' +
      '.group-return:hover{transform:translateY(-2px);background:#fff;box-shadow:0 12px 30px rgba(16,55,94,.24)}' +
      '.group-return:focus-visible{outline:2px solid #2f7fb8;outline-offset:3px}' +
      '.group-return .gr-icon{width:20px;height:20px;flex:0 0 auto;transition:transform .35s ease}' +
      '.group-return:hover .gr-icon{transform:rotate(-180deg)}' +
      '@media(max-width:640px){.group-return{top:76px;right:12px;padding:9px 12px;font-size:14px}}' +
      '@media(prefers-reduced-motion:reduce){.group-return,.group-return .gr-icon{transition:none}.group-return:hover .gr-icon{transform:none}}' +
      '.tt-dark .group-return{background:rgba(13,27,42,.94);color:#dbeafe;border-color:rgba(96,165,250,.45)}';
    document.head.appendChild(style);
    var a = document.createElement('a');
    a.className = 'group-return';
    a.href = 'https://turbotechnikmt.com/';
    a.innerHTML = ICON + '<span class="gr-label"></span>';
    document.body.appendChild(a);
    var label = a.querySelector('.gr-label');
    function update(lang) {
      var text = LABELS[normalize(lang) || 'en'];
      label.textContent = text.label;
      a.setAttribute('aria-label', text.title);
      a.title = text.title;
    }
    update(storedLang() || pageLang() || 'en');
    /* React immediately when the language switcher changes <html lang>. */
    if (window.MutationObserver) {
      new MutationObserver(function () { update(pageLang() || storedLang() || 'en'); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }
    document.addEventListener('click', function () {
      window.setTimeout(function () { update(pageLang() || storedLang() || 'en'); }, 0);
    });
    window.addEventListener('storage', function (e) {
      if (e.key === 'tt-lang') update(e.newValue);
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addGroupReturn);
  } else {
    addGroupReturn();
  }
})();
