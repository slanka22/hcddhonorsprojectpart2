// js/main.js
document.addEventListener("DOMContentLoaded", () => {
    setupMobileNav();
    setupSmoothScrolling();
    setupContactFormValidation();
});

function setupMobileNav() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const menu = document.querySelector("[data-nav-menu]");

    if (!toggle || !menu) return;

    toggle.addEventListener("click", () => {
        const expanded = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!expanded));
        menu.classList.toggle("is-open");
    });
}

function setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]:not([href="#"])');

    links.forEach((link) => {
        link.addEventListener("click", (event) => {
            const href = link.getAttribute("href");
            if (!href) return;
            const target = document.querySelector(href);
            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
                target.focus({ preventScroll: true });
            }
        });
    });
}

function setupContactFormValidation() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const fields = {
        name: {
            el: document.getElementById("contact-name"),
            errorEl: document.getElementById("contact-name-error"),
            validator: (value) => value.trim().length > 1,
            message: "Please enter your full name.",
        },
        email: {
            el: document.getElementById("contact-email"),
            errorEl: document.getElementById("contact-email-error"),
            validator: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
            message: "Please enter a valid work email address.",
        },
        message: {
            el: document.getElementById("contact-message"),
            errorEl: document.getElementById("contact-message-error"),
            validator: (value) => value.trim().length >= 10,
            message: "Please include at least 10 characters so we can better understand your request.",
        },
        topic: {
            els: form.querySelectorAll('input[name="topic"]'),
            errorEl: document.getElementById("contact-topic-error"),
            validator: () => {
                return Array.from(form.querySelectorAll('input[name="topic"]')).some(
                    (input) => input.checked
                );
            },
            message: "Please select a topic.",
        },
    };

    const successEl = document.getElementById("contact-success");

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let isValid = true;

        ["name", "email", "message"].forEach((key) => {
            const config = fields[key];
            if (!config.el || !config.errorEl) return;
            const value = config.el.value || "";
            const valid = config.validator(value);

            if (!valid) {
                isValid = false;
                config.errorEl.textContent = config.message;
                config.el.setAttribute("aria-invalid", "true");
            } else {
                config.errorEl.textContent = "";
                config.el.removeAttribute("aria-invalid");
            }
        });

        const topicConfig = fields.topic;
        if (topicConfig && topicConfig.errorEl) {
            const valid = topicConfig.validator();
            if (!valid) {
                isValid = false;
                topicConfig.errorEl.textContent = topicConfig.message;
            } else {
                topicConfig.errorEl.textContent = "";
            }
        }

        if (!isValid) {
            successEl.textContent = "";
            return;
        }

        form.reset();
        Object.values(fields).forEach((cfg) => {
            if (cfg.errorEl) cfg.errorEl.textContent = "";
            if (cfg.el) cfg.el.removeAttribute("aria-invalid");
        });
        successEl.textContent = "Thank you! Your message has been received. We will follow up shortly.";
    });
}
