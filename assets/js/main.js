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

// Experience items mobile layout
function adjustMobileLayout() {
    document.querySelectorAll('.experience__item').forEach(item => {
        const logo = item.querySelector('.experience__company-logo');
        const title = item.querySelector('.experience__title');
        const subtitle = item.querySelector('.experience__subtitle');
        const list = item.querySelector('.experience__list');

        if (logo && title && subtitle && list) {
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

            logo.style.cssText = `
                width: 50px;
                height: 50px;
                object-fit: cover;
                border-radius: 8px;
                flex-shrink: 0;
            `;

            const titleContainer = document.createElement('div');
            titleContainer.style.cssText = `
                display: flex;
                flex-direction: column;
                gap: 0.25rem;
            `;

            title.style.margin = '0';
            title.style.fontSize = '1rem';
            subtitle.style.margin = '0';
            subtitle.style.fontSize = '0.9rem';
            subtitle.style.opacity = '0.8';

            titleContainer.appendChild(title);
            titleContainer.appendChild(subtitle);
            headerSection.appendChild(logo);
            headerSection.appendChild(titleContainer);

            const contentSection = document.createElement('div');
            contentSection.style.cssText = `
                width: 100%;
                padding-left: 0.25rem;
            `;
            contentSection.appendChild(list);

            item.innerHTML = '';
            item.appendChild(headerSection);
            item.appendChild(contentSection);

            const onclick = item.getAttribute('onclick');
            if (onclick) {
                item.setAttribute('onclick', onclick);
            }
        }
    });
}

// Remove all animation code and make content immediately visible
document.addEventListener('DOMContentLoaded', function() {
    // Make all content visible immediately
    document.querySelectorAll('section, .experience__item, .work__item, .achievements__item, .skills__data, .home__data, .about__img, .home__img').forEach(el => {
        el.style.opacity = '1';
        el.style.visibility = 'visible';
        el.style.transform = 'none';
    });

    // Adjust mobile layout
    adjustMobileLayout();

    // Handle navigation
    document.querySelectorAll('.experience__item, .work__item').forEach(item => {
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
    });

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

