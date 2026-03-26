/*===== MENU SHOW =====*/ 
const showMenu = (toggleId, navId) =>{
    const toggle = document.getElementById(toggleId),
    nav = document.getElementById(navId)

    if(toggle && nav){
        toggle.addEventListener('click', ()=>{
            nav.classList.toggle('show')
        })
    }
}
showMenu('nav-toggle','nav-menu')

// Prevent scroll restoration
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')
    navMenu.classList.remove('show')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]')

function getHeaderOffset() {
    const nav = document.querySelector('.nav');
    return nav ? nav.offsetHeight : 48;
}

function scrollActive(){
    const scrollY = window.pageYOffset;
    const headerOffset = getHeaderOffset();
    let currentId = '';

    for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const sectionTop = section.getBoundingClientRect().top + window.pageYOffset;
        if (scrollY + headerOffset >= sectionTop) {
            currentId = section.getAttribute('id');
            break;
        }
    }

    document.querySelectorAll('.nav__menu .nav__link').forEach(link => {
        link.classList.remove('active-link');
    });
    if (currentId) {
        document.querySelector('.nav__menu a[href="#' + currentId + '"]')?.classList.add('active-link');
    }
}
window.addEventListener('scroll', scrollActive);
window.addEventListener('load', scrollActive);
scrollActive();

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

/*==================== INITIALIZE ON LOAD ====================*/
document.addEventListener('DOMContentLoaded', function() {
    // Initialize particles first
    initializeParticles();

    // Handle navigation items if they exist
    const navItems = document.querySelectorAll('.experience__item, .work__item');
    if (navItems.length > 0) {
        navItems.forEach(item => {
            if (item) {
                item.style.cursor = 'pointer';
                item.addEventListener('click', function(e) {
                    e.preventDefault();
                    const href = this.getAttribute('onclick')?.toString().match(/window\.location\.href='([^']+)'/)?.[1];
                    if (href) {
                        const scrollPos = window.pageYOffset || document.documentElement.scrollTop;
                        sessionStorage.setItem('lastScrollPos', scrollPos.toString());
                        window.location.href = href;
                    }
                });
            }
        });
    }

    // Restore scroll position if needed
    if (document.referrer.includes(window.location.origin)) {
        const lastScrollPos = sessionStorage.getItem('lastScrollPos');
        if (lastScrollPos) {
            window.scrollTo({
                top: parseInt(lastScrollPos),
                behavior: 'instant'
            });
            sessionStorage.removeItem('lastScrollPos');
        }
    }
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

/*===== SCROLL NAVBAR EFFECT =====*/
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.nav');
    const navMenu = document.querySelector('.nav__menu');
    
    // Only add background when scrolled and menu is not open
    if (window.scrollY > 50 && !navMenu.classList.contains('show')) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Update toggle function to handle nav background
function toggleNavbar() {
    const nav = document.querySelector('.nav');
    const navMenu = document.querySelector('.nav__menu');
    navMenu.classList.toggle('show');
    
    // Remove background when menu is opened
    if (navMenu.classList.contains('show')) {
        nav.classList.remove('scrolled');
    } else if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    }
}

/* SCROLL SKILLS */
sr.reveal('.skills__subtitle',{});
sr.reveal('.skills__text',{});
sr.reveal('.skills__data',{interval: 200}); 
sr.reveal('.skills__img',{delay: 600});

/* SCROLL LIVE PROJECTS */
sr.reveal('.live-projects .section-title', {});
sr.reveal('.live-projects .section-description', {delay: 200});
sr.reveal('.live-project__card', {interval: 150});

/* SCROLL WORK */

