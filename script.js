/**
 * Hrith Portfolio Webpage Interaction Core
 * Author: Antigravity AI
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // ==========================================================================
    // CUSTOM CURSOR GLOW EFFECT
    // ==========================================================================
    const cursorGlow = document.getElementById('cursorGlow');
    
    // Check if device supports fine pointers (desktops/laptops)
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    
    if (hasFinePointer && cursorGlow) {
        document.addEventListener('mousemove', (e) => {
            // Use requestAnimationFrame for super smooth rendering performance
            window.requestAnimationFrame(() => {
                cursorGlow.style.left = `${e.clientX}px`;
                cursorGlow.style.top = `${e.clientY}px`;
            });
        });

        // Add subtle scales on link hovers
        const interactiveElements = document.querySelectorAll('a, button, .skill-card, .project-card, .timeline-card');
        interactiveElements.forEach(elem => {
            elem.addEventListener('mouseenter', () => {
                cursorGlow.style.width = '550px';
                cursorGlow.style.height = '550px';
            });
            elem.addEventListener('mouseleave', () => {
                cursorGlow.style.width = '400px';
                cursorGlow.style.height = '400px';
            });
        });
    } else if (cursorGlow) {
        // Hide completely on mobile/touch interfaces
        cursorGlow.style.display = 'none';
    }

    // ==========================================================================
    // STICKY HEADER SCROLL EFFECT
    // ==========================================================================
    const header = document.querySelector('.header');
    
    const handleHeaderScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleHeaderScroll);
    handleHeaderScroll(); // Run immediately in case of refresh offset

    // ==========================================================================
    // MOBILE NAVIGATION DRAWER
    // ==========================================================================
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const menuIcon = document.getElementById('menuIcon');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        const isOpen = navMenu.classList.contains('open');
        if (isOpen) {
            navMenu.classList.remove('open');
            if (menuIcon) menuIcon.setAttribute('data-lucide', 'menu');
        } else {
            navMenu.classList.add('open');
            if (menuIcon) menuIcon.setAttribute('data-lucide', 'x');
        }
        if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    if (mobileToggle) {
        mobileToggle.addEventListener('click', toggleMenu);
    }

    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('open') && 
            !navMenu.contains(e.target) && 
            !mobileToggle.contains(e.target)) {
            toggleMenu();
        }
    });

    // ==========================================================================
    // TYPEWRITER EFFECT
    // ==========================================================================
    const typewriterElement = document.getElementById('typewriter');
    
    if (typewriterElement) {
        const words = JSON.parse(typewriterElement.getAttribute('data-words'));
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        const type = () => {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                // Delete character
                typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 40; // Deleting is faster
            } else {
                // Type character
                typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 100; // Normal typing
            }

            // Word completed
            if (!isDeleting && charIndex === currentWord.length) {
                typeSpeed = 2000; // Wait before starting delete
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                // Move to next word
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 500; // Small break before starting next word
            }

            setTimeout(type, typeSpeed);
        };

        // Start typewriter loop
        setTimeout(type, 1000);
    }

    // ==========================================================================
    // INTERSECTION OBSERVER FOR SCROLL REVEAL
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal, .reveal');
    
    const revealOptions = {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve once active to prevent unnecessary re-animations on scroll
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(elem => {
        revealObserver.observe(elem);
    });

    // Trigger hero reveal instantly
    setTimeout(() => {
        const heroReveals = document.querySelectorAll('#hero .reveal');
        heroReveals.forEach(elem => {
            elem.classList.add('active');
        });
    }, 150);

    // ==========================================================================
    // ACTIVE NAVIGATION LINK SYNC ON SCROLL
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    
    const navScrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${currentId}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-20% 0px -50% 0px' // Offset bounds to trigger active link before hitting the edge
    });

    sections.forEach(section => {
        navScrollObserver.observe(section);
    });

    // ==========================================================================
    // CONTACT FORM VALIDATION & SUBMISSION
    // ==========================================================================
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const submitIcon = document.getElementById('submitIcon');
    const toast = document.getElementById('submitToast');
    const toastMessage = document.getElementById('toastMessage');

    const showToast = (message, success = true) => {
        if (!toast) return;
        
        toastMessage.textContent = message;
        
        if (success) {
            toast.style.borderColor = '#10b981';
            toast.style.boxShadow = '0 10px 30px rgba(16, 185, 129, 0.15)';
            toast.querySelector('.toast-icon').style.color = '#10b981';
            toast.querySelector('.toast-icon').setAttribute('data-lucide', 'check-circle');
        } else {
            toast.style.borderColor = '#ef4444';
            toast.style.boxShadow = '0 10px 30px rgba(239, 68, 68, 0.15)';
            toast.querySelector('.toast-icon').style.color = '#ef4444';
            toast.querySelector('.toast-icon').setAttribute('data-lucide', 'alert-triangle');
        }
        
        if (typeof lucide !== 'undefined') lucide.createIcons();

        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    };

    const validateField = (field, errorElemId, validationFn) => {
        const formGroup = field.parentElement;
        const errorElem = document.getElementById(errorElemId);
        
        const isValid = validationFn(field.value.trim());
        
        if (!isValid) {
            formGroup.classList.add('invalid');
            return false;
        } else {
            formGroup.classList.remove('invalid');
            return true;
        }
    };

    if (contactForm) {
        // Validation functions
        const isNotEmpty = val => val.length > 0;
        const isValidEmail = val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');

        // Blur event listeners for instant validation feedback
        nameInput.addEventListener('blur', () => validateField(nameInput, 'nameError', isNotEmpty));
        emailInput.addEventListener('blur', () => validateField(emailInput, 'emailError', isValidEmail));
        subjectInput.addEventListener('blur', () => validateField(subjectInput, 'subjectError', isNotEmpty));
        messageInput.addEventListener('blur', () => validateField(messageInput, 'messageError', isNotEmpty));

        // Clear error style instantly as user types
        const inputs = [nameInput, emailInput, subjectInput, messageInput];
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                input.parentElement.classList.remove('invalid');
            });
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Run final check on all fields
            const isNameValid = validateField(nameInput, 'nameError', isNotEmpty);
            const isEmailValid = validateField(emailInput, 'emailError', isValidEmail);
            const isSubjectValid = validateField(subjectInput, 'subjectError', isNotEmpty);
            const isMessageValid = validateField(messageInput, 'messageError', isNotEmpty);

            if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
                // Form is fully valid, start interactive submit state
                submitBtn.disabled = true;
                const originalText = submitBtn.querySelector('span').textContent;
                submitBtn.querySelector('span').textContent = 'Sending...';
                if (submitIcon) submitIcon.setAttribute('data-lucide', 'loader');
                if (typeof lucide !== 'undefined') lucide.createIcons();

                // Add spinning animation class to loader icon
                const loader = submitBtn.querySelector('.lucide-loader');
                if (loader) loader.style.animation = 'rotateGlow 1.5s linear infinite';

                // Simulate safe asynchronous form API request
                setTimeout(() => {
                    // Reset Button State
                    submitBtn.disabled = false;
                    submitBtn.querySelector('span').textContent = originalText;
                    if (submitIcon) submitIcon.setAttribute('data-lucide', 'send');
                    if (typeof lucide !== 'undefined') lucide.createIcons();

                    // Show success notifications
                    showToast('Message sent successfully! Thank you. ✨', true);
                    
                    // Reset form and float classes
                    contactForm.reset();
                }, 1800);
            } else {
                showToast('Please correct validation errors first.', false);
            }
        });
    }
});
