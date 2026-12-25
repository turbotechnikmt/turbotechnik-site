/* Single polish script: language circles clear of the header, original company logos at natural aspect (no crop), and an RTL-safe header. */
(function () {
  if (window.__ttPolishLoaded) return;
  window.__ttPolishLoaded = true;
  var css =
    '.lang-circles,.lang-corner,.lang-bar,div[data-no-i18n]{position:fixed!important;left:50%!important;right:auto!important;top:auto!important;bottom:16px!important;transform:translateX(-50%)!important;z-index:120!important}' +
    '.lang-circles button{width:38px!important;height:38px!important;font-size:11px!important}' +
    '.lang-circles button:hover{transform:translateY(-1px)}' +
    '.lang-circles button.lc-active{background:#25c2f2!important;color:#041e33!important}' +
    '@media(max-width:900px){.lang-circles{bottom:12px!important}.lang-circles button{width:34px!important;height:34px!important}}' +
    '.dest-logo{float:left;width:82px;height:60px;margin:0 10px 6px 0;padding:4px 8px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #d8e2ea;border-radius:10px}' +
    'html body .dest-logo img{display:block;width:auto!important;height:auto!important;max-width:100%!important;max-height:44px!important;object-fit:contain!important}' +
    '.dest-logo-smartcloud{background:#041e33}' +
    'html body .dest-logo-ips{background:#041e33!important}' +
    '.sc-brand-logo img{display:block;width:auto;height:auto;max-width:100%;max-height:44px;object-fit:contain}' +
    'header a.brand img,header .brand img{width:auto!important;height:auto!important;max-width:100%;max-height:44px;object-fit:contain!important}' +
    '.dest .enter{clear:both}.logo-clean{font-size:15px!important;letter-spacing:.02em!important}' +
    '[dir=rtl] .dest-logo{float:right;margin:0 0 6px 10px}' +
    'html[dir=rtl] header .wrap,html[dir=rtl] header.site .wrap{display:flex!important;align-items:center!important;gap:10px;min-width:0}' +
    'html[dir=rtl] header .brand,html[dir=rtl] header.site .brand{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '@media(max-width:640px){html[dir=rtl] header .brand,html[dir=rtl] header.site .brand{font-size:15px}}';
  function addCss() {
    if (document.getElementById('polish-css')) return;
    var s = document.createElement('style'); s.id = 'polish-css'; s.textContent = css;
    document.body.appendChild(s);
  }
  /* IPS: owner-original PNG from ips-egy-profile PR #7 (dark-compact, white lettering for the dark badge). TurboTechnik: existing original profile PNG. Neither is redrawn, stretched or cropped. */
  var LOGOS = {
    ips: '<img src="assets/ips-lockup-dark-compact.png" alt="IPS">',
    smartcloud: '<img src="smartcloud-logo-darkbg-transparent.webp" alt="Smart Cloud">',
    turbotechnik: '<img src="assets/turbotechnik-logo-profile.png" alt="TurboTechnik">'
  };
  function addLogos() {
    document.querySelectorAll('a.dest').forEach(function (card) {
      if (card.querySelector('.dest-logo')) return;
      var href = card.getAttribute('href') || '';
      var key = href.indexOf('ips-egy') > -1 ? 'ips' : href.indexOf('smartcloud') > -1 ? 'smartcloud' : href.indexOf('turbotechnik') > -1 ? 'turbotechnik' : null;
      if (!key) return;
      var badge = document.createElement('span');
      badge.className = 'dest-logo dest-logo-' + key;
      badge.innerHTML = LOGOS[key];
      card.insertBefore(badge, card.firstChild);
    });
  }
  function fix() {
    addCss(); addLogos(); document.querySelectorAll('.sc-brand-logo').forEach(function(el){if(!el.querySelector('img'))el.innerHTML=LOGOS.smartcloud;});
    document.querySelectorAll('.lang-circles,.lang-corner,.lang-bar,div[data-no-i18n]').forEach(function (el) {
      el.style.setProperty('top', 'auto', 'important');
      el.style.setProperty('bottom', '16px', 'important');
      el.style.setProperty('left', '50%', 'important');
      el.style.setProperty('right', 'auto', 'important');
      el.style.setProperty('transform', 'translateX(-50%)', 'important');
    });
    document.querySelectorAll('.lang-switch,.lang-circles-variants').forEach(function (el) {
      el.style.setProperty('top', 'auto', 'important');
      el.style.setProperty('bottom', '64px', 'important');
      el.style.setProperty('left', '50%', 'important');
      el.style.setProperty('right', 'auto', 'important');
      el.style.setProperty('transform', 'translateX(-50%)', 'important');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fix);
  else fix();
  /* Cards/switchers can be re-rendered by page scripts; re-apply briefly, then stop. */
  var n = 0;
  var timer = setInterval(function () { fix(); if (++n >= 20) clearInterval(timer); }, 300);
})();
/* IPS optical size: the compact 3-letter lockup is square (1563x1563) and filled the full 44px badge height, reading larger than the wide TurboTechnik wordmark (900x338, renders ~64x24) and Smart Cloud lockup. Cap IPS at 34px so all three share a consistent optical size; badge and other logos unchanged. */
(function(){var s=document.createElement('style');s.textContent='html body .dest-logo-ips img{max-height:34px!important;max-width:54px!important}';(document.head||document.documentElement).appendChild(s);})();
/* Dot 2026-12-25: exact G02 Our Story, IPS-first station logos, no boxes */
(function(){function run(){try{
if(!document.getElementById('dot-g02-css')){var s=document.createElement('style');s.id='dot-g02-css';s.textContent='.dest,.dest-logo{background:transparent!important;border:0!important;box-shadow:none!important;border-radius:0!important}.dest-logo{padding:0!important}.dests{background:transparent!important;border:0!important;box-shadow:none!important}.dest-logo{width:120px!important;height:70px!important;overflow:visible!important;background:transparent!important}html body .dest-logo img{background:transparent!important;width:auto!important;height:auto!important;max-height:60px!important;max-width:120px!important;object-fit:contain!important;mix-blend-mode:screen!important;transform:none!important;object-position:center!important;margin:0 auto!important;display:block!important}.dests,.destinations,.station-panel{background:transparent!important;border:0!important;box-shadow:none!important}.dest-logo{float:none!important}html body .dest-logo-ips,html body .dest-logo-smartcloud{background:transparent!important}.ips-crop{width:190px!important;height:110px!important;background-size:contain!important;background-position:center!important;background-repeat:no-repeat!important}';document.body.appendChild(s);}
document.title='IPS Egypt - Smart Cloud - TurboTechnik';
var wrap=document.querySelector('.dests');if(wrap){var items=[].slice.call(wrap.querySelectorAll('a.dest'));items.sort(function(a,b){function k(x){var h=x.getAttribute('href')||'';return h.indexOf('ips')>-1?0:(h.indexOf('smartcloud')>-1?1:2);}return k(a)-k(b);});items.forEach(function(x){wrap.appendChild(x);});}
document.querySelectorAll('.dest-logo-ips').forEach(function(x){x.innerHTML='<img alt="IPS logo" src="assets/ips-lockup-dark-compact.png" style="width:140px;height:auto;display:block;margin:0 auto">';});var about=document.body;if(about&&!about.dataset.dotG02){var story=["Our story began with a shared foundation in marine automation. Over the years, two professional paths developed in different directions: marine engineering, machinery and offshore supply on one side; intelligent automation and systems integration on the other.","As industries evolved, the connection between these disciplines became increasingly relevant. Vessels, industrial facilities and modern buildings all depend on reliable equipment, intelligent control, connectivity and safe operations. The opportunity was not simply to bring different businesses together, but to combine their strengths in a way that creates greater value for clients.","Today, TurboTechnik in Dubai, Smart Cloud in Riyadh and IPS Egypt in New Cairo bring these complementary strengths together. Each company retains its own identity and focus, while contributing to a shared vision: engineering solutions that are technically sound, intelligently connected and built to perform.","Our ambition is to grow with the markets we serve: bringing the right expertise to each challenge, and building long-term relationships based on trust, performance and shared success."];
var els=about.querySelectorAll('h1,h2,h3,p,div,span');for(var i=0;i<els.length;i++){var t=(els[i].textContent||'').trim();if(t==='Two minds. Two journeys. One reunion.'||t==='Three specialist companies. One connected engineering vision.'){els[i].textContent='Built on expertise. Connected by vision.';}if(t.indexOf('Smart Cloud')===0&&t.indexOf('IPS')>-1&&t.length<60){els[i].textContent='IPS Egypt - Smart Cloud - TurboTechnik';}}
var ps=[].slice.call(about.querySelectorAll('p,div,span,li')).filter(function(p){var t=p.textContent||'';var u=t.trim();return u.indexOf('It began in marine automation')===0||u.indexOf('Years later, the two journeys')===0||u.indexOf('That reunion became our group')===0;});
if(ps.length){ps[0].textContent=story[0];var anchor=ps[0];for(var j=1;j<story.length;j++){var np=document.createElement('p');np.className=ps[0].className;np.textContent=story[j];anchor.parentNode.insertBefore(np,anchor.nextSibling);anchor=np;}for(var m=1;m<ps.length;m++){ps[m].remove();}about.dataset.dotG02='1';}}
}catch(e){}}
function later(){setTimeout(run,0);setTimeout(run,300);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',later);else later();window.addEventListener('load',run);})();
