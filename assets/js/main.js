(function(){
  'use strict';
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var bar=document.querySelector('.bar'), pbar=document.getElementById('bar');
  function onScroll(){
    var h=document.documentElement.scrollHeight-innerHeight;
    if(pbar) pbar.style.transform='scaleX('+Math.min(h>0?scrollY/h:0,1)+')';
    if(bar) bar.classList.toggle('on',scrollY>8);
  }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();

  var h1=document.querySelector('.hero__h');
  if(h1) requestAnimationFrame(function(){h1.classList.add('in')});

  var rev=$$('.reveal');
  if(!('IntersectionObserver' in window)||reduce){rev.forEach(function(e){e.classList.add('in')})}
  else{
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
    },{rootMargin:'0px 0px -6% 0px',threshold:.1});
    rev.forEach(function(e){io.observe(e)});
  }

  var days=[
    {place:'مدينة نصر',addr:'الدور الثاني، قطعة 264 — بلوك 30، 10 شارع عباس العقاد، مدينة نصر، القاهرة',time:'20:00',tel:'+20 107 078 3308',href:'tel:+201070783308'},
    {place:'مركز تراست الطبي — الدقي',addr:'مركز تراست الطبي، الدقي',time:'15:00',tel:'+20 107 078 3308',href:'tel:+201070783308'},
    {place:'مدينة نصر',addr:'الدور الثاني، قطعة 264 — بلوك 30، 10 شارع عباس العقاد، مدينة نصر، القاهرة',time:'20:00',tel:'+20 107 078 3308',href:'tel:+201070783308'}
  ];
  var picker=document.getElementById('picker');
  if(picker){
    var tabs=$$('[role="tab"]',picker), panel=picker.querySelector('.picker__panel');
    var pPlace=document.getElementById('pPlace'),pAddr=document.getElementById('pAddr'),
        pTime=document.getElementById('pTime'),pTel=document.getElementById('pTel');
    tabs.forEach(function(t){
      t.addEventListener('click',function(){
        var i=parseInt(t.getAttribute('data-i'),10), d=days[i];
        tabs.forEach(function(x){x.setAttribute('aria-selected',String(x===t))});
        panel.classList.add('swap');
        setTimeout(function(){
          pPlace.textContent=d.place; pAddr.textContent=d.addr; pTime.textContent=d.time;
          pTel.textContent=d.tel; pTel.setAttribute('href',d.href);
          panel.classList.remove('swap');
        }, reduce?0:160);
      });
    });
  }

  $$('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var id=a.getAttribute('href'); if(!id||id.length<2)return;
      var t=document.querySelector(id); if(!t)return;
      e.preventDefault();
      scrollTo({top:t.getBoundingClientRect().top+scrollY-70,behavior:reduce?'auto':'smooth'});
    });
  });
})();
