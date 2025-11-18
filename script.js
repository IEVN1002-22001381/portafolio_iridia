
document.getElementById('year').textContent = new Date().getFullYear();

// Simple reveal on scroll
const revealElements = document.querySelectorAll('[data-reveal]');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
    if(entry.isIntersecting) entry.target.classList.add('active');
    });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));

