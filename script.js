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

  // Contact form -> FormSubmit (free form backend, no server needed)
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  if(form&&note)form.addEventListener('submit', function(e){
    e.preventDefault();
    var data = new FormData(form);
    if (data.get('website')) { // honeypot: silently "succeed"
      note.textContent = 'Thanks — your message is on its way. We\'ll reply shortly.';
      note.classList.add('ok');
      form.reset();
      return;
    }
    var name = (data.get('name') || '').toString().trim();
    var email = (data.get('email') || '').toString().trim();
    var message = (data.get('message') || '').toString().trim();
    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      note.textContent = 'Please include your name, a valid email, and a message.';
      note.classList.add('err');
      return;
    }
    note.textContent = 'Sending…';
    note.className = 'form-note';
    fetch('https://formsubmit.co/ajax/mitchell@msecomllc.com', {
      method: 'POST',
      headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
      body: JSON.stringify({
        name: name,
        business: (data.get('business') || '').toString(),
        email: email,
        phone: (data.get('phone') || '').toString(),
        message: message,
        _subject: 'Website inquiry — AcceptCryptoFree.com',
        _captcha: 'false',
        _template: 'table'
      })
    })
      .then(function(r){ return r.json(); })
      .then(function(){
        note.textContent = 'Thanks — your message is on its way. We\'ll reply shortly.';
        note.classList.add('ok');
        form.reset();
      })
      .catch(function(){
        note.textContent = 'Something went wrong. Please email mitchell@msecomllc.com directly.';
        note.classList.add('err');
      });
  });
})();
