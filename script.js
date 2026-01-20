// ============================================
// RETRO TERMINAL PORTFOLIO - INTERACTIVE JS
// ============================================

document.addEventListener('DOMContentLoaded', () => {

    // ============================================
    // TERMINAL TYPING EFFECT
    // ============================================

    const typeWriter = (element, text, speed = 50) => {
        let i = 0;
        element.textContent = '';
        element.style.opacity = '1';

        const type = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed + Math.random() * 30); // Variable typing speed
            }
        };

        type();
    };

    // Type hero main text on load
    const heroMain = document.querySelector('.hero-main');
    if (heroMain) {
        const originalText = heroMain.textContent;
        setTimeout(() => typeWriter(heroMain, originalText, 40), 800);
    }

    // ============================================
    // SMOOTH SCROLLING
    // ============================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || !href) return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const navHeight = 80;
                const targetPosition = target.offsetTop - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // CRT FLICKER EFFECT ON SCROLL
    // ============================================

    let flickerTimeout;
    window.addEventListener('scroll', () => {
        document.body.style.animation = 'none';
        clearTimeout(flickerTimeout);

        flickerTimeout = setTimeout(() => {
            document.body.style.animation = 'crtFlicker 0.15s';
        }, 50);
    });

    // Add CRT flicker animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes crtFlicker {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.95; }
        }
    `;
    document.head.appendChild(style);

    // ============================================
    // TERMINAL CURSOR BLINK
    // ============================================

    const addCursor = (element) => {
        const cursor = document.createElement('span');
        cursor.textContent = '█';
        cursor.style.cssText = `
            display: inline-block;
            margin-left: 4px;
            animation: cursorBlink 1s infinite;
            color: var(--color-amber);
        `;
        element.appendChild(cursor);
    };

    const cursorStyle = document.createElement('style');
    cursorStyle.textContent = `
        @keyframes cursorBlink {
            0%, 49% { opacity: 1; }
            50%, 100% { opacity: 0; }
        }
    `;
    document.head.appendChild(cursorStyle);

    // ============================================
    // RETRO BOX SHADOW EFFECT
    // ============================================

    const projectCards = document.querySelectorAll('.project-card, .skill-category, .why-item');

    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.2s ease';
        });
    });

    // ============================================
    // STAT COUNTER WITH TERMINAL STYLE
    // ============================================

    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.counted) {
                entry.target.dataset.counted = 'true';
                const text = entry.target.textContent;

                // Animate percentage stats
                if (text.includes('%')) {
                    const num = parseInt(text);
                    entry.target.textContent = '0%';

                    let current = 0;
                    const interval = setInterval(() => {
                        current += Math.ceil(num / 30);
                        if (current >= num) {
                            entry.target.textContent = text;
                            clearInterval(interval);
                        } else {
                            entry.target.textContent = current + '%';
                        }
                    }, 40);
                }

                statObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-number, .impact-number').forEach(stat => {
        statObserver.observe(stat);
    });

    // ============================================
    // SCANLINE INTENSITY ON HOVER
    // ============================================

    document.body.addEventListener('mousemove', (e) => {
        const intensity = (e.clientY / window.innerHeight);
        document.body.style.setProperty('--scanline-intensity', intensity * 0.5);
    });

    // ============================================
    // TERMINAL BUTTON CLICK EFFECT
    // ============================================

    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Flash effect
            this.style.background = 'var(--color-amber-bright)';
            this.style.color = 'var(--color-bg)';

            setTimeout(() => {
                this.style.background = '';
                this.style.color = '';
            }, 100);

            // Sound effect simulation (visual)
            const flash = document.createElement('div');
            flash.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: var(--color-amber);
                opacity: 0.1;
                pointer-events: none;
                z-index: 10000;
            `;
            document.body.appendChild(flash);
            setTimeout(() => flash.remove(), 50);
        });
    });

    // ============================================
    // TIMELINE PROGRESSIVE REVEAL
    // ============================================

    const timelineItems = document.querySelectorAll('.timeline-item');

    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';

                    // Typing effect for timeline content
                    const heading = entry.target.querySelector('h4');
                    if (heading && !heading.dataset.typed) {
                        heading.dataset.typed = 'true';
                        const text = heading.textContent;
                        heading.textContent = '';
                        let i = 0;
                        const typeInterval = setInterval(() => {
                            if (i < text.length) {
                                heading.textContent += text.charAt(i);
                                i++;
                            } else {
                                clearInterval(typeInterval);
                            }
                        }, 30);
                    }
                }, index * 150);
            }
        });
    }, { threshold: 0.3 });

    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'all 0.4s ease';
        timelineObserver.observe(item);
    });

    // ============================================
    // PROJECT CARD GLITCH EFFECT
    // ============================================

    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Quick glitch effect
            this.style.transform = 'translate(-4px, -4px)';

            setTimeout(() => {
                this.style.transform = 'translate(-2px, -3px)';
            }, 50);

            setTimeout(() => {
                this.style.transform = 'translate(-4px, -4px)';
            }, 100);
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    // ============================================
    // TECH TAG SELECTION EFFECT
    // ============================================

    const techTags = document.querySelectorAll('.tech-tag');

    techTags.forEach(tag => {
        tag.addEventListener('click', function() {
            this.classList.toggle('selected');

            if (this.classList.contains('selected')) {
                this.style.background = 'var(--color-amber)';
                this.style.color = 'var(--color-bg)';
                this.style.borderColor = 'var(--color-amber)';
            } else {
                this.style.background = '';
                this.style.color = '';
                this.style.borderColor = '';
            }
        });

        tag.addEventListener('mouseenter', function() {
            if (!this.classList.contains('selected')) {
                this.style.transform = 'scale(1.05)';
            }
        });

        tag.addEventListener('mouseleave', function() {
            if (!this.classList.contains('selected')) {
                this.style.transform = 'scale(1)';
            }
        });
    });

    // ============================================
    // BOOT SEQUENCE ANIMATION
    // ============================================

    const bootSequence = () => {
        const elements = [
            '.hero-badge',
            '.hero-greeting',
            '.hero-main',
            '.hero-subtitle',
            '.hero-stats',
            '.hero-cta'
        ];

        elements.forEach((selector, index) => {
            const el = document.querySelector(selector);
            if (el) {
                el.style.opacity = '0';
                el.style.transform = 'translateY(10px)';

                setTimeout(() => {
                    el.style.transition = 'all 0.3s ease';
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }, 300 + (index * 150));
            }
        });
    };

    bootSequence();

    // ============================================
    // SECTION LABEL TYPING
    // ============================================

    const sectionLabels = document.querySelectorAll('.section-label');

    const labelObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.typed) {
                entry.target.dataset.typed = 'true';
                const text = entry.target.textContent;
                entry.target.textContent = '';

                let i = 0;
                const typeInterval = setInterval(() => {
                    if (i < text.length) {
                        entry.target.textContent += text.charAt(i);
                        i++;
                    } else {
                        clearInterval(typeInterval);
                    }
                }, 50);
            }
        });
    }, { threshold: 0.5 });

    sectionLabels.forEach(label => labelObserver.observe(label));

    // ============================================
    // CONTACT METHOD HOVER
    // ============================================

    const contactMethods = document.querySelectorAll('.contact-method');

    contactMethods.forEach(method => {
        method.addEventListener('mouseenter', function() {
            const svg = this.querySelector('svg');
            if (svg) {
                svg.style.transform = 'scale(1.1)';
                svg.style.transition = 'transform 0.2s ease';
            }

            // Add glow effect
            this.style.boxShadow = '6px 0 0 var(--color-amber-dark), 0 0 20px var(--color-glow)';
        });

        method.addEventListener('mouseleave', function() {
            const svg = this.querySelector('svg');
            if (svg) {
                svg.style.transform = 'scale(1)';
            }
            this.style.boxShadow = '';
        });
    });

    // ============================================
    // RECOGNITION STAR ANIMATION
    // ============================================

    const recognitionItems = document.querySelectorAll('.recognition-item');

    recognitionItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const star = this.querySelector('::before');
            // Trigger star glow animation
            this.style.boxShadow = '0 0 20px var(--color-glow)';
        });

        item.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });

    // ============================================
    // KEYBOARD NAVIGATION
    // ============================================

    const focusableElements = document.querySelectorAll(
        'a, button, .project-card, .skill-category, .contact-method'
    );

    focusableElements.forEach((element, index) => {
        element.setAttribute('tabindex', '0');

        element.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                element.click();
            }

            // Arrow key navigation
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                const next = focusableElements[index + 1];
                if (next) next.focus();
            }

            if (e.key === 'ArrowUp') {
                e.preventDefault();
                const prev = focusableElements[index - 1];
                if (prev) prev.focus();
            }
        });

        element.addEventListener('focus', function() {
            this.style.outline = '2px solid var(--color-amber)';
            this.style.outlineOffset = '4px';
        });

        element.addEventListener('blur', function() {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });

    // ============================================
    // MOBILE OPTIMIZATIONS
    // ============================================

    if ('ontouchstart' in window) {
        // Touch feedback
        projectCards.forEach(card => {
            card.addEventListener('touchstart', function() {
                this.style.opacity = '0.9';
            });

            card.addEventListener('touchend', function() {
                this.style.opacity = '1';
            });
        });

        // Disable hover effects on mobile
        const hoverElements = document.querySelectorAll('[data-hover]');
        hoverElements.forEach(el => {
            el.removeAttribute('data-hover');
        });
    }

    // ============================================
    // PERFORMANCE MONITORING
    // ============================================

    window.addEventListener('load', () => {
        const loadTime = performance.now();
        console.log(
            `%c> SYSTEM BOOT COMPLETE IN ${Math.round(loadTime)}MS`,
            'font-family: monospace; color: #ffb000; font-weight: bold;'
        );
        console.log(
            '%c> PORTFOLIO v2.0 INITIALIZED',
            'font-family: monospace; color: #00ff41;'
        );
        console.log(
            '%c> CONTACT: tanveersingh182764@gmail.com',
            'font-family: monospace; color: #b8b8a0;'
        );
    });

    // ============================================
    // EASTER EGG - KONAMI CODE
    // ============================================

    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                // Activate matrix effect
                document.body.style.animation = 'matrixGlitch 2s';
                console.log('%c> CHEAT CODE ACTIVATED!', 'font-family: monospace; color: #00ff41; font-size: 20px;');
                konamiIndex = 0;

                setTimeout(() => {
                    document.body.style.animation = '';
                }, 2000);
            }
        } else {
            konamiIndex = 0;
        }
    });

    const matrixStyle = document.createElement('style');
    matrixStyle.textContent = `
        @keyframes matrixGlitch {
            0%, 100% { filter: none; }
            10% { filter: hue-rotate(90deg) brightness(1.2); }
            20% { filter: hue-rotate(180deg); }
            30% { filter: hue-rotate(270deg) brightness(0.8); }
            40% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(matrixStyle);

    // ============================================
    // VIEWPORT FIX FOR MOBILE
    // ============================================

    const setVH = () => {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    };

    setVH();
    window.addEventListener('resize', () => {
        clearTimeout(window.resizeTimeout);
        window.resizeTimeout = setTimeout(setVH, 100);
    });

    // ============================================
    // ACCESSIBILITY ANNOUNCEMENTS
    // ============================================

    const createAnnouncer = () => {
        const announcer = document.createElement('div');
        announcer.setAttribute('role', 'status');
        announcer.setAttribute('aria-live', 'polite');
        announcer.setAttribute('aria-atomic', 'true');
        announcer.className = 'sr-only';
        document.body.appendChild(announcer);
        return announcer;
    };

    const announcer = createAnnouncer();

    // Announce section changes
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                if (sectionId) {
                    announcer.textContent = `Viewing ${sectionId} section`;
                }
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('section[id]').forEach(section => {
        sectionObserver.observe(section);
    });
});

// ============================================
// REDUCED MOTION SUPPORT
// ============================================

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('*').forEach(el => {
        el.style.animation = 'none !important';
        el.style.transition = 'none !important';
    });
}

// ============================================
// CONSOLE BOOT MESSAGE
// ============================================

console.log('%c', 'font-size: 1px; padding: 50px 100px; background: url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGV4dCB4PSIxMCIgeT0iNTAiIGZvbnQtZmFtaWx5PSJtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IiNmZmIwMDAiPj5fPC90ZXh0Pjwvc3ZnPg==);');
console.log('%c> INITIALIZING SYSTEM...', 'font-family: monospace; color: #ffb000; font-size: 14px;');
console.log('%c> LOADING PORTFOLIO DATA...', 'font-family: monospace; color: #00ff41; font-size: 12px;');
console.log('%c> READY.', 'font-family: monospace; color: #00ff41; font-size: 12px; font-weight: bold;');
