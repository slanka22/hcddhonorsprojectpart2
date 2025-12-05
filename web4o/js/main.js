(function () {
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isExpanded));
      nav.classList.toggle('nav-open');
    });
  }

  // Simple contact form validation
  const form = document.getElementById('contact-form');
  const messageBox = document.getElementById('form-message');

  function validateEmail(value) {
    if (!value) return false;
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(value);
  }

  if (form && messageBox) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      messageBox.textContent = '';
      messageBox.classList.remove('error', 'success');

      const name = form.querySelector('#name');
      const email = form.querySelector('#email');
      const message = form.querySelector('#message');
      const consent = form.querySelector('#consent');

      const invalidFields = [];

      if (!name.value.trim()) {
        invalidFields.push('Full name');
      }

      if (!validateEmail(email.value.trim())) {
        invalidFields.push('Work email');
      }

      if (!message.value.trim()) {
        invalidFields.push('Message');
      }

      if (!consent.checked) {
        invalidFields.push('Consent checkbox');
      }

      if (invalidFields.length > 0) {
        messageBox.classList.add('error');
        messageBox.textContent =
          'Please complete the following before submitting: ' +
          invalidFields.join(', ') +
          '.';
        const firstInvalid =
          !name.value.trim()
            ? name
            : !validateEmail(email.value.trim())
            ? email
            : !message.value.trim()
            ? message
            : consent;
        firstInvalid.focus();
        return;
      }

      messageBox.classList.add('success');
      messageBox.textContent =
        'Thank you for reaching out. We have received your request and will be in touch soon.';

      form.reset();
    });
  }

  // Dynamic year in footer
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    const now = new Date();
    yearSpan.textContent = String(now.getFullYear());
  }
})();
