// Inter-Force Diplomatic JavaScript - Smooth Animations & Interactions
(function () {
    'use strict';

    // Initialize when DOM is ready
    document.addEventListener('DOMContentLoaded', function () {
        console.log('🌐 Initializing Inter-Force Diplomatic Platform...');

        try {
            // Initialize core features
            initializeAOS();
            initializeNavigation();
            initializeMobileMenu();
            initializeVideoHero();
            initializeScrollEffects();
            initializeFormHandling();
            initializeInteractiveElements();
            initializeBackToTop();
            initializeSmoothScrolling();
            initializeAnimations();

            console.log('✅ Inter-Force initialized successfully!');
        } catch (error) {
            console.error('Initialization error:', error);
            initializeMinimalFunctionality();
        }
    });

    // Minimal functionality fallback
    function initializeMinimalFunctionality() {
        try {
            const navLinks = document.querySelectorAll('a[href^="#"]');
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const target = document.querySelector(link.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                    }
                });
            });
            console.log('✅ Minimal functionality initialized');
        } catch (error) {
            console.error('Even minimal functionality failed:', error);
        }
    }

    // ================================
    // AOS INITIALIZATION
    // ================================
    function initializeAOS() {
        if (typeof AOS !== 'undefined') {
            try {
                AOS.init({
                    duration: 1000,
                    delay: 100,
                    once: true,
                    offset: 100,
                    easing: 'ease-out-cubic',
                    disable: function () {
                        return window.innerWidth < 768;
                    }
                });

                // Refresh AOS on window resize
                window.addEventListener('resize', debounce(() => {
                    AOS.refresh();
                }, 250));

                console.log('✨ AOS animations initialized');
            } catch (error) {
                console.warn('⚠️ AOS failed, using fallback animations');
                initializeFallbackAnimations();
            }
        } else {
            console.warn('⚠️ AOS not found, using fallback animations');
            initializeFallbackAnimations();
        }
    }

    function initializeFallbackAnimations() {
        try {
            const elements = document.querySelectorAll('[data-aos]');
            
            if (elements.length === 0) return;

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const element = entry.target;
                        element.style.opacity = '1';
                        element.style.transform = 'translateY(0)';
                        element.style.transition = 'all 1s cubic-bezier(0.4, 0, 0.2, 1)';
                        observer.unobserve(element);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            elements.forEach(element => {
                element.style.opacity = '0';
                element.style.transform = 'translateY(50px)';
                observer.observe(element);
            });

            console.log('✨ Fallback animations initialized');
        } catch (error) {
            console.warn('Fallback animations failed:', error);
        }
    }

    // ================================
    // NAVIGATION
    // ================================
    function initializeNavigation() {
        const navbar = document.getElementById('navbar');
        if (!navbar) return;

        const navLinks = document.querySelectorAll('.nav-link');
        const logo = document.querySelector('.nav-logo');

        try {
            // Navbar scroll effect
            let scrollTimeout;
            window.addEventListener('scroll', () => {
                if (scrollTimeout) clearTimeout(scrollTimeout);

                scrollTimeout = setTimeout(() => {
                    const scrolled = window.scrollY > 50;
                    navbar.classList.toggle('scrolled', scrolled);
                }, 10);
            });

            // Handle navigation links
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const targetId = link.getAttribute('href');
                    const targetElement = document.querySelector(targetId);

                    if (targetElement) {
                        // Remove active class from all links
                        navLinks.forEach(l => l.classList.remove('active'));
                        // Add active class to clicked link
                        link.classList.add('active');
                        
                        const offsetTop = targetElement.offsetTop - 100;
                        smoothScrollTo(offsetTop, 1000);
                    }
                });
            });

            // Logo click - scroll to top
            if (logo) {
                logo.addEventListener('click', (e) => {
                    e.preventDefault();
                    smoothScrollTo(0, 1000);
                    // Set home as active
                    navLinks.forEach(l => l.classList.remove('active'));
                    const homeLink = document.querySelector('a[href="#home"]');
                    if (homeLink) homeLink.classList.add('active');
                });
            }

            // Update active link on scroll
            const sections = document.querySelectorAll('section[id]');
            window.addEventListener('scroll', debounce(() => {
                let current = '';
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.clientHeight;
                    if (window.pageYOffset >= (sectionTop - 150)) {
                        current = section.getAttribute('id');
                    }
                });

                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${current}`) {
                        link.classList.add('active');
                    }
                });
            }, 100));

            console.log('🧭 Navigation initialized');
        } catch (error) {
            console.warn('Navigation initialization failed:', error);
        }
    }

    // ================================
    // MOBILE MENU
    // ================================
    function initializeMobileMenu() {
        const mobileMenuBtn = document.getElementById('mobile-menu');
        const navContainer = document.querySelector('.nav-container');

        if (!mobileMenuBtn || !navContainer) return;

        try {
            let mobileMenu = null;
            let isOpen = false;

            mobileMenuBtn.addEventListener('click', toggleMobileMenu);

            function toggleMobileMenu() {
                isOpen = !isOpen;

                if (isOpen) {
                    createMobileMenu();
                    showMobileMenu();
                } else {
                    hideMobileMenu();
                }

                animateHamburger(isOpen);
            }

            function createMobileMenu() {
                if (mobileMenu) return;

                mobileMenu = document.createElement('div');
                mobileMenu.className = 'mobile-nav-menu';
                mobileMenu.style.cssText = `
                    position: absolute;
                    top: 100%;
                    left: 0;
                    width: 100%;
                    background: rgba(255, 255, 255, 0.98);
                    backdrop-filter: blur(20px);
                    display: none;
                    flex-direction: column;
                    padding: 2rem;
                    box-shadow: 0 10px 40px rgba(27, 54, 93, 0.15);
                    border-radius: 0 0 20px 20px;
                    z-index: 1000;
                `;

                const navLinks = document.querySelectorAll('.nav-menu a');
                navLinks.forEach((link, index) => {
                    const mobileLink = document.createElement('a');
                    mobileLink.href = link.getAttribute('href');
                    mobileLink.textContent = link.textContent;
                    mobileLink.style.cssText = `
                        padding: 1.2rem 0;
                        text-decoration: none;
                        color: var(--primary-navy);
                        border-bottom: 1px solid rgba(27, 54, 93, 0.1);
                        transition: all 0.3s ease;
                        font-weight: 600;
                        font-size: 1.1rem;
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                    `;

                    const arrow = document.createElement('i');
                    arrow.className = 'fas fa-arrow-right';
                    arrow.style.cssText = `
                        opacity: 0;
                        transition: all 0.3s ease;
                        color: var(--accent-gold);
                    `;
                    mobileLink.appendChild(arrow);

                    mobileLink.addEventListener('click', (e) => {
                        e.preventDefault();
                        const targetId = mobileLink.getAttribute('href');
                        toggleMobileMenu();

                        setTimeout(() => {
                            const targetElement = document.querySelector(targetId);
                            if (targetElement) {
                                const offsetTop = targetElement.offsetTop - 100;
                                smoothScrollTo(offsetTop, 1000);
                            }
                        }, 300);
                    });

                    mobileLink.addEventListener('mouseover', () => {
                        mobileLink.style.color = 'var(--accent-gold)';
                        mobileLink.style.transform = 'translateX(10px)';
                        arrow.style.opacity = '1';
                        arrow.style.transform = 'translateX(5px)';
                    });

                    mobileLink.addEventListener('mouseout', () => {
                        mobileLink.style.color = 'var(--primary-navy)';
                        mobileLink.style.transform = 'translateX(0)';
                        arrow.style.opacity = '0';
                        arrow.style.transform = 'translateX(0)';
                    });

                    mobileMenu.appendChild(mobileLink);
                });

                navContainer.appendChild(mobileMenu);
            }

            function showMobileMenu() {
                if (mobileMenu) {
                    mobileMenu.style.display = 'flex';
                    mobileMenu.style.animation = 'slideDown 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
                    document.body.style.overflow = 'hidden';
                }
            }

            function hideMobileMenu() {
                if (mobileMenu) {
                    mobileMenu.style.display = 'none';
                    document.body.style.overflow = '';
                }
            }

            function animateHamburger(isActive) {
                const lines = mobileMenuBtn.querySelectorAll('.hamburger');
                if (lines.length < 3) return;

                if (isActive) {
                    lines[0].style.transform = 'rotate(-45deg) translate(-6px, 6px)';
                    lines[1].style.opacity = '0';
                    lines[2].style.transform = 'rotate(45deg) translate(-6px, -6px)';
                } else {
                    lines[0].style.transform = 'none';
                    lines[1].style.opacity = '1';
                    lines[2].style.transform = 'none';
                }
            }

            // Close on outside click
            document.addEventListener('click', (e) => {
                if (isOpen && !navContainer.contains(e.target)) {
                    toggleMobileMenu();
                }
            });

            // Close on escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && isOpen) {
                    toggleMobileMenu();
                }
            });

            // Add slideDown keyframe
            const style = document.createElement('style');
            style.textContent = `
                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `;
            document.head.appendChild(style);

            console.log('📱 Mobile menu initialized');
        } catch (error) {
            console.warn('Mobile menu initialization failed:', error);
        }
    }

    // ================================
    // VIDEO HERO
    // ================================
    function initializeVideoHero() {
        const heroVideo = document.querySelector('.hero-video video');
        const playButton = document.querySelector('.play-button');

        try {
            // Video controls
            if (heroVideo) {
                heroVideo.addEventListener('canplaythrough', () => {
                    heroVideo.play().catch(e => {
                        console.warn('Video autoplay failed:', e);
                        handleVideoFallback();
                    });
                });

                heroVideo.addEventListener('error', handleVideoFallback);

                // Pause video when not in viewport for performance
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            heroVideo.play().catch(e => console.warn('Video play failed:', e));
                        } else {
                            heroVideo.pause();
                        }
                    });
                });

                observer.observe(heroVideo);
            }

            // Play button functionality
            if (playButton) {
                playButton.addEventListener('click', () => {
                    // Add play button animation
                    playButton.style.transform = 'translate(-50%, -50%) scale(0.95)';
                    setTimeout(() => {
                        playButton.style.transform = 'translate(-50%, -50%) scale(1.05)';
                        setTimeout(() => {
                            playButton.style.transform = 'translate(-50%, -50%) scale(1)';
                        }, 150);
                    }, 150);

                    // Create video modal
                    createVideoModal();
                });
            }

            function createVideoModal() {
                const modal = document.createElement('div');
                modal.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(27, 54, 93, 0.95);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 10000;
                    opacity: 0;
                    transition: opacity 0.4s ease;
                `;

                const videoContainer = document.createElement('div');
                videoContainer.style.cssText = `
                    position: relative;
                    width: 90%;
                    max-width: 900px;
                    aspect-ratio: 16/9;
                    background: #000;
                    border-radius: 15px;
                    overflow: hidden;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                `;

                const video = document.createElement('video');
                video.style.cssText = `
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                `;
                video.controls = true;
                video.autoplay = true;
                video.src = 'https://cdn.pixabay.com/video/2019/06/26/24203-345379066_large.mp4';

                const closeBtn = document.createElement('button');
                closeBtn.innerHTML = '<i class="fas fa-times"></i>';
                closeBtn.style.cssText = `
                    position: absolute;
                    top: -15px;
                    right: -15px;
                    background: var(--accent-gold);
                    color: var(--primary-navy);
                    border: none;
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    font-size: 20px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 10001;
                    transition: all 0.3s ease;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                `;

                closeBtn.addEventListener('mouseover', () => {
                    closeBtn.style.transform = 'scale(1.1)';
                });

                closeBtn.addEventListener('mouseout', () => {
                    closeBtn.style.transform = 'scale(1)';
                });

                closeBtn.addEventListener('click', closeModal);

                videoContainer.appendChild(video);
                videoContainer.appendChild(closeBtn);
                modal.appendChild(videoContainer);
                document.body.appendChild(modal);

                // Show modal with animation
                setTimeout(() => {
                    modal.style.opacity = '1';
                }, 50);

                // Close on outside click
                modal.addEventListener('click', (e) => {
                    if (e.target === modal) {
                        closeModal();
                    }
                });

                // Close on escape key
                document.addEventListener('keydown', function escapeHandler(e) {
                    if (e.key === 'Escape') {
                        closeModal();
                        document.removeEventListener('keydown', escapeHandler);
                    }
                });

                function closeModal() {
                    modal.style.opacity = '0';
                    setTimeout(() => {
                        if (document.body.contains(modal)) {
                            document.body.removeChild(modal);
                        }
                    }, 400);
                }
            }

            function handleVideoFallback() {
                const heroVideoContainer = document.querySelector('.hero-video');
                if (heroVideoContainer) {
                    heroVideoContainer.style.background = `
                        linear-gradient(135deg, rgba(27, 54, 93, 0.85) 0%, rgba(46, 79, 115, 0.75) 100%),
                        url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&h=1080&fit=crop&crop=center') center/cover
                    `;
                }
            }

            console.log('🎥 Video hero initialized');
        } catch (error) {
            console.warn('Video hero initialization failed:', error);
        }
    }

    // ================================
    // SCROLL EFFECTS
    // ================================
    function initializeScrollEffects() {
        try {
            let lastScrollTop = 0;
            const navbar = document.getElementById('navbar');

            window.addEventListener('scroll', debounce(() => {
                const currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;

                // Navbar hide/show on scroll
                if (navbar) {
                    if (currentScrollTop > lastScrollTop && currentScrollTop > 150) {
                        // Scrolling down
                        navbar.style.transform = 'translateY(-100%)';
                    } else {
                        // Scrolling up
                        navbar.style.transform = 'translateY(0)';
                    }
                }

                lastScrollTop = currentScrollTop <= 0 ? 0 : currentScrollTop;
            }, 15));

            console.log('📜 Scroll effects initialized');
        } catch (error) {
            console.warn('Scroll effects initialization failed:', error);
        }
    }

    // ================================
    // FORM HANDLING
    // ================================
    function initializeFormHandling() {
        const contactForm = document.getElementById('contactForm');
        
        if (!contactForm) return;

        try {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();

                const formData = new FormData(contactForm);
                const formObject = {};
                formData.forEach((value, key) => {
                    formObject[key] = value;
                });

                // Basic validation
                if (!validateForm(formObject)) {
                    return;
                }

                // Show loading state
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                submitBtn.disabled = true;

                // Simulate form submission
                setTimeout(() => {
                    showNotification('Partnership inquiry submitted successfully! We will contact you soon.', 'success');
                    contactForm.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            });

            // Real-time validation
            const inputs = contactForm.querySelectorAll('input, textarea, select');
            inputs.forEach(input => {
                input.addEventListener('blur', () => {
                    validateField(input);
                });

                input.addEventListener('input', () => {
                    clearFieldError(input);
                });
            });

            console.log('📝 Form handling initialized');
        } catch (error) {
            console.warn('Form handling initialization failed:', error);
        }
    }

    // ================================
    // INTERACTIVE ELEMENTS
    // ================================
    function initializeInteractiveElements() {
        try {
            // Category items hover effects
            const categoryItems = document.querySelectorAll('.category-item');
            categoryItems.forEach(item => {
                item.addEventListener('mouseenter', () => {
                    item.style.transform = 'translateY(-20px) scale(1.05)';
                    item.style.boxShadow = 'var(--shadow-strong)';
                });

                item.addEventListener('mouseleave', () => {
                    item.style.transform = 'translateY(0) scale(1)';
                    item.style.boxShadow = 'var(--shadow-subtle)';
                });
            });

            // Operation cards hover effects
            const operationCards = document.querySelectorAll('.operation-card');
            operationCards.forEach(card => {
                card.addEventListener('mouseenter', () => {
                    card.style.transform = 'translateY(-15px) scale(1.03)';
                    card.style.boxShadow = 'var(--shadow-strong)';
                });

                card.addEventListener('mouseleave', () => {
                    card.style.transform = 'translateY(0) scale(1)';
                    card.style.boxShadow = 'var(--shadow-medium)';
                });
            });

            // Alliance categories hover effects
            const allianceCategories = document.querySelectorAll('.alliance-category');
            allianceCategories.forEach(category => {
                category.addEventListener('mouseenter', () => {
                    category.style.transform = 'translateY(-10px)';
                    category.style.boxShadow = 'var(--shadow-strong)';
                });

                category.addEventListener('mouseleave', () => {
                    category.style.transform = 'translateY(0)';
                    category.style.boxShadow = 'var(--shadow-subtle)';
                });
            });

            // Button animations
            const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
            buttons.forEach(button => {
                button.addEventListener('click', (e) => {
                    // Create ripple effect
                    const ripple = document.createElement('span');
                    const rect = button.getBoundingClientRect();
                    const size = Math.max(rect.width, rect.height);
                    const x = e.clientX - rect.left - size / 2;
                    const y = e.clientY - rect.top - size / 2;
                    
                    ripple.style.cssText = `
                        position: absolute;
                        width: ${size}px;
                        height: ${size}px;
                        left: ${x}px;
                        top: ${y}px;
                        background: rgba(255, 255, 255, 0.3);
                        border-radius: 50%;
                        transform: scale(0);
                        animation: ripple 0.6s linear;
                        pointer-events: none;
                    `;

                    button.style.position = 'relative';
                    button.style.overflow = 'hidden';
                    button.appendChild(ripple);

                    setTimeout(() => {
                        if (ripple.parentNode) {
                            ripple.parentNode.removeChild(ripple);
                        }
                    }, 600);
                });
            });

            // Add ripple animation
            const rippleStyle = document.createElement('style');
            rippleStyle.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(rippleStyle);

            console.log('⚡ Interactive elements initialized');
        } catch (error) {
            console.warn('Interactive elements initialization failed:', error);
        }
    }

    // ================================
    // BACK TO TOP BUTTON
    // ================================
    function initializeBackToTop() {
        try {
            const backToTopBtn = createBackToTopButton();

            window.addEventListener('scroll', debounce(() => {
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                
                if (scrollTop > 500) {
                    backToTopBtn.style.opacity = '1';
                    backToTopBtn.style.visibility = 'visible';
                    backToTopBtn.style.transform = 'translateY(0)';
                } else {
                    backToTopBtn.style.opacity = '0';
                    backToTopBtn.style.visibility = 'hidden';
                    backToTopBtn.style.transform = 'translateY(20px)';
                }
            }, 100));

            function createBackToTopButton() {
                const btn = document.createElement('button');
                btn.innerHTML = '<i class="fas fa-chevron-up"></i>';
                btn.className = 'back-to-top';
                btn.style.cssText = `
                    position: fixed;
                    bottom: 30px;
                    right: 30px;
                    width: 60px;
                    height: 60px;
                    background: var(--gradient-navy);
                    color: var(--accent-gold);
                    border: none;
                    border-radius: 50%;
                    cursor: pointer;
                    opacity: 0;
                    visibility: hidden;
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    z-index: 1000;
                    box-shadow: var(--shadow-strong);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 20px;
                    transform: translateY(20px);
                `;

                btn.addEventListener('click', () => {
                    smoothScrollTo(0, 1000);
                });

                btn.addEventListener('mouseenter', () => {
                    btn.style.transform = 'translateY(-5px) scale(1.1)';
                    btn.style.boxShadow = '0 20px 40px rgba(27, 54, 93, 0.3)';
                });

                btn.addEventListener('mouseleave', () => {
                    btn.style.transform = 'translateY(0) scale(1)';
                    btn.style.boxShadow = 'var(--shadow-strong)';
                });

                document.body.appendChild(btn);
                return btn;
            }

            console.log('🔝 Back to top initialized');
        } catch (error) {
            console.warn('Back to top initialization failed:', error);
        }
    }

    // ================================
    // SMOOTH SCROLLING
    // ================================
    function initializeSmoothScrolling() {
        try {
            // Global scroll to section function
            window.scrollToSection = function(sectionId) {
                const targetElement = document.getElementById(sectionId);
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 100;
                    smoothScrollTo(offsetTop, 1000);
                }
            };

            console.log('🎯 Smooth scrolling initialized');
        } catch (error) {
            console.warn('Smooth scrolling initialization failed:', error);
        }
    }

    // ================================
    // ANIMATIONS
    // ================================
    function initializeAnimations() {
        try {
            // Animate counters when in view
            const counters = document.querySelectorAll('.about-stats-card h4');
            counters.forEach(counter => {
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            animateCounter(entry.target);
                            observer.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.5 });

                observer.observe(counter);
            });

            // Animate logo emblem
            const logoEmblem = document.querySelector('.logo-emblem');
            if (logoEmblem) {
                logoEmblem.addEventListener('mouseenter', () => {
                    logoEmblem.style.animationPlayState = 'paused';
                    logoEmblem.style.transform = 'scale(1.1) rotate(10deg)';
                });

                logoEmblem.addEventListener('mouseleave', () => {
                    logoEmblem.style.animationPlayState = 'running';
                    logoEmblem.style.transform = 'scale(1) rotate(0deg)';
                });
            }

            // Add entrance animations for key elements
            const observerOptions = {
                threshold: 0.2,
                rootMargin: '0px 0px -50px 0px'
            };

            const entranceObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                        entranceObserver.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            // Observe elements for entrance animations
            document.querySelectorAll('.highlight-item, .workflow-step, .vision-card, .mission-card').forEach(el => {
                entranceObserver.observe(el);
            });

            console.log('🎬 Animations initialized');
        } catch (error) {
            console.warn('Animations initialization failed:', error);
        }
    }

    // ================================
    // UTILITY FUNCTIONS
    // ================================

    // Smooth scroll function
    function smoothScrollTo(target, duration) {
        const start = window.pageYOffset;
        const distance = target - start;
        let startTime = null;

        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = easeInOutCubic(timeElapsed, start, distance, duration);
            window.scrollTo(0, run);

            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        }

        function easeInOutCubic(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t * t + b;
            t -= 2;
            return c / 2 * (t * t * t + 2) + b;
        }

        requestAnimationFrame(animation);
    }

    // Debounce function
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 30px;
            right: 30px;
            padding: 1.5rem 2rem;
            border-radius: 15px;
            color: white;
            font-weight: 600;
            z-index: 10000;
            transform: translateX(400px);
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            max-width: 400px;
            box-shadow: var(--shadow-strong);
            display: flex;
            align-items: center;
            gap: 1rem;
        `;

        let icon = '';
        switch (type) {
            case 'success':
                notification.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                icon = '<i class="fas fa-check-circle"></i>';
                break;
            case 'error':
                notification.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
                icon = '<i class="fas fa-exclamation-circle"></i>';
                break;
            case 'warning':
                notification.style.background = 'linear-gradient(135deg, #f59e0b, #d97706)';
                icon = '<i class="fas fa-exclamation-triangle"></i>';
                break;
            default:
                notification.style.background = 'var(--gradient-navy)';
                icon = '<i class="fas fa-info-circle"></i>';
        }

        notification.innerHTML = icon + '<span>' + message + '</span>';
        document.body.appendChild(notification);

        // Show notification
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Hide notification after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 400);
        }, 5000);
    }

    // Form validation
    function validateForm(data) {
        const required = ['organization', 'name', 'email', 'inquiry', 'message'];
        
        for (let field of required) {
            if (!data[field] || data[field].trim() === '') {
                showNotification(`Please fill in the ${field.replace(/([A-Z])/g, ' $1').toLowerCase()} field.`, 'error');
                return false;
            }
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showNotification('Please enter a valid email address.', 'error');
            return false;
        }
        
        return true;
    }

    function validateField(input) {
        const value = input.value.trim();
        
        if (input.hasAttribute('required') && !value) {
            showFieldError(input, 'This field is required');
            return false;
        }
        
        if (input.type === 'email' && value && !isValidEmail(value)) {
            showFieldError(input, 'Please enter a valid email address');
            return false;
        }
        
        clearFieldError(input);
        return true;
    }

    function showFieldError(input, message) {
        input.style.borderColor = '#ef4444';
        
        let errorElement = input.parentNode.querySelector('.field-error');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'field-error';
            errorElement.style.cssText = `
                color: #ef4444;
                font-size: 0.9rem;
                margin-top: 0.5rem;
                display: flex;
                align-items: center;
                gap: 0.5rem;
            `;
            input.parentNode.appendChild(errorElement);
        }
        
        errorElement.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    }

    function clearFieldError(input) {
        input.style.borderColor = 'var(--light-gray)';
        const errorElement = input.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // Counter animation
    function animateCounter(element) {
        const target = element.textContent;
        const numericValue = parseInt(target.replace(/[^\d]/g, ''));
        const suffix = target.replace(/[\d]/g, '');

        if (isNaN(numericValue)) return;

        let current = 0;
        const increment = numericValue / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= numericValue) {
                current = numericValue;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + suffix;
        }, 40);
    }

    // Add entrance animation styles
    const animationStyles = document.createElement('style');
    animationStyles.textContent = `
        .animate-in {
            animation: slideInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(50px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(animationStyles);

    // Performance monitoring
    function initializePerformanceMonitoring() {
        window.addEventListener('load', () => {
            const loadTime = performance.now();
            console.log(`🚀 Inter-Force loaded in ${Math.round(loadTime)}ms`);
        });
    }

    // Error handling
    window.addEventListener('error', (event) => {
        console.error('JavaScript Error:', {
            message: event.message,
            source: event.filename,
            line: event.lineno,
            column: event.colno,
            error: event.error
        });
    });

    window.addEventListener('unhandledrejection', (event) => {
        console.error('Unhandled promise rejection:', event.reason);
    });

    // Initialize performance monitoring
    initializePerformanceMonitoring();

    // Expose utility functions globally for debugging
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        window.InterForceUtils = {
            smoothScrollTo,
            showNotification,
            debounce,
            validateForm
        };
    }

    console.log('🌐 Inter-Force Diplomatic Platform JavaScript loaded successfully!');

})();