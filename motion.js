(function(){
 var nav=document.getElementById('nav'),b=document.getElementById('burger');
 if(b&&nav){b.addEventListener('click',function(){var o=nav.classList.toggle('open');b.textContent=o?'✕':'☰';b.setAttribute('aria-expanded',o)});
  nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');b.textContent='☰'}})}
 var els=document.querySelectorAll('.rv');
 if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
 var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});
 els.forEach(function(e){io.observe(e)});
})();
