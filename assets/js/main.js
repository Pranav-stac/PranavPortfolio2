// Prevent scroll restoration
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

/*==================== PORTFOLIO SCROLL RESTORE (index only) ====================*/
const PORTFOLIO_SCROLL_KEY = 'portfolioScrollY';
const PORTFOLIO_RESTORE_FLAG = 'portfolioShouldRestore';

function isPortfolioIndex() {
    return !!document.getElementById('home');
}

function savePortfolioScrollForReturn() {
    if (!isPortfolioIndex()) return;
    const y = window.scrollY || document.documentElement.scrollTop;
    sessionStorage.setItem(PORTFOLIO_SCROLL_KEY, String(Math.round(y)));
    sessionStorage.setItem(PORTFOLIO_RESTORE_FLAG, '1');
}

function getSavedPortfolioScroll() {
    const raw = sessionStorage.getItem(PORTFOLIO_SCROLL_KEY);
    if (raw == null) return null;
    const y = parseInt(raw, 10);
    return Number.isFinite(y) ? y : null;
}

function clearPortfolioScrollRestore() {
    sessionStorage.removeItem(PORTFOLIO_SCROLL_KEY);
    sessionStorage.removeItem(PORTFOLIO_RESTORE_FLAG);
}

function applyPortfolioScroll(y) {
    window.scrollTo(0, y);
    if (typeof updateHeaderOnScroll === 'function') updateHeaderOnScroll();
    if (typeof scrollActive === 'function') scrollActive();
}

function restorePortfolioScroll() {
    if (!isPortfolioIndex()) return;
    if (sessionStorage.getItem(PORTFOLIO_RESTORE_FLAG) !== '1') return;

    const y = getSavedPortfolioScroll();
    if (y == null) {
        clearPortfolioScrollRestore();
        return;
    }

    if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
    }

    const run = () => applyPortfolioScroll(y);
    run();
    requestAnimationFrame(() => {
        run();
        requestAnimationFrame(run);
    });
}

function finishPortfolioScrollRestore() {
    if (!isPortfolioIndex()) return;
    if (sessionStorage.getItem(PORTFOLIO_RESTORE_FLAG) !== '1') return;
    restorePortfolioScroll();
    clearPortfolioScrollRestore();
}

(function portfolioScrollEarlyInit() {
    if (!document.getElementById('home')) return;
    if (sessionStorage.getItem(PORTFOLIO_RESTORE_FLAG) === '1' && window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
    }
})();

document.addEventListener('click', function (e) {
    if (!isPortfolioIndex()) return;

    const el = e.target.closest('a[href], [onclick]');
    if (!el) return;

    let href = el.getAttribute('href') || '';
    if (!href && el.hasAttribute('onclick')) {
        const m = el.getAttribute('onclick').match(/(?:location\.href|window\.location\.href)\s*=\s*['"]([^'"]+)['"]/);
        if (m) href = m[1];
    }

    if (href && /(?:experience|project)-template\.html/i.test(href)) {
        savePortfolioScrollForReturn();
    }
}, true);

window.addEventListener('pagehide', function () {
    if (!isPortfolioIndex()) return;
    if (sessionStorage.getItem(PORTFOLIO_RESTORE_FLAG) === '1') {
        const y = window.scrollY || document.documentElement.scrollTop;
        sessionStorage.setItem(PORTFOLIO_SCROLL_KEY, String(Math.round(y)));
    }
});

window.addEventListener('pageshow', function () {
    if (!isPortfolioIndex()) return;
    if (sessionStorage.getItem(PORTFOLIO_RESTORE_FLAG) !== '1') return;
    restorePortfolioScroll();
});

if (document.getElementById('home')) {
    document.addEventListener('DOMContentLoaded', function () {
        if (sessionStorage.getItem(PORTFOLIO_RESTORE_FLAG) !== '1') {
            sessionStorage.removeItem(PORTFOLIO_SCROLL_KEY);
            return;
        }
        restorePortfolioScroll();
    });

    window.addEventListener('load', function () {
        finishPortfolioScrollRestore();
    }, { once: true });
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link')

function setNavToggleIcon(isOpen) {
    const navToggle = document.getElementById('nav-toggle');
    if (!navToggle) return;
    const icon = navToggle.querySelector('i');
    if (!icon) return;
    icon.className = isOpen ? 'bx bx-x' : 'bx bx-menu';
}

function closeMobileNav() {
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    if (navMenu) navMenu.classList.remove('show');
    if (navToggle) {
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open menu');
    }
    setNavToggleIcon(false);
    document.body.classList.remove('nav-open');
    updateHeaderOnScroll();
}

function linkAction() {
    closeMobileNav();
}
navLink.forEach(n => n.addEventListener('click', linkAction));

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const navSections = Array.from(document.querySelectorAll('main > section[id]'));

function getHeaderOffset() {
    const header = document.getElementById('header');
    return header ? header.offsetHeight : 56;
}

function setActiveNavLink(sectionId) {
    document.querySelectorAll('.nav__link').forEach(link => {
        const href = link.getAttribute('href');
        link.classList.toggle('active-link', href === '#' + sectionId);
    });
}

function scrollActive() {
    if (!navSections.length) return;

    const headerOffset = getHeaderOffset();
    const scrollPos = window.scrollY + headerOffset + 24;
    let currentId = navSections[0].id;

    navSections.forEach(section => {
        if (section.offsetTop <= scrollPos) {
            currentId = section.id;
        }
    });

    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
    if (nearBottom) {
        currentId = navSections[navSections.length - 1].id;
    }

    setActiveNavLink(currentId);
}

function updateHeaderOnScroll() {
    const header = document.getElementById('header');
    const navMenu = document.getElementById('nav-menu');
    if (!header) return;

    const menuOpen = navMenu && navMenu.classList.contains('show');
    header.classList.toggle('is-scrolled', window.scrollY > 24 && !menuOpen);
}

function onScroll() {
    scrollActive();
    updateHeaderOnScroll();
}

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('load', onScroll);
window.addEventListener('resize', scrollActive);
onScroll();

/*==================== SMOOTH SCROLL ====================*/
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const headerOffset = getHeaderOffset();
        const targetTop = target.getBoundingClientRect().top + window.pageYOffset;
        const scrollToY = Math.max(0, targetTop - headerOffset);
        window.scrollTo({
            top: scrollToY,
            behavior: 'smooth'
        });
        setTimeout(scrollActive, 400);
    });
});

/*==================== PARTICLES INITIALIZATION ====================*/
function initializeParticles() {
    if (typeof particlesJS === 'undefined') {
        console.warn('Particles.js is not loaded');
        return;
    }

    const particlesContainer = document.getElementById('particles-js');
    if (!particlesContainer) {
        console.warn('Particles container not found');
        return;
    }

    // Clear any existing particles
    if (window.pJSDom && window.pJSDom.length > 0) {
        window.pJSDom = [];
    }

    try {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 150,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#00ffff'
                },
                shape: {
                    type: 'circle'
                },
                opacity: {
                    value: 0.3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#00ffff',
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: false,
                    straight: false,
                    out_mode: 'bounce',
                    bounce: true,
                    attract: {
                        enable: true,
                        rotateX: 600,
                        rotateY: 600
                    }
                }
            },
            interactivity: {
                detect_on: 'window',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 200,
                        line_linked: {
                            opacity: 0.4
                        }
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });
        console.log('Particles.js initialized successfully');
    } catch (error) {
        console.error('Error initializing particles.js:', error);
    }
}

/*==================== WHAT I BUILD — scroll-driven horizontal (mobile) ====================*/
function initBuildScrollDrive() {
    const section = document.getElementById('build');
    const stage = section && section.querySelector('.build__scroll-stage');
    const pin = stage && stage.querySelector('.build__scroll-pin');
    const grid = stage && stage.querySelector('.build__grid');
    if (!section || !stage || !pin || !grid) return;

    const mobileMq = window.matchMedia('(max-width: 767px)');
    const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    let rafId = null;
    let maxShift = 0;

    function isActive() {
        return false;
    }

    function measure() {
        if (!isActive()) {
            maxShift = 0;
            stage.style.height = '';
            grid.style.transform = '';
            return;
        }
        const pinWidth = pin.clientWidth;
        const trackWidth = grid.scrollWidth;
        maxShift = Math.max(0, trackWidth - pinWidth);
        const pinHeight = pin.offsetHeight;
        const scrollRunway = Math.max(maxShift * 0.85, 280);
        stage.style.height = (pinHeight + scrollRunway) + 'px';
    }

    function scrollProgress() {
        const stageRect = stage.getBoundingClientRect();
        const pinHeight = pin.offsetHeight;
        const scrollable = Math.max(1, stage.offsetHeight - pinHeight);
        if (stageRect.top > 0) return 0;
        if (stageRect.bottom <= pinHeight + 1) return 1;
        return Math.min(1, Math.max(0, -stageRect.top / scrollable));
    }

    function applyScrollDrive() {
        if (!isActive()) {
            stage.classList.remove('build__scroll-stage--drive');
            section.classList.remove('build--scroll-drive');
            grid.style.transform = '';
            return;
        }

        stage.classList.add('build__scroll-stage--drive');
        section.classList.add('build--scroll-drive');

        if (maxShift <= 0) {
            measure();
        }

        const shift = scrollProgress() * maxShift;
        grid.style.transform = 'translate3d(' + (-shift) + 'px, 0, 0)';
    }

    function scheduleApply() {
        if (rafId) return;
        rafId = requestAnimationFrame(function () {
            rafId = null;
            applyScrollDrive();
        });
    }

    function remeasureAndApply() {
        measure();
        scheduleApply();
    }

    window.addEventListener('scroll', scheduleApply, { passive: true });
    window.addEventListener('resize', remeasureAndApply, { passive: true });
    window.addEventListener('load', remeasureAndApply);
    window.addEventListener('build-visible', remeasureAndApply);

    mobileMq.addEventListener('change', remeasureAndApply);
    reducedMotionMq.addEventListener('change', remeasureAndApply);

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(remeasureAndApply);
    }

    remeasureAndApply();
}

/*==================== INITIALIZE ON LOAD ====================*/
document.addEventListener('DOMContentLoaded', function() {
    // Initialize particles first
    initializeParticles();

    const buildSection = document.getElementById('build');
    if (buildSection) {
        const isMobileBuild = window.matchMedia('(max-width: 767px)').matches;
        if (isMobileBuild || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            buildSection.classList.add('build--visible');
        } else {
            const buildObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        buildSection.classList.add('build--visible');
                        buildObserver.unobserve(buildSection);
                        window.dispatchEvent(new CustomEvent('build-visible'));
                    }
                });
            }, { threshold: 0.08, rootMargin: '0px 0px 0px 0px' });
            buildObserver.observe(buildSection);
        }
    }

    initBuildScrollDrive();

    document.querySelectorAll('.research-card__toggle').forEach(function(btn) {
        btn.addEventListener('click', function() {
            const card = btn.closest('.research-card');
            if (!card) return;
            const expanded = card.classList.toggle('is-expanded');
            btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
            btn.textContent = expanded ? 'Show less' : 'Read more';
        });
    });

    /* Let horizontal swipes scroll project / experience rows without opening the card */
    document.querySelectorAll('.project-card, .exp-more-card, .exp-bento__card').forEach(function(card) {
        let startX = 0;
        let startY = 0;
        let dragged = false;

        card.addEventListener('touchstart', function(e) {
            if (!e.touches.length) return;
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            dragged = false;
        }, { passive: true });

        card.addEventListener('touchmove', function(e) {
            if (!e.touches.length) return;
            const dx = Math.abs(e.touches[0].clientX - startX);
            const dy = Math.abs(e.touches[0].clientY - startY);
            if (dx > 12 && dx > dy) dragged = true;
        }, { passive: true });

        card.addEventListener('click', function(e) {
            if (!dragged) return;
            e.preventDefault();
            e.stopPropagation();
        }, true);
    });
});

/*==================== HANDLE RESIZE ====================*/
let resizeTimeout;
window.addEventListener('resize', function() {
    // Clear the timeout if it exists
    if (resizeTimeout) {
        clearTimeout(resizeTimeout);
    }
    
    // Set a new timeout to reinitialize particles
    resizeTimeout = setTimeout(function() {
        initializeParticles();
    }, 250); // Wait for 250ms after resize ends
});

/*===== MOBILE NAV TOGGLE =====*/
const navToggleBtn = document.getElementById('nav-toggle');
const navMenuEl = document.getElementById('nav-menu');

const navBackdrop = document.getElementById('nav-backdrop');

if (navToggleBtn && navMenuEl) {
    navToggleBtn.addEventListener('click', () => {
        const isOpen = navMenuEl.classList.toggle('show');
        navToggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        navToggleBtn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
        setNavToggleIcon(isOpen);
        document.body.classList.toggle('nav-open', isOpen);
        updateHeaderOnScroll();
    });
}

if (navBackdrop) {
    navBackdrop.addEventListener('click', closeMobileNav);
}

/* SCROLL REVEAL */
if (typeof ScrollReveal !== 'undefined') {
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const sr = ScrollReveal({
        distance: isMobile ? '20px' : '40px',
        duration: isMobile ? 500 : 800,
        easing: 'ease-in-out',
        reset: false,
        mobile: true
    });
    if (!isMobile) {
        sr.reveal('.hero__greeting', { origin: 'bottom', delay: 50 });
        sr.reveal('.hero__name', { origin: 'bottom', delay: 150 });
        sr.reveal('.hero__role', { origin: 'bottom', delay: 200 });
        sr.reveal('.hero__lead', { origin: 'bottom', delay: 300 });
        sr.reveal('.hero__actions', { origin: 'bottom', delay: 400 });
        sr.reveal('.hero__resumes', { origin: 'bottom', delay: 500 });
        sr.reveal('.hero__photo', { origin: 'left', delay: 300, distance: '60px' });
    }
    sr.reveal('main > section:not(#build) .section-title', { origin: 'bottom' });
    sr.reveal('main > section:not(#build) .section-intro', { delay: 150, origin: 'bottom' });
    sr.reveal('.impact-stat', { interval: 100, origin: 'bottom' });
    sr.reveal('.industry-pill', { interval: 50, origin: 'bottom' });
    const expBentoEl = document.querySelector('.exp-bento');
    if (expBentoEl && window.matchMedia('(max-width: 767px)').matches) {
        sr.reveal('.exp-bento__card', {
            interval: 80,
            origin: 'right',
            distance: '24px',
            container: expBentoEl
        });
    } else {
        sr.reveal('.exp-bento__card', { interval: 80, origin: 'bottom' });
    }
    sr.reveal('.stack__block', { interval: 100, origin: 'bottom' });
    sr.reveal('main > section:not(#build) .skills__pillar', { interval: 100, origin: 'bottom' });
    sr.reveal('.skills__data', { interval: 150, origin: 'bottom' });
    sr.reveal('.research-card', { interval: 100, origin: 'bottom' });
    sr.reveal('.achieve-card', { interval: 120, origin: 'bottom' });
    const expMoreGridEl = document.querySelector('.exp-more-grid');
    if (expMoreGridEl) {
        sr.reveal('.exp-more-card', {
            interval: 80,
            origin: 'right',
            distance: '24px',
            container: expMoreGridEl
        });
    } else {
        sr.reveal('.exp-more-card', { interval: 80, origin: 'bottom' });
    }
    const projectsGridEl = document.querySelector('.projects-grid');
    if (projectsGridEl && window.matchMedia('(max-width: 767px)').matches) {
        sr.reveal('.project-card', {
            interval: 80,
            origin: 'right',
            distance: '24px',
            container: projectsGridEl
        });
    } else {
        sr.reveal('.project-card', { interval: 100, origin: 'bottom' });
    }
}

