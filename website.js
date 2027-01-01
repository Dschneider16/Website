document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav ul li a');
    const sections = document.querySelectorAll('.section');
    
    // Highlight active navigation link based on visible section
    function updateActiveLink() {
        let activeSectionId = '';
        
        sections.forEach(function(section) {
            const rect = section.getBoundingClientRect();
            if (rect.top >= -150 && rect.bottom <= 250) {
                activeSectionId = section.id;
                return;
            }
        });
        
        navLinks.forEach(function(link) {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === '#' + activeSectionId) {
                link.classList.add('active');
            }
        });
    }
    
    // Smooth scroll to the target section
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                
                // Update URL hash for bookmarking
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
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
    
    // Listen for scroll events and update active link
    window.addEventListener('scroll', function() {
        updateActiveLink();
    }, true);
});
