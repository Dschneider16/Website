document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Smooth scroll to the target section
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                // Hide all sections first for tab-like behavior
                document.querySelectorAll('.section').forEach(function(section) {
                    section.style.display = 'none';
                });
                // Show the target section
                targetSection.style.display = 'block';
                // Smooth scroll into view
                setTimeout(function() {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }, 100);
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
                document.querySelectorAll('.section').forEach(function(section) {
                    section.style.display = 'none';
                });
                // Show the target section
                targetSection.style.display = 'block';
                // Smooth scroll into view
                setTimeout(function() {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }, 100);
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
