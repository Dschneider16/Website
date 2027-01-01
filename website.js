document.addEventListener('DOMContentLoaded', function() {
    // Show contact section by default when page loads (CSS does this)
    
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Smooth scroll to the target section
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                // Hide all sections first for tab-like behavior
                const allSections = document.querySelectorAll('.section');
                allSections.forEach(function(section) {
                    section.classList.add('hidden');
                });
                // Show the target section
                targetSection.classList.remove('hidden');
                // Smooth scroll into view
                setTimeout(function() {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }, 50);
            }
        });
    });
    
    // Handle browser back/forward buttons for anchor scrolling
    window.onhashchange = function() {
        if (window.location.hash) {
            const targetId = window.location.hash.substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                // Hide all sections first
                const allSections = document.querySelectorAll('.section');
                allSections.forEach(function(section) {
                    section.classList.add('hidden');
                });
                // Show the target section
                targetSection.classList.remove('hidden');
                // Smooth scroll into view
                setTimeout(function() {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }, 50);
            }
        }
    };
    
    // Handle browser back/forward buttons for URL hash navigation
    window.onpopstate = function() {
        const hash = window.location.hash;
        if (hash) {
            const targetId = hash.substring(1);
            document.querySelectorAll('nav ul li a').forEach(function(link) {
                if (link.getAttribute('href') === '#' + targetId) {
                    link.click();
                }
            });
        }
    };
});

// Add .hidden class dynamically instead of using CSS .section display:none
// Override the #contact default display: block with JavaScript after initial load
window.addEventListener('load', function() {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        // Remove inline style that CSS would set via !important
        let style = window.getComputedStyle(contactSection);
        if (style.display === 'block') {
            contactSection.style.display = 'none';
        }
    }
});
