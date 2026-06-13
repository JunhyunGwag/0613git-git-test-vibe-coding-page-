// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Floating animation for Hero Image based on mouse movement
const heroImage = document.getElementById('floating-image');
const header = document.querySelector('.hero');

header.addEventListener('mousemove', (e) => {
    const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    
    heroImage.style.transform = `translateY(${yAxis}px) translateX(${xAxis}px)`;
});

// Reset transform on mouse leave
header.addEventListener('mouseleave', () => {
    heroImage.style.transform = `translateY(0px) translateX(0px)`;
    heroImage.style.transition = `all 0.5s ease`;
});

// Remove transition on mouse enter for smoother tracking
header.addEventListener('mouseenter', () => {
    heroImage.style.transition = `none`;
});

// Intersection Observer for scroll animations (fade in cards)
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply initial styles and observe elements
document.querySelectorAll('.glass-card').forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1) ${index * 0.1}s`;
    observer.observe(el);
});
