/* Shared header actions v2: prominent reserved language controls + classic exit Group action with 3 pin dots.
   Canonical pin palette tokens below are the single source for icon dots; index pins read same tokens via CSS vars. */
(function(){
 if(window.__groupHeaderV2)return; window.__groupHeaderV2=true;
 var L={en:{label:'Group',title:'Back to group home'},ar:{label:'المجموعة',title:'العودة إلى صفحة المجموعة'},ru:{label:'Группа',title:'На главную страницу группы'},zh:{label:'集团',title:'返回集团主页'}};
 var css=':root{--pin-ips:#8b5cff;--pin-smartcloud:#38bdf8;--pin-turbotechnik:#f5c518}'
 +'.group-header-actions{display:inline-flex;align-items:center;gap:10px;margin-inline-start:12px;flex:0 0 auto}'
 +'.group-return{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:8px 14px;border-radius:999px;background:rgba(8,25,45,.92);color:#fff;border:1px solid rgba(125,211,252,.55);font:700 14px/1 Arial,sans-serif;text-decoration:none;white-space:nowrap}'
 +'.group-return svg{width:22px;height:22px;flex:0 0 auto} html[dir=rtl] .group-return svg{transform:scaleX(-1)}'
 +'.group-return:focus-visible,.lang-circles button:focus-visible{outline:2px solid #38d5ea;outline-offset:3px}'
 +'.group-header-actions .lang-circles,.group-header-actions .lang-bar,.group-header-actions .lang-corner{position:static!important;transform:none!important;display:inline-flex!important;gap:6px!important;margin:0!important;padding:5px!important;background:rgba(3,18,32,.88)!important;border:1px solid rgba(125,211,252,.5)!important;border-radius:999px!important;box-shadow:none!important}'
 +'.group-header-actions .lang-circles button,.group-header-actions .lang-bar button,.group-header-actions .lang-corner button{width:44px!important;height:44px!important;min-width:44px!important;padding:0!important;border-radius:50%!important;font-size:12px!important;font-weight:800!important;line-height:44px!important}'
 +'@media(max-width:900px){.group-header-actions{order:3;flex:1 1 100%;justify-content:flex-end;padding:8px 0}.sc-nav,.ttx-nav-in,.hbar,header.site .wrap{flex-wrap:wrap!important}}';
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 function lang(){var h=(document.documentElement.lang||'en').slice(0,2);return L[h]?h:'en';}
 function isGroupHome(){return /(^|\.)turbotechnikmt\.com$/.test(location.hostname)&&/^\/(index\.html)?$/.test(location.pathname);}
 function place(){
  var nav=document.querySelector('.sc-nav,.ttx-links,header nav.main,header.site nav.main,nav.main'); if(!nav)return false;
  var wrap=document.querySelector('.group-header-actions');
  if(!wrap){wrap=document.createElement('span');wrap.className='group-header-actions';
   var contact=[].slice.call(nav.querySelectorAll('a')).filter(function(a){return /contact/i.test(a.getAttribute('href')||'')||/contact/i.test(a.textContent);}).pop();
   if(contact&&contact.parentNode===nav)contact.after(wrap);else nav.appendChild(wrap);}
  var lc=document.querySelector('.lang-circles,.lang-bar,.lang-corner')||((document.querySelector('button[data-lang]')||{}).parentElement);
  if(lc&&lc.parentNode!==wrap)wrap.prepend(lc);
  if(!isGroupHome()&&!wrap.querySelector('.group-return')){
   document.querySelectorAll('.group-return').forEach(function(e){e.remove();});
   var a=document.createElement('a');a.className='group-return';a.href='https://turbotechnikmt.com/';
   a.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.1" aria-hidden="true" focusable="false"><path d="M13 3H4V21H13" stroke="currentColor"/><circle cx="7" cy="7" r="1.6" fill="var(--pin-smartcloud)" stroke="none"/><circle cx="7" cy="12" r="1.6" fill="var(--pin-turbotechnik)" stroke="none"/><circle cx="7" cy="17" r="1.6" fill="var(--pin-ips)" stroke="none"/><path d="M10 12H21M17 8L21 12L17 16" stroke="#38D5EA"/></svg><span></span>';
   wrap.appendChild(a);}
  var a2=wrap.querySelector('.group-return'); if(a2){var t=L[lang()];a2.querySelector('span').textContent=t.label;a2.title=t.title;a2.setAttribute('aria-label',t.title);}
  return true;
 }
 var tries=0,timer=setInterval(function(){tries++;if(place()&&tries>4)clearInterval(timer);if(tries>20)clearInterval(timer);},300);
 new MutationObserver(function(){place();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});
})();
