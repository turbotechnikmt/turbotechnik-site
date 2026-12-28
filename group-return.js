/* Shared header actions v5 (issue #14, owner design approval 8124899075,
   Dot PARTIAL SOURCE PASS / HOLD 8125485416):
   - Compact language dropdown (globe + active code + chevron) inside the
     visible header next to the Group exit on company pages; same reserved
     language action on group home without a Group exit. No four always-
     visible circles, no separate subheader row, no fixed/reparent scripts.
   - Canonical pin palette tokens below are the SINGLE source. Original
     rendered shades are preserved exactly: IPS accent #7c5cff, IPS pin
     gradient middle #7c3aed, IPS pin/tag shade #8b5cff, Smart Cloud accent
     #38bdf8, Smart Cloud pin/tag shade #00b7eb, TurboTechnik gold #f5c518.
     Group index map hotspots/destinations/tags/gradient stops and this
     icon's 3 dots read the same var(--pin-*) tokens, so mutating a token
     moves the rendered map accent and the icon dot together.
   - Route is explicit via data-route="group-home|smartcloud|turbotechnik|ips"
     so draft previews on any origin classify correctly; hostname is only a
     fallback when no data-route is present.
   - Dropdown: aria-haspopup/expanded/controls, role=menu/menuitemradio
     with aria-checked, Enter/Space, ArrowUp/Down, Home/End, Escape and
     outside-click close, focus return to the toggle, 44px targets,
     RTL-safe logical placement, menu is a body-level fixed overlay, outside any filtered/
     scrollable header ancestor (Dot v4 HOLD 8126662290), so backdrop-filter
     containing blocks can never clip or drift it. */
(function(){
 if(window.__groupHeaderV5)return; window.__groupHeaderV5=true;
 var L={en:{label:'Group',title:'Back to group home',language:'Language'},
        ar:{label:'المجموعة',title:'العودة إلى صفحة المجموعة',language:'اللغة'},
        ru:{label:'Группа',title:'На главную страницу группы',language:'Язык'},
        zh:{label:'集团',title:'返回集团主页',language:'语言'}};
 var LANGS=[['en','English','EN'],['ar','العربية','AR'],['ru','Русский','RU'],['zh','中文','ZH']];
 var css=':root{--pin-ips:#7c5cff;--pin-ips-gradient:#7c3aed;--pin-ips-pin:#8b5cff;--pin-smartcloud:#38bdf8;--pin-smartcloud-pin:#00b7eb;--pin-turbotechnik:#f5c518;--pin-ips-gradient:hsl(from var(--pin-ips) calc(h + 10.344) calc(s * 0.83256) calc(l * 0.8502));--pin-ips-pin:hsl(from var(--pin-ips) calc(h + 5.522) s l);--pin-smartcloud-pin:hsl(from var(--pin-smartcloud) calc(h - 5.161) calc(s * 1.0729) calc(l * 0.773))}'
 +'.group-header-actions{display:inline-flex;align-items:center;gap:8px;flex:0 0 auto;box-sizing:border-box}'
 +'.group-return{display:inline-flex;align-items:center;gap:8px;min-height:44px;min-width:44px;padding:8px 14px;box-sizing:border-box;border-radius:999px;background:rgba(8,25,45,.92);color:#fff;border:1px solid rgba(125,211,252,.55);font:700 14px/1 Arial,sans-serif;text-decoration:none;white-space:nowrap}'
 +'.group-return svg{width:22px;height:22px;flex:0 0 auto} html[dir=rtl] .group-return svg{transform:scaleX(-1)}'
 +'.lang-menu{position:relative;display:inline-flex;flex:0 0 auto}'
 +'.lang-toggle{display:inline-flex;align-items:center;gap:6px;min-height:44px;min-width:44px;padding:8px 12px;box-sizing:border-box;border-radius:999px;background:rgba(8,25,45,.92);color:#fff;border:1px solid rgba(125,211,252,.55);font:700 14px/1 Arial,sans-serif;cursor:pointer;white-space:nowrap}'
 +'.lang-toggle .lang-chev{display:inline-block;transition:transform .15s ease}'
 +'.lang-toggle[aria-expanded="true"] .lang-chev{transform:rotate(180deg)}'
 +'.lang-dropdown{position:fixed;z-index:100000;width:190px;max-width:calc(100vw - 16px);box-sizing:border-box;padding:6px;border-radius:14px;background:#08192d;color:#fff;border:1px solid rgba(125,211,252,.55);box-shadow:0 18px 40px rgba(0,0,0,.45)}'
 +'.lang-dropdown[hidden]{display:none!important}'
 +'.lang-dropdown button{display:flex;align-items:center;gap:8px;width:100%;min-height:44px;min-width:44px;padding:10px 12px;box-sizing:border-box;border:0;border-radius:9px;background:transparent;color:#fff;font:600 14px/1.2 Arial,sans-serif;text-align:start;cursor:pointer}'
 +'.lang-dropdown button:hover,.lang-dropdown button:focus-visible{background:rgba(56,189,248,.22)}'
 +'.lang-dropdown button .lang-name{flex:1 1 auto}'
 +'.lang-dropdown button .lang-item-code{opacity:.75;font-weight:800}'
 +'.lang-dropdown button .lang-check{visibility:hidden;font-weight:800;color:#38d5ea}'
 +'.lang-dropdown button[aria-checked="true"]{background:rgba(56,189,248,.16)}'
 +'.lang-dropdown button[aria-checked="true"] .lang-check{visibility:visible}'
 +'.group-return:focus-visible,.lang-toggle:focus-visible,.lang-dropdown button:focus-visible{outline:2px solid #38d5ea;outline-offset:2px}'
 +'header.site .wrap{padding-inline:clamp(16px,3vw,48px)!important;gap:12px}'
 +'header.site .brand{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
 +'.ttx-nav-in{padding-right:0;padding-left:0}'
 +'.sc-nav .group-header-actions{position:sticky;inset-inline-end:0;margin-inline-start:auto;background:#101828;padding:4px 2px;border-radius:999px;box-shadow:0 0 0 6px #101828}'
 +'@media(max-width:900px){header.site .brand{flex:1 1 auto;font-size:15px}}'
 +'@media(max-width:560px){.hbar{gap:8px!important;padding-inline:12px!important}.hbar .brand img.mark{width:92px!important}.group-return{padding:8px 10px}.lang-toggle{padding:8px 10px}}'
 +'@media(prefers-reduced-motion:reduce){.lang-toggle .lang-chev{transition:none}}';
 var st=document.createElement('style');st.id='group-header-css';st.textContent=css;(document.head||document.documentElement).appendChild(st);
 function lang(){var h=(document.documentElement.lang||'en').slice(0,2).toLowerCase();return L[h]?h:'en';}
 function route(){var el=document.querySelector('[data-route]');if(el)return el.getAttribute('data-route');
   if(/(^|\.)turbotechnikmt\.com$/.test(location.hostname)&&/^\/(index\.html)?$/.test(location.pathname))return 'group-home';
   if(/smartcloud/.test(location.pathname))return 'smartcloud';
   if(/turbotechnik/.test(location.pathname))return 'turbotechnik';
   if(/(^|\.)ips-egy\.com$/.test(location.hostname))return 'ips';
   return '';}
 function anchor(){
   var r=route();
   if(r==='smartcloud')return document.querySelector('.sc-nav');
   if(r==='turbotechnik')return document.querySelector('.ttx-nav-in');
   if(r==='ips')return document.querySelector('header .hbar')||document.querySelector('header');
   return document.querySelector('header.site .wrap')||document.querySelector('header .wrap')||document.querySelector('header');
 }
 var actions=null,toggle=null,menu=null,items=[];
 function build(){
   actions=document.createElement('div');
   actions.className='group-header-actions';
   actions.setAttribute('data-no-i18n','');
   if(route()!=='group-home'){
     var link=document.createElement('a');link.className='group-return';link.href='https://turbotechnikmt.com/';
     link.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.1" aria-hidden="true" focusable="false"><path d="M13 3H4V21H13" stroke="currentColor"/><circle class="pin-dot pin-dot-smartcloud" cx="7" cy="7" r="1.6" fill="var(--pin-smartcloud)" stroke="none"/><circle class="pin-dot pin-dot-turbotechnik" cx="7" cy="12" r="1.6" fill="var(--pin-turbotechnik)" stroke="none"/><circle class="pin-dot pin-dot-ips" cx="7" cy="17" r="1.6" fill="var(--pin-ips)" stroke="none"/><path d="M10 12H21M17 8L21 12L17 16" stroke="#38D5EA"/></svg><span class="group-return-label"></span>';
     actions.appendChild(link);
   }
   var wrap=document.createElement('div');wrap.className='lang-menu';
   toggle=document.createElement('button');
   toggle.type='button';toggle.className='lang-toggle';
   toggle.setAttribute('aria-haspopup','menu');
   toggle.setAttribute('aria-expanded','false');
   toggle.setAttribute('aria-controls','group-lang-menu');
   toggle.innerHTML='<span aria-hidden="true">🌐</span><span class="lang-code">EN</span><span class="lang-chev" aria-hidden="true">▾</span>';
   menu=document.createElement('div');
   menu.className='lang-dropdown';menu.id='group-lang-menu';
   menu.setAttribute('role','menu');menu.hidden=true;
   items=LANGS.map(function(entry){
     var b=document.createElement('button');
     b.type='button';b.setAttribute('role','menuitemradio');
     b.setAttribute('aria-checked','false');
     b.setAttribute('data-lang-choice',entry[0]);
     b.setAttribute('lang',entry[0]);
     b.innerHTML='<span class="lang-name"></span><span class="lang-item-code"></span><span class="lang-check" aria-hidden="true">✓</span>';
     b.querySelector('.lang-name').textContent=entry[1];
     b.querySelector('.lang-item-code').textContent=entry[2];
     menu.appendChild(b);
     return b;
   });
   wrap.appendChild(toggle);/* menu appended to body in place(): unfiltered overlay */
   actions.appendChild(wrap);
   bind();
 }
 function isOpen(){return toggle&&toggle.getAttribute('aria-expanded')==='true';}
 function positionMenu(){
   if(!isOpen()||!toggle||!menu)return;
   var r=toggle.getBoundingClientRect();
   var w=menu.offsetWidth||190;
   var left=Math.min(Math.max(8,r.right-w),Math.max(8,window.innerWidth-w-8));
   menu.style.left=left+'px';
   var mh=menu.offsetHeight||220;menu.style.top=Math.min(r.bottom+8,Math.max(8,window.innerHeight-mh-8))+'px';
 }
 function open(focusIndex){
   if(!toggle||!menu)return;
   menu.hidden=false;
   toggle.setAttribute('aria-expanded','true');
   positionMenu();
   if(typeof focusIndex==='number'&&items[focusIndex])items[focusIndex].focus();
 }
 function close(returnFocus){
   if(!toggle||!menu)return;
   menu.hidden=true;
   toggle.setAttribute('aria-expanded','false');
   if(returnFocus)toggle.focus();
 }
 function sync(){
   if(!actions)return;
   var cur=lang(),t=L[cur];
   var g=actions.querySelector('.group-return');
   if(g){g.querySelector('.group-return-label').textContent=t.label;g.title=t.title;g.setAttribute('aria-label',t.title);}
   var active=LANGS.filter(function(e){return e[0]===cur;})[0]||LANGS[0];
   if(toggle){
     toggle.querySelector('.lang-code').textContent=active[2];
     toggle.setAttribute('aria-label',t.language+': '+active[1]);
   }
   if(menu)menu.setAttribute('aria-label',t.language);
   items.forEach(function(b){
     var on=b.getAttribute('data-lang-choice')===cur;
     b.setAttribute('aria-checked',on?'true':'false');
     b.classList.toggle('active',on);
     b.removeAttribute('aria-pressed');
   });
 }
 function choose(code){
   var setter=(window.I18N&&window.I18N.setLang)||window.setLang;
   if(setter){setter(code);}
   else{
     document.documentElement.lang=code;
     document.documentElement.dir=code==='ar'?'rtl':'ltr';
     try{localStorage.setItem('tt-lang',code);localStorage.setItem('ips-lang',code);localStorage.setItem('lang',code);}catch(e){}
   }
   sync();
 }
 function bind(){
   var suppressClick=false;
   toggle.addEventListener('click',function(){
     if(suppressClick){suppressClick=false;return;}
     if(isOpen())close(false);else open();
   });
   toggle.addEventListener('keydown',function(e){
     if(e.key==='Enter'||e.key===' '||e.key==='Spacebar'){
       e.preventDefault();suppressClick=true;
       if(isOpen())close(false);else open();
       setTimeout(function(){suppressClick=false;},350);
     }else if(e.key==='ArrowDown'){
       e.preventDefault();open(items.findIndex(function(b){return b.getAttribute('aria-checked')==='true';}));
     }else if(e.key==='ArrowUp'){
       e.preventDefault();open(items.length-1);
     }else if(e.key==='Escape'&&isOpen()){
       e.preventDefault();close(true);
     }
   });
   menu.addEventListener('keydown',function(e){
     var i=items.indexOf(document.activeElement);
     if(e.key==='ArrowDown'){e.preventDefault();items[(i+1)%items.length].focus();}
     else if(e.key==='ArrowUp'){e.preventDefault();items[(i-1+items.length)%items.length].focus();}
     else if(e.key==='Home'){e.preventDefault();items[0].focus();}
     else if(e.key==='End'){e.preventDefault();items[items.length-1].focus();}
     else if(e.key==='Escape'){e.preventDefault();close(true);}
     else if(e.key==='Tab'){close(false);}
     else if((e.key==='Enter'||e.key===' '||e.key==='Spacebar')&&i>-1){
       e.preventDefault();items[i].click();
     }
   });
   items.forEach(function(b){
     b.addEventListener('click',function(){
       choose(b.getAttribute('data-lang-choice'));
       close(true);
     });
   });
   document.addEventListener('click',function(e){
     if(isOpen()&&actions&&!actions.contains(e.target)&&!(menu&&menu.contains(e.target)))close(false);
   });
   document.addEventListener('focusin',function(e){
     if(isOpen()&&actions&&!actions.contains(e.target)&&!(menu&&menu.contains(e.target)))close(false);
   });
   window.addEventListener('resize',positionMenu);
   window.addEventListener('scroll',positionMenu,true);
 }
 function removeLegacy(){
   document.querySelectorAll('.lang-circles,.lang-bar,.lang-corner,.group-header-row').forEach(function(el){
     if(actions&&actions.contains(el))return;
     el.remove();
   });
   document.querySelectorAll('[data-lang]').forEach(function(b){
     if(actions&&actions.contains(b))return;
     var p=b.parentElement;
     if(p&&p!==document.body&&p.querySelectorAll('[data-lang]').length===p.children.length)p.remove();
     else b.remove();
   });
   document.querySelectorAll('.group-return').forEach(function(el){
     if(actions&&actions.contains(el))return;
     el.remove();
   });
 }
 function place(){
   var a=anchor();if(!a)return false;
   if(!actions)build();
   if(actions.parentNode!==a)a.appendChild(actions);
   if(menu&&document.body&&menu.parentNode!==document.body)document.body.appendChild(menu);
   removeLegacy();
   sync();
   return true;
 }
 place();
 var tries=0,timer=setInterval(function(){tries++;place();if(tries>20)clearInterval(timer);},300);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',place);
 window.addEventListener('load',place);
 new MutationObserver(function(){sync();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});
})();
