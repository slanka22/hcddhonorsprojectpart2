/* Main JS for AureliaHR site
   - Mobile nav toggle
   - Smooth scrolling for in-page anchors
   - Simple form validation for contact form
*/
(function(){
  'use strict';

  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  if(navToggle && primaryNav){
    navToggle.addEventListener('click', ()=>{
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      primaryNav.classList.toggle('open');
    });
  }

  // Smooth scroll for anchor links
  document.addEventListener('click', (e)=>{
    const a = e.target.closest('a');
    if(!a) return;
    const href = a.getAttribute('href');
    if(href && href.startsWith('#')){
      const target = document.querySelector(href);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
        target.setAttribute('tabindex','-1');
        target.focus({preventScroll:true});
      }
    }
  });

  // Simple contact form validation
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      let valid = true;
      const name = form.querySelector('#name');
      const company = form.querySelector('#company');
      const email = form.querySelector('#email');
      const message = form.querySelector('#message');

      // Clear errors
      form.querySelectorAll('.error').forEach(el=>el.textContent='');

      if(!name.value.trim()){ document.getElementById('error-name').textContent='Please enter your name.'; valid=false; }
      if(!company.value.trim()){ document.getElementById('error-company').textContent='Please enter your company name.'; valid=false; }
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)){ document.getElementById('error-email').textContent='Please enter a valid email.'; valid=false; }
      if(!message.value.trim() || message.value.trim().length < 10){ document.getElementById('error-message').textContent='Please enter a longer message.'; valid=false; }

      if(valid){
        // Simulate submit for demo
        const success = document.getElementById('form-success');
        success.textContent = 'Thanks — we will contact you within one business day.';
        form.reset();
      } else {
        const firstErr = form.querySelector('.error:not(:empty)');
        if(firstErr){ firstErr.previousElementSibling && firstErr.previousElementSibling.focus(); }
      }
    });
  }

  // Set copyright years
  const year = new Date().getFullYear();
  ['year','year-about','year-services','year-contact'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.textContent = year;
  });
})();
