document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Navigation Toggle ---
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.main-nav');
    const bars = document.querySelectorAll('.bar');

    if (menuBtn && nav) {
        menuBtn.addEventListener('click', () => {
            const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
            
            // Toggle State
            menuBtn.setAttribute('aria-expanded', !isExpanded);
            nav.classList.toggle('active');

            // Simple Hamburger Animation (Optional visual flair)
            if (!isExpanded) {
                bars[0].style.transform = "rotate(45deg) translate(5px, 6px)";
                bars[1].style.opacity = "0";
                bars[2].style.transform = "rotate(-45deg) translate(5px, -6px)";
            } else {
                bars[0].style.transform = "none";
                bars[1].style.opacity = "1";
                bars[2].style.transform = "none";
            }
        });
    }

    // --- Contact Form Validation ---
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Get inputs
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');

            // Helper to show/hide error
            const setError = (input, errorId, show) => {
                const errorEl = document.getElementById(errorId);
                if (show) {
                    errorEl.style.display = 'block';
                    input.classList.add('input-error');
                } else {
                    errorEl.style.display = 'none';
                    input.classList.remove('input-error');
                }
            };

            // Validate Name
            if (name.value.trim() === '') {
                setError(name, 'nameError', true);
                isValid = false;
            } else {
                setError(name, 'nameError', false);
            }

            // Validate Email (Simple Regex)
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email.value.trim())) {
                setError(email, 'emailError', true);
                isValid = false;
            } else {
                setError(email, 'emailError', false);
            }

            // Validate Message
            if (message.value.trim() === '') {
                setError(message, 'messageError', true);
                isValid = false;
            } else {
                setError(message, 'messageError', false);
            }

            // Success Action
            if (isValid) {
                // Here you would typically send data to backend
                document.getElementById('formSuccess').hidden = false;
                contactForm.reset();
                setTimeout(() => {
                    document.getElementById('formSuccess').hidden = true;
                }, 5000);
            }
        });
    }
});