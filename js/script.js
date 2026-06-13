// ============================================================
// 四月旅行社 — v3: 4-Language · Dynamic Pages · Module System
// ============================================================

(function () {
    'use strict';

    // --- State ---
    let currentLang = 'zh';
    const isDetailPage = window.location.pathname.includes('/pages/');

    // --- DOM ---
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('navToggle');
    const langOptions = document.querySelectorAll('.lang-option');

    // ============================================================
    // LANGUAGE SWITCHING
    // ============================================================
    function switchLanguage(lang) {
        if (currentLang === lang) return;
        currentLang = lang;
        localStorage.setItem('abril-lang', lang);

        // Update UI
        langOptions.forEach(opt => opt.classList.toggle('active', opt.dataset.lang === lang));
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang === 'es' ? 'es' : lang === 'fr' ? 'fr' : 'en';

        // Update i18n elements
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            let value = t(lang, key);
            if (value !== undefined) {
                if (typeof value === 'string' && (value.includes('<span>') || value.includes('<br>'))) {
                    el.innerHTML = value;
                } else if (typeof value === 'string') {
                    el.textContent = value;
                }
            }
        });

        // Re-render dynamic content on detail pages
        if (isDetailPage) renderPageContent();

        document.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
    }

    // Lang switch clicks
    langOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            const lang = opt.dataset.lang;
            if (lang && lang !== currentLang) switchLanguage(lang);
        });
    });

    // ============================================================
    // SCROLL REVEAL
    // ============================================================
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => entry.target.classList.add('visible'), parseInt(delay));
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // ============================================================
    // NAVIGATION SCROLL EFFECTS
    // ============================================================
    let lastScrollY = 0, navVisible = true;

    function updateNav() {
        const scrollY = window.scrollY;
        if (scrollY > 50) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');

        if (scrollY > 300 && !isDetailPage) {
            if (scrollY > lastScrollY + 5 && navVisible) { nav.style.transform = 'translateY(-100%)'; navVisible = false; }
            else if (scrollY < lastScrollY - 5 && !navVisible) { nav.style.transform = 'translateY(0)'; navVisible = true; }
        } else { nav.style.transform = 'translateY(0)'; navVisible = true; }
        lastScrollY = scrollY;
    }
    window.addEventListener('scroll', updateNav, { passive: true });

    // Mobile nav toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => nav.classList.toggle('open'));
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => nav.classList.remove('open'));
        });
    }

    // ============================================================
    // SMOOTH SCROLL
    // ============================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
            }
        });
    });

    // ============================================================
    // HERO CAROUSEL (homepage only)
    // ============================================================
    if (!isDetailPage) {
        const slides = document.querySelectorAll('.hero-slide');
        const dots = document.querySelectorAll('.carousel-dot');
        if (slides.length > 1) {
            let currentSlide = 0, slideInterval;
            const SLIDE_DURATION = 4000;

            function goToSlide(index) {
                if (index === currentSlide) return;
                slides[currentSlide].classList.remove('active');
                slides[currentSlide].classList.add('exit');
                dots[currentSlide].classList.remove('active');
                slides[index].classList.remove('exit');
                slides[index].classList.add('active');
                dots[index].classList.add('active');
                currentSlide = index;
            }

            function nextSlide() { goToSlide((currentSlide + 1) % slides.length); }
            slideInterval = setInterval(nextSlide, SLIDE_DURATION);

            dots.forEach(dot => {
                dot.addEventListener('click', function () {
                    clearInterval(slideInterval);
                    goToSlide(parseInt(this.dataset.index));
                    slideInterval = setInterval(nextSlide, SLIDE_DURATION);
                });
            });

            const hero = document.getElementById('hero');
            if (hero) {
                hero.addEventListener('mouseenter', () => clearInterval(slideInterval));
                hero.addEventListener('mouseleave', () => { slideInterval = setInterval(nextSlide, SLIDE_DURATION); });
            }
        }
    }

    // ============================================================
    // CONTACT FORM
    // ============================================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = currentLang === 'zh' ? '✓ 发送成功！' : currentLang === 'es' ? '✓ ¡Enviado!' : currentLang === 'fr' ? '✓ Envoyé!' : '✓ Sent!';
            submitBtn.style.background = 'var(--sage)';
            submitBtn.disabled = true;
            setTimeout(() => { contactForm.reset(); submitBtn.textContent = originalText; submitBtn.style.background = ''; submitBtn.disabled = false; }, 3000);
        });
    }

    // ============================================================
    // DYNAMIC PAGE CONTENT RENDERER (pages/page.html)
    // ============================================================
    function getModuleFromURL() {
        const params = new URLSearchParams(window.location.search);
        return params.get('module') || 'destino';
    }

    function renderPageContent() {
        if (!isDetailPage) return;
        const module = getModuleFromURL();
        const lang = currentLang;
        const d = i18n[lang];
        const container = document.getElementById('pageContent');
        if (!container) return;

        // Update header
        const titleEl = document.getElementById('pageTitle');
        const subtitleEl = document.getElementById('pageSubtitle');
        if (titleEl && d[module]) titleEl.textContent = d[module].title || '';
        if (subtitleEl && d[module]) subtitleEl.textContent = d[module].subtitle || '';
        document.title = (d[module] ? d[module].title + ' | ' : '') + 'Agencia de Viajes Abril';

        let html = '';

        switch (module) {
        // ============================================================
        // ECUADOR OVERVIEW
        // ============================================================
        case 'ecuador':
            html = `
            <section class="page-section"><div class="page-section-inner">
                <div class="info-grid">
                    <div class="info-block">
                        <h3>📋 ${d.ecuador.overview}</h3>
                        <div class="info-card"><h4>🏙️</h4><p>${d.ecuador.capital}</p></div>
                        <div class="info-card"><h4>🗣️</h4><p>${d.ecuador.language}</p></div>
                        <div class="info-card"><h4>💵</h4><p>${d.ecuador.currency}</p></div>
                        <div class="info-card"><h4>🛂</h4><p>${d.ecuador.visa}</p></div>
                        <div class="info-card"><h4>🕐</h4><p>${d.ecuador.timezone}</p></div>
                    </div>
                    <div class="info-block">
                        <h3>🎨 ${d.ecuador.culture}</h3>
                        <div class="info-card"><p>${d.ecuador.race}</p></div>
                        <div class="info-card"><p>${d.ecuador.religion}</p></div>
                        <div class="info-card"><p>${d.ecuador.specialty}</p></div>
                        <div class="info-card"><p>${d.ecuador.artist}</p></div>
                        <div class="info-card"><p>${d.ecuador.food}</p></div>
                    </div>
                </div>
            </div></section>
            <section class="page-section"><div class="page-section-inner">
                <h3 class="page-section-title"><span class="section-icon">🏔️</span> ${d.ecuador.tourism}</h3>
                <div class="highlight-box"><p>${d.ecuador.tourismDesc}</p></div>
                <div class="highlight-box"><p>${d.ecuador.tourismTypes}</p></div>
                <div class="info-grid" style="margin-top:2rem;">
                    <div class="info-block" style="text-align:center;">
                        <img src="../images/ecuador_quito.jpg" alt="Quito" style="width:100%;border-radius:12px;max-height:350px;object-fit:cover;" loading="lazy">
                        <p style="margin-top:0.5rem;font-size:0.85rem;opacity:0.7;">Quito — Capital del Ecuador</p>
                    </div>
                </div>
            </div></section>
            <section class="page-section"><div class="page-section-inner">
                <h3 class="page-section-title"><span class="section-icon">✈️</span> ${d.ecuador.flightsTitle}</h3>
                <p style="text-align:center;margin-bottom:2rem;opacity:0.7;">${d.ecuador.flightsSubtitle}</p>
                <div class="info-grid">
                    <div class="flight-card"><h4>🛫 ${d.ecuador.flightTo}</h4><p>${d.ecuador.flightToDesc}</p><img src="../images/ecuador_flight_to.png" alt="${d.ecuador.flightTo}" style="width:100%;border-radius:8px;margin-top:1rem;" loading="lazy"></div>
                    <div class="flight-card"><h4>🛬 ${d.ecuador.flightFrom}</h4><p>${d.ecuador.flightFromDesc}</p><img src="../images/ecuador_flight_from.png" alt="${d.ecuador.flightFrom}" style="width:100%;border-radius:8px;margin-top:1rem;" loading="lazy"></div>
                </div>
            </div></section>`;
            break;

        // ============================================================
        // DESTINATIONS
        // ============================================================
        case 'destino':
            html = `
            <section class="page-section"><div class="page-section-inner">
                <div class="destino-grid">
                    <div class="destino-card"><div class="destino-card-img" style="background-image:url('../quito.jpg');"><div class="destino-card-tag">Quito</div></div><div class="destino-card-content"><h3>${d.destino.card1.title}</h3><p>${d.destino.card1.desc}</p></div></div>
                    <div class="destino-card"><div class="destino-card-img" style="background-image:url('../mitad-del-mundo.jpg');"><div class="destino-card-tag">Mitad del Mundo</div></div><div class="destino-card-content"><h3>${d.destino.card2.title}</h3><p>${d.destino.card2.desc}</p></div></div>
                    <div class="destino-card"><div class="destino-card-img" style="background-image:url('../amazonas.jpg');"><div class="destino-card-tag">Amazonas</div></div><div class="destino-card-content"><h3>${d.destino.card3.title}</h3><p>${d.destino.card3.desc}</p></div></div>
                </div>
            </div></section>`;
            break;

        // ============================================================
        // ITINERARY
        // ============================================================
        case 'itinerario':
            const days = ['day1','day2','day3','day45','day67'];
            html = `<section class="page-section"><div class="page-section-inner"><div class="timeline">`;
            days.forEach(day => {
                const dd = d.itinerario[day];
                html += `
                <div class="timeline-item"><div class="timeline-marker"><span class="timeline-day">${day === 'day45' ? 'D4-5' : day === 'day67' ? 'D6-7' : day.replace('day','D')}</span></div>
                <div class="timeline-card"><div class="timeline-card-header"><h3>${dd.title}</h3></div>
                <ul><li>${dd.item1}</li><li>${dd.item2}</li><li>${dd.item3}</li><li>${dd.item4}</li></ul></div></div>`;
            });
            html += `</div></div></section>`;
            break;

        // ============================================================
        // TRANSPORT
        // ============================================================
        case 'transporte':
            html = `
            <section class="page-section"><div class="page-section-inner">
                <div class="transport-grid">
                    <div class="transport-card"><div class="transport-icon-wrap"><div class="transport-icon">✈️</div></div><h3>${d.transporte.card1.title}</h3><p>${d.transporte.card1.desc}</p></div>
                    <div class="transport-card"><div class="transport-icon-wrap"><div class="transport-icon">🚗</div></div><h3>${d.transporte.card2.title}</h3><p>${d.transporte.card2.desc}</p></div>
                    <div class="transport-card"><div class="transport-icon-wrap"><div class="transport-icon">🛶</div></div><h3>${d.transporte.card3.title}</h3><p>${d.transporte.card3.desc}</p></div>
                    <div class="transport-card"><div class="transport-icon-wrap"><div class="transport-icon">🛩️</div></div><h3>${d.transporte.card4.title}</h3><p>${d.transporte.card4.desc}</p></div>
                </div>
            </div></section>`;
            break;

        // ============================================================
        // ALOJAMIENTO (Accommodation & Food)
        // ============================================================
        case 'alojamiento':
            html = `
            <section class="page-section"><div class="page-section-inner">
                <!-- Quito -->
                <h3 class="page-section-title"><span class="section-icon">🏙️</span> ${d.alojamiento.quitoTitle}</h3>
                <div class="highlight-box"><p>${d.alojamiento.quitoFood}</p></div>
                <div class="info-grid" style="margin-bottom:1rem;">
                    <img src="../images/hotel_andean_food1.png" alt="安第斯美食" style="width:48%;border-radius:12px;object-fit:cover;max-height:250px;" loading="lazy">
                    <img src="../images/hotel_andean_food2.png" alt="安第斯美食" style="width:48%;border-radius:12px;object-fit:cover;max-height:250px;" loading="lazy">
                </div>
                <div class="info-grid">
                    <div class="info-block"><h3>🍽️ ${d.alojamiento.urkoTitle}</h3><p>${d.alojamiento.urkoDesc}</p><img src="../images/hotel_urko_restaurant.png" alt="Urko Restaurant" style="width:100%;border-radius:12px;margin-top:1rem;max-height:280px;object-fit:cover;" loading="lazy"></div>
                    <div class="info-block"><h3>🐟 ${d.alojamiento.cevicheriaTitle}</h3><p>${d.alojamiento.cevicheriaDesc}</p><img src="../images/hotel_cevicheria.png" alt="Cevichería" style="width:100%;border-radius:12px;margin-top:1rem;max-height:280px;object-fit:cover;" loading="lazy"></div>
                </div>
                <div class="highlight-box" style="margin-top:2rem;"><h3>🏨 ${d.alojamiento.hotelQuitoTitle}</h3><p>${d.alojamiento.hotelQuitoDesc}</p><img src="../images/hotel_casa_gangotena.png" alt="Casa Gangotena" style="width:100%;border-radius:12px;margin-top:1rem;max-height:350px;object-fit:cover;" loading="lazy"></div>
            </div></section>
            <section class="page-section"><div class="page-section-inner">
                <!-- Amazon -->
                <h3 class="page-section-title"><span class="section-icon">🌳</span> ${d.alojamiento.amazonTitle}</h3>
                <div class="highlight-box"><p>${d.alojamiento.amazonFood}</p></div>
                <div class="highlight-box" style="margin-top:2rem;"><h3>🏕️ ${d.alojamiento.hotelAmazonTitle}</h3><p>${d.alojamiento.hotelAmazonDesc}</p>
                <div class="info-grid" style="margin-top:1rem;">
                    <img src="../images/hotel_ecolodge1.png" alt="Eco-Lodge" style="width:48%;border-radius:12px;object-fit:cover;max-height:280px;" loading="lazy">
                    <img src="../images/hotel_ecolodge2.png" alt="Eco-Lodge" style="width:48%;border-radius:12px;object-fit:cover;max-height:280px;" loading="lazy">
                </div></div>
            </div></section>`;
            break;

        // ============================================================
        // ACTIVITIES
        // ============================================================
        case 'actividades':
            const actCards = [];
            for (let i = 1; i <= 8; i++) {
                actCards.push({ title: d.actividades['card'+i], desc: d.actividades['card'+i+'desc'] });
            }
            const emojis = ['🌐','🏛️','🌳','🦜','🏹','🛶','🌙','⭐'];
            const bgColors = ['#FDF5E6','#F5E0D0','#E8F0E0','#C5D8C0','#F0D5CB','#E8B4A2','#D4C5B8','#FDF5E6'];
            html = `<section class="page-section"><div class="page-section-inner"><div class="actividades-grid">`;
            actCards.forEach((c, i) => {
                html += `<div class="act-card"><div class="act-card-front" style="background:linear-gradient(145deg,${bgColors[i]} 0%,${bgColors[(i+1)%8]} 100%);"><div class="act-card-emoji">${emojis[i]}</div><h3>${c.title}</h3><p>${c.desc}</p></div></div>`;
            });
            html += `</div></div></section>`;
            break;

        // ============================================================
        // SEGURIDAD (Security & Platform Services)
        // ============================================================
        case 'seguridad':
            const insLi = [d.seguridad.cancelLi1, d.seguridad.cancelLi2, d.seguridad.cancelLi3, d.seguridad.cancelLi4];
            const bagLi = [d.seguridad.luggageLi1, d.seguridad.luggageLi2, d.seguridad.luggageLi3];
            const compLi = [d.seguridad.complaintLi1, d.seguridad.complaintLi2, d.seguridad.complaintLi3, d.seguridad.complaintLi4];
            html = `
            <section class="page-section"><div class="page-section-inner">
                <h3 class="page-section-title"><span class="section-icon">🛡️</span> ${d.seguridad.insuranceTitle}</h3>
                <p style="margin-bottom:2rem;font-size:0.9rem;">${d.seguridad.insuranceDesc}</p>
                <div class="info-grid" style="margin-bottom:2rem;text-align:center;">
                    <img src="../images/seg_insurance1.jpg" alt="Allianz Travel" style="height:60px;object-fit:contain;" loading="lazy">
                    <img src="../images/seg_insurance2.jpg" alt="AXA" style="height:60px;object-fit:contain;" loading="lazy">
                    <img src="../images/seg_insurance3.jpg" alt="Mapfre" style="height:60px;object-fit:contain;" loading="lazy">
                </div>
                <div class="seguridad-grid">
                    <div class="seg-card"><div class="seg-card-header"><span class="seg-icon">🛡️</span><h3>${d.seguridad.cancelTitle}</h3></div><ul>${insLi.map(l=>`<li>${l}</li>`).join('')}</ul></div>
                    <div class="seg-card"><div class="seg-card-header"><span class="seg-icon">🧳</span><h3>${d.seguridad.luggageTitle}</h3></div><ul>${bagLi.map(l=>`<li>${l}</li>`).join('')}</ul><img src="../images/seg_luggage.jpg" alt="Luggage Insurance" style="width:100%;border-radius:8px;margin-top:1rem;max-height:180px;object-fit:cover;" loading="lazy"></div>
                    <div class="seg-card"><div class="seg-card-header"><span class="seg-icon">📋</span><h3>${d.seguridad.complaintTitle}</h3></div><ul>${compLi.map(l=>`<li>${l}</li>`).join('')}</ul></div>
                </div>
            </div></section>
            <section class="page-section"><div class="page-section-inner">
                <h3 class="page-section-title"><span class="section-icon">📞</span> ${d.seguridad.serviceTitle}</h3>
                <div class="highlight-box"><p>${d.seguridad.serviceDesc}</p><img src="../images/seg_customer_service.jpg" alt="Customer Service" style="width:100%;border-radius:12px;margin-top:1rem;max-height:350px;object-fit:cover;" loading="lazy"></div>
            </div></section>
            <section class="page-section"><div class="page-section-inner">
                <h3 class="page-section-title"><span class="section-icon">📣</span> ${d.seguridad.marketingTitle}</h3>
                <p style="margin-bottom:2rem;">${d.seguridad.marketingDesc}</p>
                <div class="info-grid">
                    <div class="info-block"><h3>🌐 ${d.seguridad.websiteTitle}</h3><p>${d.seguridad.websiteDesc}</p></div>
                    <div class="info-block"><h3>📱 ${d.seguridad.socialTitle}</h3><p>${d.seguridad.instagram}</p><p>${d.seguridad.tiktok}</p><p>${d.seguridad.red}</p><p>${d.seguridad.youtube}</p></div>
                </div>
                <div class="info-grid" style="margin-top:1.5rem;text-align:center;">
                    <div><img src="../images/seg_brand1.jpg" alt="Brand Partner" style="width:100%;border-radius:12px;max-height:250px;object-fit:cover;" loading="lazy"></div>
                    <div><img src="../images/seg_brand2.avif" alt="Brand Partner" style="width:100%;border-radius:12px;max-height:250px;object-fit:cover;" loading="lazy"></div>
                </div>
                <div class="highlight-box" style="margin-top:2rem;"><h3>📰 ${d.seguridad.newsletterTitle}</h3><p>${d.seguridad.newsletter}</p></div>
            </div></section>
            <section class="page-section"><div class="page-section-inner">
                <h3 class="page-section-title"><span class="section-icon">📧</span> ${d.seguridad.contactTitle}</h3>
                <div class="info-grid">
                    <div class="info-block"><p>📞 ${d.seguridad.phone}</p><p>📧 ${d.seguridad.email}</p><p>🌟 ${d.seguridad.vipEmail}</p><p>🕐 ${d.seguridad.hours}</p></div>
                    <div class="info-block"><p>💬 ${d.seguridad.wechat}</p><p>📱 ${d.seguridad.whatsapp}</p><h3 style="margin-top:1rem;">${d.seguridad.qrTitle}</h3><p>${d.seguridad.qrDesc}</p></div>
                </div>
            </div></section>`;
            break;

        // ============================================================
        // CONTACTO
        // ============================================================
        case 'contacto':
            html = `
            <section class="page-section"><div class="page-section-inner">
                <div class="contacto-grid">
                    <div class="contacto-form-wrap">
                        <form class="contacto-form" id="contactForm">
                            <div class="form-row">
                                <div class="form-group"><label>${d.contacto.form.name}</label><input type="text" placeholder="${lang==='zh'?'您的姓名':lang==='es'?'Tu nombre':lang==='fr'?'Votre nom':'Your name'}" required></div>
                                <div class="form-group"><label>${d.contacto.form.email}</label><input type="email" placeholder="email@example.com" required></div>
                            </div>
                            <div class="form-group"><label>${d.contacto.form.subject}</label><input type="text" placeholder="${lang==='zh'?'主题':lang==='es'?'Asunto':lang==='fr'?'Sujet':'Subject'}"></div>
                            <div class="form-group"><label>${d.contacto.form.message}</label><textarea rows="5" placeholder="${lang==='zh'?'您的留言...':lang==='es'?'Tu mensaje...':lang==='fr'?'Votre message...':'Your message...'}" required></textarea></div>
                            <button type="submit" class="btn btn-primary">${d.contacto.form.submit}</button>
                        </form>
                    </div>
                    <div class="contact-list">
                        <div class="contact-item"><span class="contact-item-icon">📍</span><div><h4>${d.contacto.info.address.title}</h4><p>Quito, Ecuador<br>Calle de las Flores 123</p></div></div>
                        <div class="contact-item"><span class="contact-item-icon">📧</span><div><h4>${d.contacto.info.email.title}</h4><p>info@agencia-abril.com<br>concierge@agencia-abril.com</p></div></div>
                        <div class="contact-item"><span class="contact-item-icon">📱</span><div><h4>${d.contacto.info.phone.title}</h4><p>+34 900 123 456<br>+34 971 654 321</p></div></div>
                        <div class="contact-item"><span class="contact-item-icon">🕐</span><div><h4>${d.contacto.info.hours.title}</h4><p>${d.contacto.info.hours.text}</p></div></div>
                    </div>
                </div>
            </div></section>`;
            break;

        default:
            html = `<section class="page-section"><div class="page-section-inner"><p style="text-align:center;padding:3rem;">Module not found.</p></div></section>`;
        }

        container.innerHTML = html;

        // Re-bind contact form if it exists
        const newForm = document.getElementById('contactForm');
        if (newForm && module === 'contacto') {
            newForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const btn = newForm.querySelector('button[type="submit"]');
                const orig = btn.textContent;
                btn.textContent = lang === 'zh' ? '✓ 发送成功！' : lang === 'es' ? '✓ ¡Enviado!' : lang === 'fr' ? '✓ Envoyé!' : '✓ Sent!';
                btn.style.background = 'var(--sage)';
                btn.disabled = true;
                setTimeout(() => { newForm.reset(); btn.textContent = orig; btn.style.background = ''; btn.disabled = false; }, 3000);
            });
        }

        // Re-observe reveal elements
        document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
    }

    // ============================================================
    // INITIALIZATION
    // ============================================================

    // Load saved language
    try {
        const saved = localStorage.getItem('abril-lang');
        if (saved && ['zh','es','en','fr'].includes(saved)) switchLanguage(saved);
    } catch(e) {}

    // Render dynamic page content
    if (isDetailPage) renderPageContent();

    // Update nav active on detail pages
    if (isDetailPage) {
        const module = getModuleFromURL();
        document.querySelectorAll('.nav-links a').forEach(link => {
            if (link.getAttribute('href').includes('module=' + module)) {
                link.style.color = 'var(--terracotta)';
                link.style.opacity = '1';
            }
        });
    }

    console.log('%c🌸 四月旅行社 %cAgencia de Viajes Abril %c🌿 v3', 'font-size:1.3em;font-weight:bold;color:#D4A574;', 'font-style:italic;color:#A8C4A0;', '');
    console.log('%c4-Language System Ready | Dynamic Pages Active', 'color:#5D4E37;');
})();
