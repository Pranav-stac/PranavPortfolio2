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

function scrollActive(){
    const scrollY = window.pageYOffset

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 58,
              sectionId = current.getAttribute('id'),
              sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')
        
        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            sectionsClass?.classList.add('active-link')
        }else{
            sectionsClass?.classList.remove('active-link')
        }                                                    
    })
}
window.addEventListener('scroll', scrollActive)

/*==================== SMOOTH SCROLL ====================*/
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // Adjust for header height
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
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
                    value: 80,
                    density: { enable: true, value_area: 800 }
                },
                color: {
                    value: ["#00ffff", "#2196F3", "#00e5ff"]
                },
                shape: {
                    type: "circle",
                    stroke: { width: 0, color: "#000000" },
                },
                opacity: {
                    value: 0.5,
                    random: true,
                    animation: {
                        enable: true,
                        speed: 1,
                        minimumValue: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    animation: {
                        enable: true,
                        speed: 2,
                        minimumValue: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#00ffff",
                    opacity: 0.4,
                    width: 1,
                    shadow: { enable: true, color: "#00ffff", blur: 5 }
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: "none",
                    random: true,
                    straight: false,
                    outMode: "bounce",
                    attract: { enable: true, rotateX: 600, rotateY: 1200 }
                }
            },
            interactivity: {
                detectsOn: "window",
                events: {
                    onhover: {
                        enable: true,
                        mode: ["grab", "bubble"]
                    },
                    onclick: {
                        enable: true,
                        mode: "push"
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 200,
                        lineLinked: { opacity: 0.8 }
                    },
                    bubble: {
                        distance: 200,
                        size: 6,
                        duration: 0.3,
                        opacity: 0.8,
                        speed: 3
                    },
                    push: { particles_nb: 4 }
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

    // Initialize intersection observer for sections
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    // Observe all sections
    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });

    // Add hover effect to work items
    document.querySelectorAll('.work__item').forEach(item => {
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            item.style.setProperty('--mouse-x', `${x}px`);
            item.style.setProperty('--mouse-y', `${y}px`);
        });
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

// Add smooth parallax effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax');
    
    parallaxElements.forEach(element => {
        const speed = element.dataset.speed || 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

