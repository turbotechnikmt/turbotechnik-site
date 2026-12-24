/* Language circles clear of the header + original company logos on hero destination cards. */
(function () {
  var css =
    '.lang-circles{position:fixed!important;left:50%!important;right:auto!important;top:auto!important;bottom:18px!important;transform:translateX(-50%)!important;z-index:9999;display:flex;gap:6px;direction:ltr;max-width:calc(100vw - 24px);justify-content:center}' +
    '.lang-circles button{width:38px!important;height:38px!important;border-radius:50%!important;padding:0!important;font-size:11px!important;font-weight:800!important;letter-spacing:.02em;display:flex!important;align-items:center!important;justify-content:center!important;box-shadow:0 4px 14px rgba(0,0,0,.35)}' +
    '.lang-circles button:hover{transform:translateY(-1px)}' +
    '.lang-circles button.lc-active{background:#25c2a0!important;color:#04263b!important;border-color:#25c2a0!important}' +
    '@media(max-width:900px){.lang-circles{bottom:14px!important}.lang-circles button{width:36px!important;height:36px!important}}' +
    '.dest-logo{float:left;width:82px;height:60px;margin:0 14px 6px 0;background:#fff;border:1px solid rgba(255,255,255,.35);border-radius:14px;display:flex;align-items:center;justify-content:center;padding:8px 10px;box-sizing:border-box}' +
    '.dest-logo svg{display:block;max-width:72px;max-height:44px}' +
    '.dest-logo img{display:block;width:56px;height:48px;object-fit:contain}' +
    '.dest-logo-smartcloud{background:#041e33}' +
    '.sc-brand-logo img{display:block;width:56px;height:54px;object-fit:contain}' +
    '.dest .enter{clear:both}.logo-clean{font-size:15px!important;line-height:1.35!important;padding:14px 16px!important;text-align:left!important}' +
    '[dir=rtl] .dest-logo{float:right;margin:0 0 6px 14px}';
  function addCss() {
    if (document.getElementById('polish-css')) return;
    var s = document.createElement('style'); s.id = 'polish-css'; s.textContent = css;
    document.head.appendChild(s);
  }
  var LOGOS = {
    ips: '<svg viewBox="0 0 58 44" width="74" height="56" role="img" aria-label="IPS logo"><circle cx="29" cy="18" r="15" fill="none" stroke="#123c5c" stroke-width="2.4"/><path d="M15 18h28M29 4c-6 5-6 23 0 28M29 4c6 5 6 23 0 28" fill="none" stroke="#1a7f8c" stroke-width="1.7"/><text x="29" y="43" text-anchor="middle" font-size="11" font-weight="800" fill="#123c5c">IPS</text></svg>',
    smartcloud: '<img src="smartcloud-logo-darkbg-transparent.webp" alt="Smart Cloud logo" loading="lazy">',
    turbotechnik: '<svg viewBox="0 0 44 44" width="44" height="44" role="img" aria-label="TurboTechnik logo"><circle cx="22" cy="22" r="19" fill="#0a3552"/><path d="M11 15h22M22 15v18" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M13 33c5 3 13 3 18 0" fill="none" stroke="#25c2a0" stroke-width="3" stroke-linecap="round"/></svg>'
  };
  function addLogos() {
    document.querySelectorAll('a.dest').forEach(function (card) {
      if (card.querySelector('.dest-logo')) return;
      var href = card.getAttribute('href') || '';
      var key = href.indexOf('ips-egy') > -1 ? 'ips' : href.indexOf('smartcloud') > -1 ? 'smartcloud' : href.indexOf('turbotechnik.html') > -1 ? 'turbotechnik' : '';
      if (!key) return;
      var badge = document.createElement('span');
      badge.className = 'dest-logo dest-logo-' + key; badge.setAttribute('aria-hidden', 'true');
      badge.innerHTML = LOGOS[key];
      card.insertBefore(badge, card.firstChild);
    });
    document.querySelectorAll('.sc-brand-logo').forEach(function (el) {
      if (el.querySelector('img')) return;
      el.innerHTML = '<img src="smartcloud-logo-darkbg-transparent.webp" alt="Smart Cloud logo">';
    });
  }
  function run() { addCss(); addLogos(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  setTimeout(run, 400); setTimeout(run, 1200);
})();
/* Re-apply after i18n rewrites card content. */
(function(){var n=0;var t=setInterval(function(){n++;document.querySelectorAll('a.dest').forEach(function(card){var href=card.getAttribute('href')||'';if(href.indexOf('smartcloud')<0||card.querySelector('.dest-logo-smartcloud'))return;var b=document.createElement('span');b.className='dest-logo dest-logo-smartcloud';b.setAttribute('aria-hidden','true');b.innerHTML='<img src="smartcloud-logo-darkbg-transparent.webp" alt="Smart Cloud logo" loading="lazy">';card.insertBefore(b,card.firstChild);});document.querySelectorAll('.sc-brand-logo').forEach(function(el){if(!el.querySelector('img'))el.innerHTML='<img src="smartcloud-logo-darkbg-transparent.webp" alt="Smart Cloud logo">';});if(n>20)clearInterval(t);},700);})();
/* Keep every language switcher variant clear of the header, in every language. */
(function(){function fix(){document.querySelectorAll('.lang-circles,.lang-bar,.lang-corner').forEach(function(el){el.style.setProperty('position','fixed','important');el.style.setProperty('top','auto','important');el.style.setProperty('bottom','18px','important');el.style.setProperty('left','50%','important');el.style.setProperty('right','auto','important');el.style.setProperty('transform','translateX(-50%)','important');el.style.setProperty('direction','ltr','important');el.style.setProperty('z-index','9999','important');el.style.setProperty('max-width','calc(100vw - 24px)','important');});}fix();var n=0;var t=setInterval(function(){fix();if(++n>20)clearInterval(t);},700);document.addEventListener('click',function(){setTimeout(fix,50);setTimeout(fix,400);});})();
/* i18n.js creates a fixed top-right language pill; move it to the bottom centre. */
(function(){function fix(){document.querySelectorAll('div[data-no-i18n]').forEach(function(el){if(!el.querySelector('button[data-lang]'))return;el.style.setProperty('position','fixed','important');el.style.setProperty('top','auto','important');el.style.setProperty('bottom','18px','important');el.style.setProperty('left','50%','important');el.style.setProperty('right','auto','important');el.style.setProperty('transform','translateX(-50%)','important');el.style.setProperty('direction','ltr','important');el.style.setProperty('z-index','9999','important');});}fix();var n=0;var t=setInterval(function(){fix();if(++n>30)clearInterval(t);},700);document.addEventListener('click',function(){setTimeout(fix,50);setTimeout(fix,400);});})();
/* Language switcher: top corner, on the Contact centreline (not bottom). */
(function(){function contactEl(){var els=[].slice.call(document.querySelectorAll('header a,header button,nav a,nav button,a,button'));var words=['contact','контакты','контакт','اتصل','تواصل','联系'];for(var i=0;i<els.length;i++){var e=els[i];var href=(e.getAttribute&&e.getAttribute('href'))||'';var txt=(e.textContent||'').trim().toLowerCase();var r=e.getBoundingClientRect();if(r.width<10||r.height<10||r.bottom<0||r.top>220)continue;if(href.indexOf('contact')>-1)return e;for(var w=0;w<words.length;w++){if(txt===words[w]||txt.indexOf(words[w])===0)return e;}}return null;}function fix(){var c=contactEl();document.querySelectorAll('.lang-circles,.lang-bar,.lang-corner,div[data-no-i18n]').forEach(function(el){if(el.hasAttribute('data-no-i18n')&&!el.querySelector('button[data-lang]'))return;el.style.setProperty('position','fixed','important');el.style.setProperty('direction','ltr','important');el.style.setProperty('z-index','9999','important');el.style.setProperty('transform','none','important');el.style.setProperty('bottom','auto','important');var w=el.offsetWidth||170,h=el.offsetHeight||38;var top=14,left=null;if(c){var r=c.getBoundingClientRect();top=Math.max(6,Math.round(r.top+r.height/2-h/2));if(r.right+12+w<=window.innerWidth-8){left=Math.round(r.right+12);}else{left=Math.round(r.left-w-12);}}if(left===null||left<8){el.style.setProperty('left','auto','important');el.style.setProperty('right','12px','important');}else{el.style.setProperty('right','auto','important');el.style.setProperty('left',left+'px','important');}el.style.setProperty('top',top+'px','important');});}fix();setInterval(fix,300);window.addEventListener('resize',fix);window.addEventListener('scroll',fix,{passive:true});document.addEventListener('click',function(){setTimeout(fix,50);setTimeout(fix,400);});})();
