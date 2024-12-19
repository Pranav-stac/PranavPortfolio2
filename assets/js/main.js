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

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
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

/*===== SCROLL REVEAL ANIMATION =====*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200,
//     reset: true
});

sr.reveal('.home__data, .about__img, .skills__subtitle, .skills__text',{}); 
sr.reveal('.home__img, .about__subtitle, .about__text, .skills__img',{delay: 400}); 
sr.reveal('.home__social-icon',{ interval: 200}); 
sr.reveal('.skills__data, .work__img',{interval: 200}); 

document.addEventListener('DOMContentLoaded', function() {
    const workScroll = document.querySelector('.work__scroll');
    const lazyImages = document.querySelectorAll('.work__img img[loading="lazy"]');

    // Create intersection observer
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('src');
                observer.unobserve(img);
            }
        });
    }, {
        root: workScroll,
        rootMargin: '50px',
    });

    // Observe each lazy image
    lazyImages.forEach(img => imageObserver.observe(img));
});

document.addEventListener('DOMContentLoaded', function() {
  if (window.innerWidth <= 768) { // Only for mobile
    const expScroll = document.querySelector('.experience__scroll');
    const workScroll = document.querySelector('.work__scroll-content');

    // Function to handle manual scroll
    function handleManualScroll(element) {
      let lastScrollPos = element.scrollLeft;
      let scrollTimeout;

      element.addEventListener('scroll', function() {
        if (this.scrollLeft !== lastScrollPos) {
          // User is manually scrolling
          this.style.animationPlayState = 'paused';
          clearTimeout(scrollTimeout);
          
          // Resume animation after 2 seconds of no manual scrolling
          scrollTimeout = setTimeout(() => {
            this.style.animationPlayState = 'running';
          }, 2000);
        }
        lastScrollPos = this.scrollLeft;
      });
    }

    // Clone and setup experience section
    if (expScroll) {
      const expItems = expScroll.innerHTML;
      expScroll.innerHTML = expItems + expItems;
      handleManualScroll(expScroll);
      
      expScroll.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        const currentScroll = this.closest('.experience__scroll');
        if (currentScroll) {
          currentScroll.style.animationPlayState = 
            currentScroll.style.animationPlayState === 'paused' ? 'running' : 'paused';
        }
      }, true);
    }

    // Clone and setup work section
    if (workScroll) {
      const workItems = workScroll.innerHTML;
      workScroll.innerHTML = workItems + workItems;
      handleManualScroll(workScroll);
      
      workScroll.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        const currentScroll = this.closest('.work__scroll-content');
        if (currentScroll) {
          currentScroll.style.animationPlayState = 
            currentScroll.style.animationPlayState === 'paused' ? 'running' : 'paused';
        }
      }, true);
    }

    // Adjust animation speed for experience section
    if (expScroll) {
      expScroll.style.animationDuration = '15s';
    }
  }
});

// Update on resize
window.addEventListener('resize', function() {
  const expScroll = document.querySelector('.experience__scroll');
  const workScroll = document.querySelector('.work__scroll-content');
  
  if (window.innerWidth <= 768) {
    // Check if items are already cloned
    if (expScroll && !expScroll.classList.contains('cloned')) {
      const expItems = expScroll.innerHTML;
      expScroll.innerHTML = expItems + expItems;
      expScroll.classList.add('cloned');
    }
    if (workScroll && !workScroll.classList.contains('cloned')) {
      const workItems = workScroll.innerHTML;
      workScroll.innerHTML = workItems + workItems;
      workScroll.classList.add('cloned');
    }
  } else {
    // Remove cloned items on desktop
    if (expScroll && expScroll.classList.contains('cloned')) {
      expScroll.innerHTML = expScroll.innerHTML.slice(0, expScroll.innerHTML.length / 2);
      expScroll.classList.remove('cloned');
    }
    if (workScroll && workScroll.classList.contains('cloned')) {
      workScroll.innerHTML = workScroll.innerHTML.slice(0, workScroll.innerHTML.length / 2);
      workScroll.classList.remove('cloned');
    }
  }
});
