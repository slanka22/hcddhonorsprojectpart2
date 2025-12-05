// JavaScript for IntelliHire

document.addEventListener('DOMContentLoaded', () => {
    // Mobile navigation toggle
    const nav = document.querySelector('nav ul');
    const toggle = document.createElement('button');
    toggle.textContent = 'Menu';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Toggle navigation');

    toggle.addEventListener('click', () => {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', !expanded);
        nav.style.display = expanded ? 'none' : 'block';
    });

    document.querySelector('header').prepend(toggle);

    // Form validation
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', (e) => {
            const name = form.querySelector('#name');
            const email = form.querySelector('#email');
            const message = form.querySelector('#message');

            if (!name.value || !email.value || !message.value) {
                e.preventDefault();
                alert('Please fill out all fields.');
            }
        });
    }
});