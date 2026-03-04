document.addEventListener('DOMContentLoaded', () => {

    // 1. MOBILE MENU TOGGLE
    const mobileToggle = document.getElementById('mobile-toggle');
    const navList = document.querySelector('.nav-list');
    const icon = mobileToggle.querySelector('i');

    mobileToggle.addEventListener('click', () => {
        navList.classList.toggle('active');
        if (navList.classList.contains('active')) {
            icon.classList.replace('bx-menu', 'bx-x');
        } else {
            icon.classList.replace('bx-x', 'bx-menu');
        }
    });

    // 2. NAV LINK CLICK & MOBILE MENU CLOSE
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            // Close mobile menu
            navList.classList.remove('active');
            icon.classList.replace('bx-x', 'bx-menu');

            // Handle dropdown clicks nicely
            if (this.parentElement.classList.contains('has-dropdown')) {
                // If it's a mobile view, you might want to stop default and toggle dropdown
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    const dropdown = this.nextElementSibling;
                    dropdown.classList.toggle('show-mobile');
                }
            } else {
                // Active link states
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // 3. NAVBAR SCROLL EFFECT
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active spy
        let current = '';
        const sections = document.querySelectorAll('section, header');
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current) && current !== '') {
                link.classList.add('active');
            }
        });
    });

    // 4. ANIMATE ON SCROLL (STAGGERED OBSERVER)
    const fadeElements = document.querySelectorAll('.service-card, .pillar-card, .about-visual, .about-content, .job-card, .legal-box, .split-grid > div, .blog-card');

    // Group elements roughly by viewport appearance
    fadeElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)'; // Increased drop distance for dramatic feel

        // Setup initial transition with no delay (delay will be injected later)
        el.style.transition = 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)';
    });

    const observer = new IntersectionObserver((entries) => {
        // Track how many items appear on screen at the exact same time
        let visibleCount = 0;

        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Apply a dynamic CSS delay so cards don't pop simultaneously
                entry.target.style.transitionDelay = `${visibleCount * 0.15}s`;
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';

                visibleCount++;
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    fadeElements.forEach(el => observer.observe(el));

    // 5. EMAILJS FORM INTEGRATION
    const emailForm = document.getElementById('emailjs-form');
    const submitBtn = document.getElementById('submit-btn');

    if (emailForm) {
        emailForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Store original button text and change to Sending state
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = "<i class='bx bx-loader-alt bx-spin'></i> Sending...";
            submitBtn.disabled = true;

            // !! IMPORTANT: Replace these with your actual IDs !!
            const SERVICE_ID = 'service_grsdue8';
            const TEMPLATE_ID = 'template_ao2t31a';

            // Send form data silently
            emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, this)
                .then(() => {
                    // Success State
                    submitBtn.innerHTML = "<i class='bx bx-check'></i> Sent!";
                    submitBtn.style.backgroundColor = 'var(--accent)';
                    submitBtn.style.color = '#fff';
                    emailForm.reset();

                    // Revert back after a few seconds
                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.style.backgroundColor = '';
                        submitBtn.style.color = '';
                        submitBtn.disabled = false;
                    }, 4000);
                }, (err) => {
                    // Error State
                    console.error("EmailJS Error:", err);
                    submitBtn.innerHTML = "<i class='bx bx-x'></i> Error";
                    submitBtn.style.backgroundColor = '#ef4444';

                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.style.backgroundColor = '';
                        submitBtn.disabled = false;
                    }, 4000);
                });
        });
    }

    // 6. GLOBAL LINK TARGET
    // Adds target="_blank" to all links except internal navigation links and core application routes
    const allLinks = document.querySelectorAll('a');
    const internalRoutes = ['index.html', 'about.html', 'culture.html', 'careers.html', 'blog.html', 'privacy.html', 'terms.html', 'unsubscribe.html', 'dns-watch.html', 'whois-lookup.html', 'contact.html', 'free-trial.html'];

    allLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (!href) return;

        const isInternalCoreRoute = internalRoutes.some(route => href.includes(route));

        // Exclude pure anchor links, nav panel, and core internal routes to prevent infinite duplicate tab UX errors
        if (!href.startsWith('#') && !link.closest('.navbar') && !isInternalCoreRoute) {
            link.setAttribute('target', '_blank');
        }
    });
});
