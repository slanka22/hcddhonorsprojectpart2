/* ============================================================================
   TALENTFLOW AI - MAIN JAVASCRIPT
   ============================================================================ */

document.addEventListener('DOMContentLoaded', function() {
    initMobileNavigation();
    initFormValidation();
    initSmoothScroll();
});

/* ============================================================================
   MOBILE NAVIGATION TOGGLE
   ============================================================================ */

function initMobileNavigation() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    if (!mobileToggle || !navMenu) return;

    // Toggle menu on button click
    mobileToggle.addEventListener('click', function() {
        const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
        
        mobileToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');
        
        // Animate hamburger
        const hamburgers = mobileToggle.querySelectorAll('.hamburger');
        if (!isExpanded) {
            hamburgers[0].style.transform = 'rotate(45deg) translateY(10px)';
            hamburgers[1].style.opacity = '0';
            hamburgers[2].style.transform = 'rotate(-45deg) translateY(-10px)';
        } else {
            hamburgers[0].style.transform = 'none';
            hamburgers[1].style.opacity = '1';
            hamburgers[2].style.transform = 'none';
        }
    });

    // Close menu when link is clicked
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileToggle.setAttribute('aria-expanded', 'false');
            navMenu.classList.remove('active');
            
            // Reset hamburger
            const hamburgers = mobileToggle.querySelectorAll('.hamburger');
            hamburgers[0].style.transform = 'none';
            hamburgers[1].style.opacity = '1';
            hamburgers[2].style.transform = 'none';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInside = navMenu.contains(event.target) || mobileToggle.contains(event.target);
        
        if (!isClickInside && navMenu.classList.contains('active')) {
            mobileToggle.setAttribute('aria-expanded', 'false');
            navMenu.classList.remove('active');
            
            // Reset hamburger
            const hamburgers = mobileToggle.querySelectorAll('.hamburger');
            hamburgers[0].style.transform = 'none';
            hamburgers[1].style.opacity = '1';
            hamburgers[2].style.transform = 'none';
        }
    });

    // Update active nav link on page load
    updateActiveNavLink();

    // Update active nav link on hash change
    window.addEventListener('hashchange', updateActiveNavLink);
}

function updateActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        const isActive = href === currentPage || (currentPage === '' && href === 'index.html');
        
        if (isActive) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/* ============================================================================
   FORM VALIDATION
   ============================================================================ */

function initFormValidation() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        if (validateForm(contactForm)) {
            submitForm(contactForm);
        }
    });

    // Real-time validation on blur
    const inputs = contactForm.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });

        input.addEventListener('input', function() {
            // Clear error on input
            const errorSpan = document.getElementById(this.name + 'Error');
            if (errorSpan) {
                errorSpan.classList.remove('show');
            }
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const fields = form.querySelectorAll('input[required], textarea[required], select[required]');

    fields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });

    // Validate terms checkbox
    const termsCheckbox = form.querySelector('input[name="terms"]');
    if (termsCheckbox && !termsCheckbox.checked) {
        const errorSpan = document.getElementById('termsError');
        if (errorSpan) {
            errorSpan.textContent = 'You must agree to the terms and conditions';
            errorSpan.classList.add('show');
        }
        isValid = false;
    }

    return isValid;
}

function validateField(field) {
    let isValid = true;
    let errorMessage = '';
    const errorSpan = document.getElementById(field.name + 'Error');

    const value = field.value.trim();

    // Check if field is empty
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }

    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }

    // Phone validation (optional, but if provided, must be valid format)
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
    }

    // Display or clear error message
    if (errorSpan) {
        if (isValid) {
            errorSpan.textContent = '';
            errorSpan.classList.remove('show');
        } else {
            errorSpan.textContent = errorMessage;
            errorSpan.classList.add('show');
        }
    }

    return isValid;
}

function submitForm(form) {
    // Simulate form submission
    const successMessage = document.getElementById('successMessage');
    
    if (successMessage) {
        // Hide form and show success message
        form.style.display = 'none';
        successMessage.style.display = 'block';

        // Reset form and show it again after 5 seconds
        setTimeout(function() {
            form.reset();
            form.style.display = 'block';
            successMessage.style.display = 'none';
        }, 5000);

        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
        // Fallback: just reset the form
        form.reset();
        alert('Thank you for reaching out! Our team will be in touch shortly.');
    }
}

/* ============================================================================
   SMOOTH SCROLLING FOR ANCHOR LINKS
   ============================================================================ */

function initSmoothScroll() {
    // Get all anchor links
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // Skip if href is just "#"
            if (href === '#') return;

            const targetElement = document.querySelector(href);

            if (targetElement) {
                e.preventDefault();

                // Smooth scroll to element
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Update URL without page reload
                history.pushState(null, null, href);
            }
        });
    });
}

/* ============================================================================
   UTILITY FUNCTIONS
   ============================================================================ */

// Add active class to current page nav link
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Call on page load
setActiveNavLink();
