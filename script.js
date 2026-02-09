// Typed.js Effect
const typed = new Typed('.typing-text', {
    strings: ['Flutter Apps.', 'AI / ML Models.', 'DevOps Pipelines.', 'Web Solutions.'],
    typeSpeed: 80,
    backSpeed: 40,
    loop: true,
    cursorChar: '_'
});

// Mobile Menu
const hamburger = document.querySelector('.hamburger');
const navList = document.querySelector('.nav-list');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navList.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navList.classList.remove('active');
    });
});

// Scroll Active Link & Header State
const header = document.querySelector('.header');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    // Header Glass effect intensity
    if (window.scrollY > 50) {
        header.style.padding = '10px 0';
        header.style.background = 'rgba(3, 4, 7, 0.95)';
    } else {
        header.style.padding = '20px 0';
        header.style.background = 'transparent';
    }

    // Active Link Logic
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });

    // Scroll Reveal
    reveal();
});

// Kinetic Scroll Reveal
function reveal() {
    var reveals = document.querySelectorAll('.project-card, .about-content, .info-item, .section-title');

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var revealTop = reveals[i].getBoundingClientRect().top;
        var revealPoint = 100;

        if (revealTop < windowHeight - revealPoint) {
            reveals[i].style.opacity = '1';
            reveals[i].style.transform = 'translateY(0)';
        }
    }
}

// Initial Set for reveals
const reveals = document.querySelectorAll('.project-card, .about-content, .info-item, .section-title');
reveals.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s cubic-bezier(0.165, 0.84, 0.44, 1)';
});


// Mouse Parallax Effect for Hero
document.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth - e.pageX * 2) / 100;
    const y = (window.innerHeight - e.pageY * 2) / 100;

    const heroImg = document.querySelector('.img-wrapper');
    if (heroImg) {
        heroImg.style.transform = `translateX(${x}px) translateY(${y}px) rotateY(${x}deg) rotateX(${y}deg)`;
    }

    // Move background orb slightly
    const orb = document.querySelector('.hero::before');
    // Note: Pseudo-elements can't be modified directly via JS easily without CSS vars, 
    // so we'll skip the orb or use a custom property approach if needed.
});
