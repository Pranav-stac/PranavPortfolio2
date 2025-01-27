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

const scrollActive = () =>{
    const scrollDown = window.scrollY
    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 58,
              sectionId = current.getAttribute('id'),
              sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')
        
        if(scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight){
            sectionsClass.classList.add('active-link')
        }else{
            sectionsClass.classList.remove('active-link')
        }                                                    
    })
}
window.addEventListener('scroll', scrollActive)

// Add subtle animations
function addSubtleAnimations() {
    // Hover effect for experience and work items
    document.querySelectorAll('.experience__item, .work__item').forEach(item => {
        item.style.transition = 'transform 0.2s ease, box-shadow 0.2s ease';
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-3px)';
            item.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
        });
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0)';
            item.style.boxShadow = 'none';
        });
    });

    // Subtle animation for skill bars
    document.querySelectorAll('.skills__data').forEach(skill => {
        skill.style.transition = 'opacity 0.3s ease';
        skill.style.opacity = '0';
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(skill);
    });

    // Subtle fade for social icons
    document.querySelectorAll('.home__social-icon').forEach((icon, index) => {
        icon.style.transition = 'transform 0.2s ease, opacity 0.2s ease';
        icon.addEventListener('mouseenter', () => {
            icon.style.transform = 'scale(1.1)';
        });
        icon.addEventListener('mouseleave', () => {
            icon.style.transform = 'scale(1)';
        });
    });
}

// Add mobile layout adjustments
function adjustMobileLayout() {
    // Experience items mobile layout
    document.querySelectorAll('.experience__item').forEach(item => {
        const originalContent = item.innerHTML;
        const logo = item.querySelector('.experience__company-logo');
        const title = item.querySelector('.experience__title');
        const subtitle = item.querySelector('.experience__subtitle');
        const list = item.querySelector('.experience__list');

        if (logo && title && subtitle && list) {
            // Create header section
            const headerSection = document.createElement('div');
            headerSection.style.cssText = `
                display: flex;
                align-items: center;
                gap: 1rem;
                padding-bottom: 0.75rem;
                margin-bottom: 0.75rem;
                border-bottom: 1px solid rgba(0,0,0,0.1);
                width: 100%;
            `;

            // Style logo
            logo.style.cssText = `
                width: 50px;
                height: 50px;
                object-fit: cover;
                border-radius: 8px;
                flex-shrink: 0;
            `;

            // Create title container
            const titleContainer = document.createElement('div');
            titleContainer.style.cssText = `
                display: flex;
                flex-direction: column;
                gap: 0.25rem;
            `;

            // Style title and subtitle
            title.style.margin = '0';
            title.style.fontSize = '1rem';
            subtitle.style.margin = '0';
            subtitle.style.fontSize = '0.9rem';
            subtitle.style.opacity = '0.8';

            // Assemble header section
            titleContainer.appendChild(title);
            titleContainer.appendChild(subtitle);
            headerSection.appendChild(logo);
            headerSection.appendChild(titleContainer);

            // Create content section
            const contentSection = document.createElement('div');
            contentSection.style.cssText = `
                width: 100%;
                padding-left: 0.25rem;
            `;
            contentSection.appendChild(list);

            // Clear and rebuild item
            item.innerHTML = '';
            item.appendChild(headerSection);
            item.appendChild(contentSection);

            // Preserve click handler
            const onclick = item.getAttribute('onclick');
            if (onclick) {
                item.setAttribute('onclick', onclick);
            }
        }
    });
}

// Show all content immediately when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    // Make all sections visible immediately
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '1';
        section.style.visibility = 'visible';
    });

    // Make all items visible
    document.querySelectorAll('.experience__item, .work__item, .achievements__item, .skills__data, .home__data, .about__img, .home__img, .home__social-icon').forEach(item => {
        item.style.opacity = '1';
        item.style.transform = 'none';
        item.style.visibility = 'visible';
    });

    // Add subtle animations after content is visible
    addSubtleAnimations();
    
    // Adjust mobile layout
    adjustMobileLayout();

    // Handle navigation for experience and project items
    document.querySelectorAll('.experience__item, .work__item').forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('onclick')?.toString().match(/window\.location\.href='([^']+)'/)?.[1];
            if (href) {
                // Store current scroll position
                const scrollPos = window.pageYOffset || document.documentElement.scrollTop;
                sessionStorage.setItem('lastScrollPos', scrollPos.toString());
                
                // Navigate to the page
                window.location.href = href;
            }
        });
    });

    // Check if we need to restore scroll position
    if (document.referrer.includes(window.location.origin)) {
        const lastScrollPos = sessionStorage.getItem('lastScrollPos');
        if (lastScrollPos) {
            // Use multiple attempts to restore scroll position
            const scrollAttempts = [0, 100, 500];
            scrollAttempts.forEach(delay => {
                setTimeout(() => {
                    window.scrollTo({
                        top: parseInt(lastScrollPos),
                        behavior: 'instant'
                    });
                }, delay);
            });
            // Clear the stored position
            sessionStorage.removeItem('lastScrollPos');
        }
    }

    // Handle lazy loading for images
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.getAttribute('src');
                    observer.unobserve(img);
                }
            });
        });
        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        lazyImages.forEach(img => img.src = img.getAttribute('src'));
    }
});

