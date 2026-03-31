/**
 * FEA Gundvwini - Main Website Script
 * Handles: Mobile Menu, Smooth Scrolling, and Dynamic Footer
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle Logic
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            // Toggle the 'active' class to show/hide menu
            navLinks.classList.toggle('active');
            
            // Optional: Animate hamburger to X (Add CSS for .open if desired)
            menuToggle.classList.toggle('open');
        });
    }

    // 2. Smooth Scrolling for Navigation Links
    // This ensures that clicking "Ministries" or "About" slides the page nicely
    const allLinks = document.querySelectorAll('a[href^="#"]');

    allLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Close mobile menu automatically after clicking a link
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }

                // Scroll to the element, accounting for the sticky header height (approx 70px)
                const headerOffset = 70;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Dynamic Copyright Year
    // Automatically updates the year in the footer so you don't have to change it manually
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 4. Navbar Scroll Effect
    // Adds a slight shadow or transparency change when the user scrolls down
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.4)';
            nav.style.padding = '0.6rem 5%'; // Shrink nav slightly on scroll
        } else {
            nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
            nav.style.padding = '0.8rem 5%';
        }
    });

});

/**
 * Helper function for Hero buttons (if used inline in HTML)
 */
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        const headerOffset = 70;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}