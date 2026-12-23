// Mobile drawer + scrollspy. No dependencies.
(function(){
  var burger=document.querySelector('.burger'),nav=document.querySelector('nav.main');
  if(burger&&nav){
    burger.setAttribute('aria-expanded','false');
    function toggle(open){nav.classList.toggle('open',open);burger.setAttribute('aria-expanded',String(open));burger.textContent=open?'✕':'☰';}
    burger.addEventListener('click',function(){toggle(!nav.classList.contains('open'));});
    nav.addEventListener('click',function(e){if(e.target.tagName==='A')toggle(false);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')toggle(false);});
  }
  var links=[].slice.call(document.querySelectorAll('nav.main a[href^="#"]'));
  if('IntersectionObserver' in window&&links.length){
    var map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a;});
    var io=new IntersectionObserver(function(es){es.forEach(function(en){
      if(en.isIntersecting){links.forEach(function(a){a.classList.remove('active');});
        var a=map[en.target.id];if(a)a.classList.add('active');}});},
      {rootMargin:'-40% 0px -55% 0px'});
    Object.keys(map).forEach(function(id){var el=document.getElementById(id);if(el)io.observe(el);});
  }
})();
