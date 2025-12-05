// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-container')) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// Form Validation and Submission
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const company = document.getElementById('company').value.trim();
        const employees = document.getElementById('employees').value;
        const interest = document.getElementById('interest').value;
        const message = document.getElementById('message').value.trim();

        // Validate form
        const errors = [];

        if (!name) errors.push('Full name is required');
        if (!email) errors.push('Email is required');
        if (!isValidEmail(email)) errors.push('Please enter a valid email');
        if (!company) errors.push('Company name is required');
        if (!employees) errors.push('Please select company size');
        if (!interest) errors.push('Please select an interest');
        if (!message) errors.push('Message is required');
        if (message.length < 10) errors.push('Message must be at least 10 characters');

        const formMessage = document.getElementById('formMessage');

        if (errors.length > 0) {
            formMessage.style.display = 'block';
            formMessage.innerHTML = '<strong>Please fix the following:</strong><br>' + errors.join('<br>');
            formMessage.style.color = '#d32f2f';
            formMessage.style.backgroundColor = '#ffebee';
            return;
        }

        // Success message
        formMessage.style.display = 'block';
        formMessage.innerHTML = '<strong>Thank you!</strong> We\'ve received your message and will be in touch within 24 hours.';
        formMessage.style.color = '#388e3c';
        formMessage.style.backgroundColor = '#e8f5e9';

        // Reset form
        contactForm.reset();

        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    });
}

// Email validation helper
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Smooth scroll behavior for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Keyboard navigation - close menu with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuToggle) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Add keyboard focus styling
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all feature cards, pricing cards, and testimonial cards
document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card, .team-card, .value-card, .faq-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Skip to main content link (accessibility)
const skipLink = document.createElement('a');
skipLink.href = '#main';
skipLink.className = 'skip-link';
skipLink.textContent = 'Skip to main content';
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 0;
    background: #0066cc;
    color: white;
    padding: 8px;
    text-decoration: none;
    z-index: 100;
`;

skipLink.addEventListener('focus', () => {
    skipLink.style.top = '0';
});

skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
});

document.body.insertBefore(skipLink, document.body.firstChild);

// Set main tag id for skip link
const mainTag = document.querySelector('main');
if (mainTag) {
    mainTag.id = 'main';
}