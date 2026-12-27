/* Shared header actions v3 (issue #14 Dot FAIL revision):
   - Canonical pin palette tokens below are the SINGLE source: group index
     map pins/hotspots/tags/dest accents and this icon's 3 dots all read
     var(--pin-*). Mutating a token moves map accent + icon together.
   - Controls live in a reserved subheader row OUTSIDE collapsed/scrollable
     menus (never inside nav.main / .sc-nav / .ttx-links), visible at
     375/390/430 and desktop, logical-end aligned (RTL-safe), no overlay.
   - Route is explicit via data-route="group-home|smartcloud|turbotechnik|ips"
     so draft previews on any origin classify correctly; hostname is only a
     fallback when no data-route is present.
   - One language control only: legacy fixed/24px styles and reparent scripts
     were removed from pages/polish.js/design-system.css; this script scopes
     44px targets and strips inline fixed positioning from the switcher. */
(function(){
 if(window.__groupHeaderV3)return; window.__groupHeaderV3=true;
 var L={en:{label:'Group',title:'Back to group home'},ar:{label:'المجموعة',title:'العودة إلى صفحة المجموعة'},ru:{label:'Группа',title:'На главную страницу группы'},zh:{label:'集团',title:'返回集团主页'}};
 var css=':root{--pin-ips:#8b5cff;--pin-smartcloud:#38bdf8;--pin-turbotechnik:#f5c518}'
 +'.group-header-row{display:flex;align-items:center;justify-content:flex-end;gap:10px;flex-wrap:wrap;box-sizing:border-box;width:100%;padding:8px 16px;background:rgba(3,18,32,.94);border-bottom:1px solid rgba(125,211,252,.35)}'
 +'.group-return{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:8px 14px;border-radius:999px;background:rgba(8,25,45,.92);color:#fff;border:1px solid rgba(125,211,252,.55);font:700 14px/1 Arial,sans-serif;text-decoration:none;white-space:nowrap}'
 +'.group-return svg{width:22px;height:22px;flex:0 0 auto} html[dir=rtl] .group-return svg{transform:scaleX(-1)}'
 +'.group-return:focus-visible,.group-header-row button[data-lang]:focus-visible{outline:2px solid #38d5ea;outline-offset:3px}'
 +'.group-header-row .lang-circles,.group-header-row .lang-bar,.group-header-row .lang-corner{position:static!important;transform:none!important;display:inline-flex!important;align-items:center!important;height:auto!important;min-height:44px!important;gap:6px!important;margin:0!important;padding:5px!important;background:rgba(3,18,32,.88)!important;border:1px solid rgba(125,211,252,.5)!important;border-radius:999px!important;box-shadow:none!important}'
 +'.group-header-row .lang-circles button,.group-header-row .lang-bar button,.group-header-row .lang-corner button,.group-header-row button[data-lang]{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;padding:0!important;border-radius:50%!important;font-size:12px!important;font-weight:800!important;line-height:44px!important}';
 var st=document.createElement('style');st.id='group-header-css';st.textContent=css;(document.head||document.documentElement).appendChild(st);
 function lang(){var h=(document.documentElement.lang||'en').slice(0,2);return L[h]?h:'en';}
 function route(){var el=document.querySelector('[data-route]');if(el)return el.getAttribute('data-route');
   if(/(^|\.)turbotechnikmt\.com$/.test(location.hostname)&&/^\/(index\.html)?$/.test(location.pathname))return 'group-home';
   if(/smartcloud/.test(location.pathname))return 'smartcloud';
   if(/turbotechnik/.test(location.pathname))return 'turbotechnik';
   if(/(^|\.)ips-egy\.com$/.test(location.hostname))return 'ips';
   return '';}
 function anchor(){return document.querySelector('header.site,header,.ttx-nav,.sc-nav');}
 function place(){
  var a=anchor(); if(!a||!a.parentNode)return false;
  var row=document.querySelector('.group-header-row');
  if(!row){row=document.createElement('div');row.className='group-header-row';row.setAttribute('data-no-i18n','');}
  if(row.previousElementSibling!==a)a.after(row);
  var lc=document.querySelector('.lang-circles,.lang-bar,.lang-corner')||((document.querySelector('button[data-lang]')||{}).parentElement);
  if(lc&&lc!==row){lc.removeAttribute('style');if(lc.parentNode!==row)row.prepend(lc);}
  if(route()!=='group-home'&&!row.querySelector('.group-return')){
   document.querySelectorAll('.group-return').forEach(function(e){e.remove();});
   var link=document.createElement('a');link.className='group-return';link.href='https://turbotechnikmt.com/';
   link.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.1" aria-hidden="true" focusable="false"><path d="M13 3H4V21H13" stroke="currentColor"/><circle cx="7" cy="7" r="1.6" fill="var(--pin-smartcloud)" stroke="none"/><circle cx="7" cy="12" r="1.6" fill="var(--pin-turbotechnik)" stroke="none"/><circle cx="7" cy="17" r="1.6" fill="var(--pin-ips)" stroke="none"/><path d="M10 12H21M17 8L21 12L17 16" stroke="#38D5EA"/></svg><span></span>';
   row.appendChild(link);}
  if(route()==='group-home')row.querySelectorAll('.group-return').forEach(function(e){e.remove();});
  var g=row.querySelector('.group-return'); if(g){var t=L[lang()];g.querySelector('span').textContent=t.label;g.title=t.title;g.setAttribute('aria-label',t.title);}
  return true;
 }
 var tries=0,timer=setInterval(function(){tries++;place();if(tries>20)clearInterval(timer);},300);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',place);else place();
 new MutationObserver(function(){place();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});
})();
