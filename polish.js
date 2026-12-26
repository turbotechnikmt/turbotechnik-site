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
    'html body .dest-logo-ips{background:#041e33!important}' + 'html body .dest-logo-turbotechnik{width:150px;height:auto;padding:0;background:transparent!important;border:0!important;box-shadow:none!important}' + 'html body .dest-logo-turbotechnik img{max-height:69px!important;background:transparent!important}' +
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
  /* IPS: owner-original PNG from ips-egy-profile PR #7 (dark-compact, white lettering for the dark badge). TurboTechnik: approved transparent original (Luxury, for dark badge, no box) from ips-egy-profile PR #7; Primary transparent also in assets/. Neither is redrawn, stretched or cropped. */
  var LOGOS = {
    ips: '<img src="assets/ips-lockup-dark-compact.png" alt="IPS">',
    smartcloud: '<img src="smartcloud-logo-darkbg-transparent.webp" alt="Smart Cloud">',
    turbotechnik: '<img src="assets/TurboTechnik_Luxury_Transparent.png" alt="TurboTechnik Marine Trading">'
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
if(!document.getElementById('dot-g02-css')){var s=document.createElement('style');s.id='dot-g02-css';s.textContent='.dest,.dest-logo{background:transparent!important;border:0!important;box-shadow:none!important;border-radius:0!important}.dest-logo{padding:0!important}.dests{background:transparent!important;border:0!important;box-shadow:none!important}.dest-logo{width:120px!important;height:70px!important;overflow:visible!important;background:transparent!important}html body .dest-logo img{background:transparent!important;width:auto!important;height:auto!important;max-height:60px!important;max-width:120px!important;object-fit:contain!important;mix-blend-mode:screen!important;transform:none!important;object-position:center!important;margin:0 auto!important;display:block!important}.dests,.destinations,.station-panel{background:transparent!important;border:0!important;box-shadow:none!important}.dest-logo{float:none!important}.ips-crop{width:120px!important;height:70px!important;margin:0 auto!important}html body .dest-logo-ips,html body .dest-logo-smartcloud{background:transparent!important}';document.body.appendChild(s);}
document.title='IPS Egypt - Smart Cloud - TurboTechnik';
var wrap=document.querySelector('.dests');if(wrap){var items=[].slice.call(wrap.querySelectorAll('a.dest'));items.sort(function(a,b){function k(x){var h=x.getAttribute('href')||'';return h.indexOf('ips')>-1?0:(h.indexOf('smartcloud')>-1?1:2);}return k(a)-k(b);});items.forEach(function(x){wrap.appendChild(x);});}
var about=document.body;if(about&&!about.dataset.dotG02){var story=["Our story began with a shared foundation in marine automation. Over the years, two professional paths developed in different directions: marine engineering, machinery and offshore supply on one side; intelligent automation and systems integration on the other.","As industries evolved, the connection between these disciplines became increasingly relevant. Vessels, industrial facilities and modern buildings all depend on reliable equipment, intelligent control, connectivity and safe operations. The opportunity was not simply to bring different businesses together, but to combine their strengths in a way that creates greater value for clients.","Today, TurboTechnik in Dubai, Smart Cloud in Riyadh and IPS Egypt in New Cairo bring complementary technical and commercial capabilities into a coordinated business platform. From equipment sourcing and technical specification to integrated systems and project support, our companies connect specialist knowledge with practical delivery.","Our ambition is to grow with the needs of the markets we serve, extending our capabilities where they create meaningful value. We believe progress comes from connecting expertise without compromising specialization."];
var els=about.querySelectorAll('h1,h2,h3,p,div,span');for(var i=0;i<els.length;i++){var t=(els[i].textContent||'').trim();if(t==='Two minds. Two journeys. One reunion.'||t==='Three specialist companies. One connected engineering vision.'){els[i].textContent='Built on expertise. Connected by vision.';}if(t.indexOf('Smart Cloud')===0&&t.indexOf('IPS')>-1&&t.length<60){els[i].textContent='IPS Egypt - Smart Cloud - TurboTechnik';}}
var ps=[].slice.call(about.querySelectorAll('p,div,span,li')).filter(function(p){var t=p.textContent||'';var u=t.trim();return u.indexOf('It began in marine automation')===0||u.indexOf('Years later, the two journeys')===0||u.indexOf('That reunion became our group')===0;});
if(ps.length){ps[0].textContent=story[0];var anchor=ps[0];for(var j=1;j<story.length;j++){var np=document.createElement('p');np.className=ps[0].className;np.textContent=story[j];anchor.parentNode.insertBefore(np,anchor.nextSibling);anchor=np;}for(var m=1;m<ps.length;m++){ps[m].remove();}about.dataset.dotG02='1';}}
}catch(e){}}
function later(){setTimeout(run,0);setTimeout(run,300);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',later);else later();window.addEventListener('load',run);})();

/* G02 localization: scoped stable keys for #about story only (heading + 4 paragraphs). No whole-body text matching. */
(function(){
var G02={
en:{heading:"Built on expertise. Connected by vision.",p1:"Our story began with a shared foundation in marine automation. Over the years, two professional paths developed in different directions: marine engineering, machinery and offshore supply on one side; intelligent automation and systems integration on the other.",p2:"As industries evolved, the connection between these disciplines became increasingly relevant. Vessels, industrial facilities and modern buildings all depend on reliable equipment, intelligent control, connectivity and safe operations. The opportunity was not simply to bring different businesses together, but to combine their strengths in a way that creates greater value for clients.",p3:"Today, TurboTechnik in Dubai, Smart Cloud in Riyadh and IPS Egypt in New Cairo bring complementary technical and commercial capabilities into a coordinated business platform. From equipment sourcing and technical specification to integrated systems and project support, our companies connect specialist knowledge with practical delivery.",p4:"Our ambition is to grow with the needs of the markets we serve, extending our capabilities where they create meaningful value. We believe progress comes from connecting expertise without compromising specialization."},
ar:{heading:"قائم على الخبرة. متصل بالرؤية.",p1:"بدأت قصتنا من أساس مشترك في الأتمتة البحرية. وعلى مرّ السنوات، تطوّر مساران مهنيان في اتجاهين مختلفين: الهندسة البحرية والآلات والإمداد البحري في جانب؛ والأتمتة الذكية وتكامل الأنظمة في الجانب الآخر.",p2:"ومع تطوّر الصناعات، أصبح الترابط بين هذه التخصصات أكثر أهمية. فالسفن والمنشآت الصناعية والمباني الحديثة تعتمد جميعها على معدات موثوقة، وتحكّم ذكي، واتصال، وعمليات آمنة. ولم تكن الفرصة مجرد جمع شركات مختلفة، بل دمج نقاط قوتها بطريقة تخلق قيمة أكبر للعملاء.",p3:"اليوم، تجمع TurboTechnik في دبي، وSmart Cloud في الرياض، وIPS Egypt في القاهرة الجديدة قدرات تقنية وتجارية متكاملة ضمن منصة أعمال منسّقة. ومن توريد المعدات والمواصفات الفنية إلى الأنظمة المتكاملة ودعم المشاريع، تربط شركاتنا المعرفة المتخصصة بالتنفيذ العملي.",p4:"طموحنا هو النمو مع احتياجات الأسواق التي نخدمها، وتوسيع قدراتنا حيث تخلق قيمة ذات معنى. ونؤمن بأن التقدم يأتي من ربط الخبرات دون المساس بالتخصص."},
ru:{heading:"Основано на опыте. Объединено видением.",p1:"Наша история началась с общей основы в морской автоматизации. С годами два профессиональных пути развивались в разных направлениях: морская инженерия, оборудование и офшорное снабжение с одной стороны; интеллектуальная автоматизация и системная интеграция — с другой.",p2:"По мере развития отраслей связь между этими дисциплинами становилась всё более значимой. Суда, промышленные объекты и современные здания зависят от надёжного оборудования, интеллектуального управления, связности и безопасной эксплуатации. Возможность заключалась не просто в объединении разных компаний, а в сочетании их сильных сторон так, чтобы создавать большую ценность для клиентов.",p3:"Сегодня TurboTechnik в Дубае, Smart Cloud в Эр-Рияде и IPS Egypt в Новом Каире объединяют взаимодополняющие технические и коммерческие возможности в скоординированную бизнес-платформу. От поставки оборудования и технических спецификаций до интегрированных систем и поддержки проектов наши компании соединяют специальные знания с практической реализацией.",p4:"Наше стремление — расти вместе с потребностями рынков, которые мы обслуживаем, расширяя наши возможности там, где они создают значимую ценность. Мы верим, что прогресс достигается объединением экспертизы без ущерба для специализации."},
zh:{heading:"以专业为基础。以愿景相连接。",p1:"我们的故事始于船舶自动化领域的共同基础。多年来，两个专业方向朝着不同路径发展：一边是船舶工程、机械设备与海上供应；另一边是智能自动化与系统集成。",p2:"随着各行业不断发展，这些学科之间的联系日益重要。船舶、工业设施和现代建筑都依赖可靠的设备、智能控制、互联互通与安全运营。机会不仅仅在于将不同企业汇聚在一起，而是以能为客户创造更大价值的方式结合各自的优势。",p3:"如今，位于迪拜的 TurboTechnik、位于利雅得的 Smart Cloud 和位于新开罗的 IPS Egypt 将互补的技术与商业能力汇聚成一个协调一致的业务平台。从设备采购和技术规格，到集成系统和项目支持，我们的公司将专业知识与实际交付相结合。",p4:"我们的愿景是随着所服务市场的需求而成长，在能够创造真正价值的领域扩展我们的能力。我们相信，进步源于连接专业能力，同时不牺牲专业化。"}};
var KEYS=['heading','p1','p2','p3','p4'];
function lang(){var l=(document.documentElement.lang||'').toLowerCase().slice(0,2);if(G02[l])return l;try{var s=(localStorage.getItem('tt-lang')||localStorage.getItem('lang')||localStorage.getItem('language')||'').toLowerCase().slice(0,2);if(G02[s])return s;}catch(e){}return document.documentElement.dir==='rtl'?'ar':'en';}
var applying=false;
function apply(){if(applying)return;var about=document.getElementById('about');if(!about)return;applying=true;try{
var heading=about.querySelector(':scope > p.slogan');if(!heading)return;
var paras=[],node=heading.nextElementSibling;
while(node&&!(node.classList&&node.classList.contains('slogan'))&&!(node.classList&&node.classList.contains('grid'))){if(node.tagName==='P')paras.push(node);node=node.nextElementSibling;}
while(paras.length<4){var np=document.createElement('p');about.insertBefore(np,node);paras.push(np);}
while(paras.length>4){var extra=paras.pop();extra.remove();}
var els=[heading].concat(paras),dict=G02[lang()];
els.forEach(function(el,i){el.setAttribute('data-g02-key',KEYS[i]);el.setAttribute('data-no-i18n','');if(el.textContent!==dict[KEYS[i]])el.textContent=dict[KEYS[i]];});
}catch(e){}applying=false;}
function init(){apply();var about=document.getElementById('about');
new MutationObserver(function(){apply();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});
if(about)new MutationObserver(function(){apply();}).observe(about,{childList:true,subtree:true,characterData:true});
document.addEventListener('click',function(e){var t=(e.target.textContent||'').trim().toLowerCase();if(G02[t])setTimeout(apply,0);},true);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.addEventListener('load',apply);
})();
/*DESTINATION-A-V1 Mohamed 2026-12-26 restore V1 dark panel, IPS Concept B first*/
(function(){function fix(){document.querySelectorAll('.dest-logo').forEach(function(el){var ips=el.classList.contains('dest-logo-ips');var row=el.closest('a');if(row){row.style.setProperty('background','rgba(255,255,255,.04)','important');row.style.setProperty('border-left','4px solid '+(ips?'#8b5cf6':el.classList.contains('dest-logo-smartcloud')?'#38bdf8':'#f59e0b'),'important');}el.style.setProperty('float','none','important');el.style.setProperty('width','100%','important');el.style.setProperty('height','64px','important');el.style.setProperty('background','transparent','important');el.style.setProperty('border','0','important');el.style.setProperty('box-shadow','none','important');el.style.setProperty('display','flex','important');el.style.setProperty('align-items','center','important');el.style.setProperty('justify-content','flex-start','important');el.style.setProperty('margin','0 0 8px','important');el.style.setProperty('padding','0','important');var img=el.querySelector('img');if(!img)return;if(ips&&img.src.indexOf('IPS_Connected_Platform_Dark')<0)img.src='assets/IPS_Connected_Platform_Dark.svg?v=20261226';img.style.setProperty('width','auto','important');img.style.setProperty('height','auto','important');img.style.setProperty('object-fit','contain','important');img.style.setProperty('background','transparent','important');img.style.setProperty('max-height',ips?'60px':'52px','important');img.style.setProperty('max-width',ips?'260px':'180px','important');});}fix();document.addEventListener('DOMContentLoaded',fix);[100,500,1500,3000].forEach(function(t){setTimeout(fix,t)});})();

(function(){function f(){document.querySelectorAll('.dest-logo').forEach(function(el){var ips=el.classList.contains('dest-logo-ips');el.style.setProperty('justify-content','flex-start','important');var img=el.querySelector('img');if(!img)return;if(ips)img.src='assets/IPS_Connected_Platform_Dark.svg?v=20261226b';img.style.setProperty('display','block','important');img.style.setProperty('opacity','1','important');img.style.setProperty('visibility','visible','important');img.style.setProperty('margin','0','important');img.style.setProperty('width',ips?'240px':'auto','important');img.style.setProperty('height',ips?'60px':'52px','important');img.style.setProperty('max-width',ips?'240px':'180px','important');img.style.setProperty('max-height',ips?'60px':'52px','important');});}f();document.addEventListener('DOMContentLoaded',f);[100,500,1500,3000].forEach(function(t){setTimeout(f,t)});})();

(function(){function f(){var el=document.querySelector('.dest-logo-ips');if(!el)return;el.style.cssText='display:flex!important;align-items:center!important;justify-content:flex-start!important;width:100%!important;height:64px!important;background:transparent!important;border:0!important;box-shadow:none!important;margin:0 0 8px!important;padding:0!important;float:none!important;opacity:1!important;visibility:visible!important';var img=el.querySelector('img');if(!img){img=document.createElement('img');el.appendChild(img);}img.alt='IPS';img.src='assets/IPS_Connected_Platform_Dark.svg?v=20261226e';img.style.cssText='display:block!important;width:240px!important;height:60px!important;max-width:240px!important;max-height:60px!important;object-fit:contain!important;object-position:left center!important;background:transparent!important;opacity:1!important;visibility:visible!important;filter:none!important;transform:none!important;clip-path:none!important;position:static!important;margin:0!important';}f();var n=0;var t=setInterval(function(){f();if(++n>=20)clearInterval(t);},300);})();

(function(){function f(){var el=document.querySelector('.dest-logo-ips');if(!el)return;el.style.setProperty('background-image','url(assets/IPS_Connected_Platform_Dark.svg?v=20261226f)','important');el.style.setProperty('background-repeat','no-repeat','important');el.style.setProperty('background-position','left center','important');el.style.setProperty('background-size','contain','important');el.style.setProperty('height','64px','important');el.style.setProperty('width','240px','important');el.style.setProperty('display','block','important');}f();var n=0;var t=setInterval(function(){f();if(++n>=20)clearInterval(t);},300);})();

(function(){function f(){var el=document.querySelector('.dest-logo-ips');if(!el)return;el.style.setProperty('background-image','none','important');var imgs=el.querySelectorAll('img');imgs.forEach(function(img,i){img.style.setProperty('display',i===0?'block':'none','important');});}f();var n=0;var t=setInterval(function(){f();if(++n>=30)clearInterval(t);},300);})();

(function(){function f(){var el=document.querySelector('.dest-logo-ips');if(!el)return;var imgs=el.querySelectorAll('img');for(var i=imgs.length-1;i>=1;i--)imgs[i].remove();}f();setInterval(f,500);})();

(function(){function f(){var imgs=document.querySelectorAll('img[alt="IPS logo"]');for(var i=imgs.length-1;i>=1;i--)imgs[i].remove();}f();setInterval(f,400);})();

(function(){function f(){var el=document.querySelector('.dest-logo-ips');if(!el)return;el.style.setProperty('position','static','important');el.style.setProperty('float','none','important');var img=el.querySelector('img');if(img){img.style.setProperty('position','static','important');img.style.setProperty('float','none','important');}}f();setInterval(f,400);})();

(function(){function f(){var el=document.querySelector('.dest-logo-ips');if(!el)return;var row=el.closest('a');if(row)row.style.setProperty('padding-top','84px','important');}f();setInterval(f,400);})();

(function(){function f(){document.querySelectorAll('img[alt="IPS logo"]').forEach(function(img){img.remove();});}f();setInterval(f,400);})();
