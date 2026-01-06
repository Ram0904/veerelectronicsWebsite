
document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle logic would go here if I expanded the nav.
    // For now, let's just make sure smooth scrolling works well.

    // Add scroll animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply fade-in to sections and cards
    document.querySelectorAll('.service-card, .hero-content, .tech-content, .tech-visual').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // Make elements visible when they come into view
    // Update the observer callback to actually change styles
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .hero-content, .tech-content, .tech-visual').forEach(el => {
        revealObserver.observe(el);
    });

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    // In a real expanded implementations, this would toggle a class on the nav-list
    // For this minimal version, we might just alert or scroll to contact
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            const nav = document.querySelector('.nav');
            if (nav) {
                nav.classList.toggle('active');
            }
        });

        // Close menu when a link is clicked
        const navLinks = document.querySelectorAll('.nav-list a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                const nav = document.querySelector('.nav');
                if (nav) {
                    nav.classList.remove('active');
                }
            });
        });
    }
});
