// RaptorHR - main.js
// Mobile navigation toggle, smooth scroll, and contact form validation

document.addEventListener('DOMContentLoaded', function(){
  const menuToggle = document.querySelector('.menu-toggle');
  const navList = document.querySelector('.main-nav');
  const skipLink = document.querySelector('.skip-link');

  if(menuToggle){
    menuToggle.addEventListener('click', function(){
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      navList.classList.toggle('open');
    });

    // keyboard support for Enter and Space
    menuToggle.addEventListener('keydown', function(e){
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        this.click();
      }
    });
  }

  // Smooth scrolling for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
        // update focus for a11y
        target.setAttribute('tabindex', '-1');
        target.focus({preventScroll:true});
      }
    });
  });

  // Contact form validation
  const contactForm = document.getElementById('contact-form');
  if(contactForm){
    const nameField = contactForm.querySelector('#name');
    const emailField = contactForm.querySelector('#email');
    const messageField = contactForm.querySelector('#message');
    const formAlert = document.getElementById('form-alert');

    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      // clear previous messages
      formAlert.innerText = '';
      let errors = [];

      if(!nameField.value.trim()) errors.push('Full name is required.');
      if(!validateEmail(emailField.value.trim())) errors.push('A valid work email is required.');
      if(!messageField.value.trim()) errors.push('Please provide a brief message describing your needs.');

      if(errors.length>0){
        formAlert.innerText = errors.join(' ');
        formAlert.classList.add('form-err');
        formAlert.setAttribute('role', 'alert');
        formAlert.setAttribute('aria-live', 'assertive');
        // focus the first invalid field
        if(!nameField.value.trim()) nameField.focus();
        else if(!validateEmail(emailField.value.trim())) emailField.focus();
        else messageField.focus();
        return;
      }

      // Simulate a successful submission
      formAlert.innerText = 'Thanks, your message has been sent. We will reply within 2 business days.';
      formAlert.classList.remove('form-err');
      formAlert.style.color = 'var(--success)';
      formAlert.setAttribute('role', 'status');
      contactForm.reset();
    });
  }

  function validateEmail(email){
    // Simple RFC 5322-ish validation
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

});
