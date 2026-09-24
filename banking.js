// ============================================
// KEENWIIX BANK — INTERACTIONS
// ============================================

(function () {
    'use strict';

    // ==========================================
    // HEADER SCROLL EFFECT
    // ==========================================
    const header = document.querySelector('.site-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }, { passive: true });
    }

    // ==========================================
    // MOBILE MENU
    // ==========================================
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const body = document.body;

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            const isActive = hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            body.style.overflow = isActive ? 'hidden' : '';
            hamburger.setAttribute('aria-expanded', isActive);
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                body.style.overflow = '';
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                body.style.overflow = '';
                hamburger.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // ==========================================
    // SMOOTH SCROLL (anchor links)
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#' || href.length < 2) return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offset = 100;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==========================================
    // SCROLL PROGRESS INDICATOR
    // ==========================================
    const progressBtn = document.querySelector('.scroll-progress');
    if (progressBtn) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            const maxHeight = document.documentElement.scrollHeight - window.innerHeight;
            const percentage = maxHeight > 0 ? Math.round((scrolled / maxHeight) * 100) : 0;

            progressBtn.textContent = percentage + '%';
            progressBtn.classList.toggle('visible', scrolled > 500);
        }, { passive: true });

        progressBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==========================================
    // REVEAL ANIMATIONS ON SCROLL
    // ==========================================
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        const animatableSelectors = [
            '.feature-row',
            '.testimonial-card',
            '.pricing-card',
            '.number-item',
            '.how-step',
            '.faq-item',
            '.app-text',
            '.app-visual'
        ];

        const elements = document.querySelectorAll(animatableSelectors.join(','));

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('animate');
                    }, (index % 4) * 80);
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        elements.forEach(el => revealObserver.observe(el));
    } else {
        document.querySelectorAll('.feature-row, .testimonial-card, .pricing-card, .number-item, .how-step, .faq-item, .app-text, .app-visual').forEach(el => {
            el.classList.add('animate');
        });
    }

    // ==========================================
    // NUMBER COUNTERS
    // ==========================================
    const counters = document.querySelectorAll('[data-count]');

    const animateCounter = (el) => {
        const target = parseInt(el.getAttribute('data-count'), 10);
        const duration = 1800;
        const startTime = performance.now();

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.floor(target * eased);

            el.textContent = value;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target;
            }
        };

        requestAnimationFrame(update);
    };

    if (counters.length && 'IntersectionObserver' in window) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });

        counters.forEach(el => counterObserver.observe(el));
    } else {
        counters.forEach(el => {
            el.textContent = el.getAttribute('data-count');
        });
    }

    // ==========================================
    // FAQ ACCORDION — close others when one opens
    // ==========================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        item.addEventListener('toggle', () => {
            if (item.open) {
                faqItems.forEach(other => {
                    if (other !== item && other.open) {
                        other.open = false;
                    }
                });
            }
        });
    });

    // ==========================================
    // CARD 3D EFFECT (mouse move, desktop only)
    // ==========================================
    const card = document.querySelector('.card-3d');
    if (card && window.matchMedia('(min-width: 1024px)').matches && !prefersReducedMotion) {
        const heroVisual = document.querySelector('.hero-visual');
        if (heroVisual) {
            let rafId = null;

            heroVisual.addEventListener('mousemove', (e) => {
                if (rafId) return;
                rafId = requestAnimationFrame(() => {
                    const rect = heroVisual.getBoundingClientRect();
                    const x = (e.clientX - rect.left) / rect.width - 0.5;
                    const y = (e.clientY - rect.top) / rect.height - 0.5;

                    const rotateY = -15 + x * 20;
                    const rotateX = 5 - y * 20;

                    card.style.animation = 'none';
                    card.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
                    rafId = null;
                });
            }, { passive: true });

            heroVisual.addEventListener('mouseleave', () => {
                card.style.animation = '';
                card.style.transform = '';
            });
        }
    }

    // ==========================================
    // ACTIVE NAV LINK BASED ON SCROLL POSITION
    // ==========================================
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    const sections = Array.from(navLinks)
        .map(link => {
            const id = link.getAttribute('href');
            return { link, section: document.querySelector(id) };
        })
        .filter(item => item.section);

    if (sections.length) {
        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY + 150;

            sections.forEach(({ link, section }) => {
                const top = section.offsetTop;
                const bottom = top + section.offsetHeight;

                if (scrollPos >= top && scrollPos < bottom) {
                    link.style.color = 'var(--text)';
                } else {
                    link.style.color = '';
                }
            });
        }, { passive: true });
    }

    // ==========================================
    // CONSOLE SIGNATURE
    // ==========================================
    console.log(
        '%cKeenwiix Bank',
        'font-family: "Alex Brush", cursive; font-size: 28px; color: #F5F5F5; padding: 8px;'
    );
    console.log(
        '%cBanking reimagined for the digital age.',
        'font-family: Inter, sans-serif; font-size: 12px; color: #A0A0A0;'
    );

})();