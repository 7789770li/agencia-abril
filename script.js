// ============================================================
// 四月旅行社 — INTERACTIONS v2 (with Editor Integration)
// ============================================================

(function () {
    'use strict';

    // --- State ---
    let currentLang = 'zh';

    // --- DOM Elements ---
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('navToggle');
    const langSwitch = document.getElementById('langSwitch');
    const langOptions = langSwitch.querySelectorAll('.lang-option');

    // ============================================================
    // LANGUAGE SWITCHING (with editor content support)
    // ============================================================
    function switchLanguage(lang) {
        if (currentLang === lang) return;
        currentLang = lang;

        // Update language switch UI
        langOptions.forEach(opt => {
            opt.classList.toggle('active', opt.dataset.lang === lang);
        });

        // Update all i18n elements — check edited content first
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;

            // Check editor overrides first (if editor loaded)
            let editedValue = null;
            if (typeof getEditedText === 'function') {
                editedValue = getEditedText(key, lang);
            }
            if (editedValue) {
                if (editedValue.includes('<span>') || editedValue.includes('<br>')) {
                    el.innerHTML = editedValue;
                } else {
                    el.textContent = editedValue;
                }
                return;
            }

            // Fall back to default i18n
            if (typeof i18n === 'undefined') return;
            const keys = key.split('.');
            let value = i18n[lang];
            for (const k of keys) {
                if (value && typeof value === 'object') {
                    value = value[k];
                } else {
                    value = undefined;
                    break;
                }
            }

            if (value !== undefined) {
                if (typeof value === 'string' && (value.includes('<span>') || value.includes('<br>'))) {
                    el.innerHTML = value;
                } else if (typeof value === 'string') {
                    el.textContent = value;
                }
            }
        });

        // Update HTML lang attribute
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'es';

        // Dispatch custom event
        document.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));

        // Save preference
        try {
            localStorage.setItem('abril-lang', lang);
        } catch (e) {}
    }

    // Language switch click handler
    langOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            const lang = opt.dataset.lang;
            if (lang && lang !== currentLang) {
                switchLanguage(lang);
            }
        });
    });

    // Keyboard shortcut: Ctrl+Shift+L to toggle
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.shiftKey && e.key === 'L') {
            e.preventDefault();
            switchLanguage(currentLang === 'zh' ? 'es' : 'zh');
        }
    });

    // ============================================================
    // SCROLL REVEAL (Intersection Observer)
    // ============================================================
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    const delay = entry.target.dataset.delay || 0;
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, parseInt(delay));
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        }
    );

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // ============================================================
    // NAVIGATION — Scroll Effects
    // ============================================================
    let lastScrollY = 0;
    let navVisible = true;

    function updateNav() {
        const scrollY = window.scrollY;

        // Add scrolled class
        if (scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Hide/show on scroll direction
        if (scrollY > 300) {
            if (scrollY > lastScrollY + 5 && navVisible) {
                nav.style.transform = 'translateY(-100%)';
                navVisible = false;
            } else if (scrollY < lastScrollY - 5 && !navVisible) {
                nav.style.transform = 'translateY(0)';
                navVisible = true;
            }
        } else {
            nav.style.transform = 'translateY(0)';
            navVisible = true;
        }

        lastScrollY = scrollY;
    }

    window.addEventListener('scroll', updateNav, { passive: true });

    // ============================================================
    // MOBILE NAV TOGGLE
    // ============================================================
    navToggle.addEventListener('click', () => {
        nav.classList.toggle('open');
    });

    // Close mobile nav on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
        });
    });

    // ============================================================
    // SMOOTH SCROLL for anchor links
    // ============================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================================
    // ACTIVE NAV LINK HIGHLIGHT
    // ============================================================
    const sections = [];
    document.querySelectorAll('section[id]').forEach(section => {
        sections.push(section);
    });

    const navLinks = document.querySelectorAll('.nav-links a');

    function updateActiveLink() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.style.opacity = '0.5';
            if (link.getAttribute('href') === `#${current}`) {
                link.style.opacity = '1';
                link.style.color = 'var(--terracotta)';
            } else {
                link.style.color = 'var(--brown)';
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });

    // ============================================================
    // CONTACT FORM HANDLER
    // ============================================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(contactForm);
            const data = {};
            formData.forEach((value, key) => { data[key] = value; });

            // Simple validation feedback
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            submitBtn.textContent = currentLang === 'zh' ? '✓ 发送成功！' : '✓ ¡Enviado!';
            submitBtn.style.background = 'var(--sage)';
            submitBtn.disabled = true;

            // Log (for demo)
            console.log('Contact form submitted:', data);

            // Reset after delay
            setTimeout(() => {
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 3000);
        });
    }

    // ============================================================
    // PARALLAX EFFECT ON HERO
    // ============================================================
    const heroParticles = document.querySelector('.hero-particles');
    if (heroParticles) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            const hero = document.getElementById('hero');
            if (hero && scrollY < hero.offsetHeight) {
                const offset = scrollY * 0.4;
                heroParticles.style.transform = `translateY(${offset}px)`;
            }
        }, { passive: true });
    }

    // ============================================================
    // INITIALIZATION
    // ============================================================

    // Load saved language preference
    try {
        const savedLang = localStorage.getItem('abril-lang');
        if (savedLang && (savedLang === 'zh' || savedLang === 'es')) {
            switchLanguage(savedLang);
        }
    } catch (e) {}

    // Initial active link
    updateActiveLink();

    // ============================================================
    // HERO CAROUSEL — Auto-rotate every 4s
    // ============================================================
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    if (slides.length > 1) {
        let currentSlide = 0;
        let slideInterval;
        const SLIDE_DURATION = 4000; // 4 seconds

        function goToSlide(index) {
            if (index === currentSlide) return;
            // Exit current
            slides[currentSlide].classList.remove('active');
            slides[currentSlide].classList.add('exit');
            dots[currentSlide].classList.remove('active');

            // Enter new
            slides[index].classList.remove('exit');
            slides[index].classList.add('active');
            dots[index].classList.add('active');

            currentSlide = index;
        }

        function nextSlide() {
            const next = (currentSlide + 1) % slides.length;
            goToSlide(next);
        }

        // Auto play
        slideInterval = setInterval(nextSlide, SLIDE_DURATION);

        // Dot clicks
        dots.forEach(dot => {
            dot.addEventListener('click', function () {
                const index = parseInt(this.dataset.index);
                clearInterval(slideInterval);
                goToSlide(index);
                slideInterval = setInterval(nextSlide, SLIDE_DURATION);
            });
        });

        // Pause on hover
        const hero = document.getElementById('hero');
        if (hero) {
            hero.addEventListener('mouseenter', () => clearInterval(slideInterval));
            hero.addEventListener('mouseleave', () => {
                slideInterval = setInterval(nextSlide, SLIDE_DURATION);
            });
        }
    }

    console.log(
        '%c🌸 四月旅行社 %cAgencia de Viajes Abril %c🌿',
        'font-size:1.3em;font-weight:bold;color:#D4A574;',
        'font-style:italic;color:#A8C4A0;',
        ''
    );
    console.log(
        '%c穿行赤道腹地，邂逅地球原始野性',
        'color:#5D4E37;font-style:italic;'
    );
    console.log(
        '%cAdéntrate en el corazón del ecuador y descubre la naturaleza salvaje del planeta',
        'color:#5D4E37;font-style:italic;'
    );

})();
