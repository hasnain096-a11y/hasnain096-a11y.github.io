// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            
            // Animate hamburger menu
            const spans = mobileMenuToggle.querySelectorAll('span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Close mobile menu when clicking on nav links
        const navLinksElements = document.querySelectorAll('.nav-link');
        navLinksElements.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                const spans = mobileMenuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // Smooth scrolling for navigation links
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // View My Work button functionality
    const viewWorkBtn = document.getElementById('viewWorkBtn');
    if (viewWorkBtn) {
        viewWorkBtn.addEventListener('click', function() {
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                const navHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = aboutSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }

    // Back to top button functionality (footer)
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Floating back to top button functionality
    const floatingBackToTopBtn = document.getElementById('floatingBackToTop');
    if (floatingBackToTopBtn) {
        floatingBackToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Navbar background change and floating button visibility on scroll
    const navbar = document.getElementById('navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Navbar background change
        if (navbar) {
            if (scrollTop > 100) {
                navbar.style.background = 'rgba(0, 51, 102, 0.95)';
                navbar.style.backdropFilter = 'blur(10px)';
            } else {
                navbar.style.background = '#003366';
                navbar.style.backdropFilter = 'none';
            }
        }
        
        // Floating back to top button visibility
        if (floatingBackToTopBtn) {
            if (scrollTop > 300) {
                floatingBackToTopBtn.classList.add('visible');
            } else {
                floatingBackToTopBtn.classList.remove('visible');
            }
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // For mobile or negative scrolling
    });

    // Scroll animations for sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add fade-in class to sections and observe them
    const sectionsToAnimate = document.querySelectorAll('.section, .timeline-item, .education-card, .skills-category');
    sectionsToAnimate.forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });

    // Active navigation highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinksForHighlight = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function() {
        let current = '';
        const navHeight = navbar ? navbar.offsetHeight : 0;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinksForHighlight.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Contact form validation and submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form elements
            const nameField = document.getElementById('name');
            const emailField = document.getElementById('email');
            const subjectField = document.getElementById('subject');
            const messageField = document.getElementById('message');
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            
            // Validation
            let isValid = true;
            const errors = [];

            // Clear previous error states
            [nameField, emailField, subjectField, messageField].forEach(field => {
                field.style.borderColor = '';
            });

            // Name validation
            if (!nameField.value.trim()) {
                isValid = false;
                errors.push('Name is required');
                nameField.style.borderColor = '#ff4444';
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailField.value.trim()) {
                isValid = false;
                errors.push('Email is required');
                emailField.style.borderColor = '#ff4444';
            } else if (!emailRegex.test(emailField.value.trim())) {
                isValid = false;
                errors.push('Please enter a valid email address');
                emailField.style.borderColor = '#ff4444';
            }

            // Subject validation
            if (!subjectField.value.trim()) {
                isValid = false;
                errors.push('Subject is required');
                subjectField.style.borderColor = '#ff4444';
            }

            // Message validation
            if (!messageField.value.trim()) {
                isValid = false;
                errors.push('Message is required');
                messageField.style.borderColor = '#ff4444';
            } else if (messageField.value.trim().length < 10) {
                isValid = false;
                errors.push('Message must be at least 10 characters long');
                messageField.style.borderColor = '#ff4444';
            }

            if (!isValid) {
                // Show error message
                showNotification(errors.join('\n'), 'error');
                return;
            }

            // Show loading state
            const originalText = submitBtn.textContent;
            submitBtn.classList.add('btn--loading');
            submitBtn.disabled = true;

            // Simulate form submission (since this is a static site)
            setTimeout(() => {
                // Create mailto link with form data
                const subject = encodeURIComponent(subjectField.value.trim());
                const body = encodeURIComponent(
                    `Name: ${nameField.value.trim()}\n` +
                    `Email: ${emailField.value.trim()}\n\n` +
                    `Message:\n${messageField.value.trim()}`
                );
                const mailtoLink = `mailto:mohammedhasnain096@gmail.com?subject=${subject}&body=${body}`;
                
                // Open default email client
                window.location.href = mailtoLink;
                
                // Reset form
                contactForm.reset();
                
                // Show success message
                showNotification('Thank you for your message! Your default email client should open with the message ready to send.', 'success');
                
                // Reset button state
                submitBtn.classList.remove('btn--loading');
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }, 1000);
        });
    }

    // Notification system
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
            color: white;
            padding: 16px 24px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            max-width: 400px;
            word-wrap: break-word;
            white-space: pre-line;
            font-size: 14px;
            line-height: 1.5;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
        `;

        notification.textContent = message;
        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 5000);

        // Click to dismiss
        notification.addEventListener('click', () => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        });
    }

    // Keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // ESC key to close mobile menu
        if (e.key === 'Escape' && navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            if (mobileMenuToggle) {
                const spans = mobileMenuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        }
    });

    // Performance optimization: Throttle scroll events
    let scrollTimer = null;
    let isScrolling = false;

    function throttleScroll(func, delay) {
        if (scrollTimer) {
            clearTimeout(scrollTimer);
        }
        
        if (!isScrolling) {
            func();
            isScrolling = true;
        }
        
        scrollTimer = setTimeout(() => {
            func();
            isScrolling = false;
        }, delay);
    }

    // Preload critical sections for smooth scrolling
    const criticalSections = ['#about', '#experience', '#skills', '#education', '#contact'];
    criticalSections.forEach(selector => {
        const section = document.querySelector(selector);
        if (section) {
            // Force layout calculation to ensure smooth scrolling
            section.offsetHeight;
        }
    });

    // Initialize any animations that should run immediately
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.classList.add('visible');
    }

    // Add click outside to close mobile menu
    document.addEventListener('click', function(e) {
        if (navLinks && navLinks.classList.contains('active')) {
            if (!navLinks.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                navLinks.classList.remove('active');
                if (mobileMenuToggle) {
                    const spans = mobileMenuToggle.querySelectorAll('span');
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            }
        }
    });

    console.log('Portfolio website initialized successfully!');
});