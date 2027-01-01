document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Smooth scroll to the target section
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
                
                // Update current URL hash for bookmarking
                history.pushState(null, null, '#' + targetId);
            }
        });
    });
    
    // Handle browser back/forward buttons for anchor scrolling
    window.onhashchange = function() {
        if (window.location.hash) {
            const targetId = window.location.hash.substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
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
