// TalentAI Website JS | Mobile Nav & Form Validation

document.addEventListener('DOMContentLoaded', function () {
  // Mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !expanded);
      navMenu.classList.toggle('active');
    });
  }

  // Simple contact form validation
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();
      const formMessage = document.getElementById('form-message');
      let error = '';
      if (!name) {
        error = 'Please enter your name.';
        contactForm.name.focus();
      } else if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
        error = 'Please enter a valid email address.';
        contactForm.email.focus();
      } else if (!message) {
        error = 'Please enter your message.';
        contactForm.message.focus();
      }
      if (error) {
        formMessage.textContent = error;
        formMessage.style.color = '#d32f2f';
        return;
      }
      formMessage.textContent = 'Thank you for contacting us! We will respond soon.';
      formMessage.style.color = '#1a237e';
      contactForm.reset();
    });
  }
});
