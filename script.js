// Nav scroll state + mobile menu + AJAX contact form
(function(){
  var nav = document.getElementById('nav');
  function onScroll(){
    nav.classList.toggle('scrolled', window.scrollY > 24);
    var cta = document.querySelector('.sticky-cta');
    var past = window.scrollY > window.innerHeight * 0.9;
    var nearBottom = (window.innerHeight + window.scrollY) > (document.body.scrollHeight - 320);
    cta.classList.toggle('show', past && !nearBottom && window.innerWidth < 900);
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  toggle.addEventListener('click', function(){
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.addEventListener('click', function(e){
    if (e.target.tagName === 'A') links.classList.remove('open');
  });

  // Contact form -> contact.php (JSON)
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    note.textContent = 'Sending…';
    note.className = 'form-note';
    var data = new FormData(form);
    fetch('/api/contact', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(Object.fromEntries(data))})
      .then(function(r){ return r.json(); })
      .then(function(j){
        if (j.ok) {
          note.textContent = 'Thanks — your message is on its way. We\'ll reply shortly.';
          note.classList.add('ok');
          form.reset();
        } else {
          note.textContent = j.error || 'Something went wrong. Please email mitchell@msecomllc.com directly.';
          note.classList.add('err');
        }
      })
      .catch(function(){
        note.textContent = 'Something went wrong. Please email mitchell@msecomllc.com directly.';
        note.classList.add('err');
      });
  });
})();
