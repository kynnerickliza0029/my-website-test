// ==========================================
// MFO - Multi Faith Organization
// Bootstrap 5 JavaScript Enhancements
// ==========================================

/**
 * Initialize Bootstrap form validation
 * W3Schools Bootstrap Form Validation Pattern
 */
function initializeFormValidation() {
    // Fetch all forms that need validation
    const forms = document.querySelectorAll('.needs-validation');
    
    // Loop and prevent submission if invalid
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });
}

/**
 * Add smooth scroll behavior for navigation links
 */
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Add active class to navbar links based on current page
 */
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const currentLocation = location.pathname.split('/').pop() || 'index.html';
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentLocation || 
            (currentLocation === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/**
 * Handle form submission with feedback
 */
function initializeFormSubmission() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            // Allow default form validation first
            if (!form.checkValidity()) {
                e.preventDefault();
                return;
            }
            
            // For demo purposes, show success message
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            
            // Show success alert (in real scenario, send to server)
            const successAlert = document.createElement('div');
            successAlert.className = 'alert alert-success alert-dismissible fade show';
            successAlert.role = 'alert';
            successAlert.innerHTML = `
                <strong>Success!</strong> Thank you for your message. We'll get back to you soon.
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            `;
            
            // Insert alert at the top of the form
            form.insertAdjacentElement('beforebegin', successAlert);
            
            // Reset form
            form.reset();
            form.classList.remove('was-validated');
            
            // Remove alert after 5 seconds
            setTimeout(() => {
                successAlert.remove();
            }, 5000);
        });
    });
}

/**
 * Add animation on scroll (intersection observer)
 */
function initializeScrollAnimations() {
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observe cards and sections
        document.querySelectorAll('.card, section').forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'all 0.6s ease-out';
            observer.observe(element);
        });
    }
}

/**
 * Navbar collapse on link click (mobile)
 */
function initializeNavbarCollapse() {
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Close navbar after clicking a link
            const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                toggle: false
            });
            bsCollapse.hide();
        });
    });
}

/**
 * Add scroll to top button functionality
 */
function initializeScrollToTop() {
    const scrollButton = document.createElement('button');
    scrollButton.id = 'scrollToTopBtn';
    scrollButton.innerHTML = '↑';
    scrollButton.className = 'btn btn-primary position-fixed rounded-circle';
    scrollButton.style.cssText = `
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        display: none;
        z-index: 999;
        font-size: 24px;
        opacity: 0.8;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(scrollButton);
    
    // Show button when scroll down
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollButton.style.display = 'block';
        } else {
            scrollButton.style.display = 'none';
        }
    });
    
    // Scroll to top on button click
    scrollButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect
    scrollButton.addEventListener('mouseover', () => {
        scrollButton.style.opacity = '1';
    });
    
    scrollButton.addEventListener('mouseout', () => {
        scrollButton.style.opacity = '0.8';
    });
}

/**
 * Initialize all functions on page load
 */
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Bootstrap tooltips and popovers (if needed)
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Initialize all custom functions
    initializeFormValidation();
    initializeSmoothScroll();
    initializeNavigation();
    initializeFormSubmission();
    initializeScrollAnimations();
    initializeNavbarCollapse();
    initializeScrollToTop();
});

/**
 * Log initialization complete
 */
console.log('MFO Website JavaScript initialized successfully!');
    });

    // Add pulse animation to icon on load
    const eventIcons = document.querySelectorAll('.event-icon');
    eventIcons.forEach((icon, index) => {
        icon.style.animation = `bounce 2s ease-in-out infinite`;
        icon.style.animationDelay = `${index * 0.2}s`;
    });
});

// Add active state to navigation links based on scroll position
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Add ripple effect to buttons
document.querySelectorAll('.cta-btn, .submit-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});
