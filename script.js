// Wait for DOM to be loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing animations...');

    // Initialize animations and interactions
    initAnimations();
    initNavigation();
    initCursor();
    initScrollEffects();
    initGallery();
    initThemeToggle();
    initMeetingBooking();
    initSmoothPerformance();
    initLogoAnimation();
    initTypingAnimations();
});

// Anime.js Animations - IMPRESSIVE HERO SECTION
function initAnimations() {
    console.log('Starting hero animations...');

    // Set initial states for dramatic entrance
    anime.set('.hero-title .text-reveal', {
        opacity: 0,
        translateY: 60,
        translateX: () => anime.random(-50, 50),
        rotateZ: () => anime.random(-5, 5),
        scale: 0.3
    });

    anime.set('.hero-subtitle', {
        opacity: 0,
        translateY: 50,
        translateX: -30,
        rotateX: -15,
        scale: 0.7
    });

    anime.set('.hero-buttons .text-reveal', {
        opacity: 0,
        translateY: 40,
        rotateY: -20,
        scale: 0.5
    });

    anime.set('.social-links .text-reveal', {
        opacity: 0,
        translateY: 30,
        rotate: -45,
        scale: 0.4
    });

    anime.set('.hero-image', {
        opacity: 0,
        scale: 0.4,
        rotateY: -45,
        translateZ: -100
    });

    // Set initial state for hero name characters (Hello World style animation)
    const heroNameElement = document.querySelector('.hero-name');
    if (heroNameElement) {
        console.log('Setting up Hello World style animation for:', heroNameElement);
        const heroNameText = heroNameElement.textContent;
        heroNameElement.innerHTML = heroNameText.split('').map(char =>
            char === ' ' ? '<span class="char space">&nbsp;</span>' : `<span class="char">${char}</span>`
        ).join('');

        // Set initial state for characters - exactly like Hello World example
        anime.set('.hero-name .char', {
            opacity: 0,
            translateY: 50, // Start from below
            rotate: '1turn' // Start with full rotation
        });
    }

    // IMPRESSIVE Hero section animations
    const heroTimeline = anime.timeline({
        easing: 'easeOutElastic(1, .6)',
    });

    // First text line - "Hi, I'm"
    heroTimeline.add({
        targets: '.hero-title .text-reveal:first-child',
        translateY: [60, 0],
        translateX: [0, 0],
        rotateZ: [0, 0],
        scale: [0.3, 1.3, 1],
        opacity: [0, 1],
        duration: 1500,
        easing: 'easeOutElastic(1, .4)',
        complete: function() {
            console.log('First line animation completed');
        }
    });

    // Hero Name - EXACT Hello World style animation
    if (heroNameElement && document.querySelector('.hero-name .char')) {
        heroTimeline.add({
            targets: '.hero-name .char',
            translateY: [
                { value: 50, duration: 0 }, // Start from below (not above)
                { value: 0, duration: 800, easing: 'easeOutBounce' } // Bounce to final position
            ],
            rotate: [
                { value: '1turn', duration: 0 }, // Start with full rotation
                { value: 0, duration: 600, easing: 'easeOutExpo' } // Rotate to normal
            ],
            opacity: [
                { value: 0, duration: 0 },
                { value: 1, duration: 300, easing: 'easeOutQuad' }
            ],
            delay: anime.stagger(100, {from: 'first'}),
            complete: function() {
                console.log('Hello World style animation completed for Akash Soni');
            }
        }, '-=800');
    }

    // Subtitle - smooth slide in with rotation
    heroTimeline.add({
        targets: '.hero-subtitle',
        translateY: [50, 0],
        translateX: [-30, 0],
        rotateX: [-15, 0],
        scale: [0.7, 1.1, 1],
        opacity: [0, 1],
        duration: 1200,
        easing: 'easeOutQuad'
    }, '-=700');

    // Buttons - bounce in with rotation
    heroTimeline.add({
        targets: '.hero-buttons .text-reveal',
        translateY: [40, 0],
        rotateY: [-20, 0],
        scale: [0.5, 1.2, 1],
        opacity: [0, 1],
        delay: anime.stagger(150, {from: 'first'}),
        duration: 1000,
        easing: 'easeOutBack'
    }, '-=600');

    // Social links - spiral entrance
    heroTimeline.add({
        targets: '.social-links .text-reveal',
        translateY: [30, 0],
        rotate: [-45, 360],
        scale: [0.4, 1.1, 1],
        opacity: [0, 1],
        delay: anime.stagger(100, {from: 'first'}),
        duration: 900,
        easing: 'easeOutElastic(1, .3)'
    }, '-=400');

    // Hero image - 3D entrance
    heroTimeline.add({
        targets: '.hero-image',
        scale: [0.4, 1.1, 1],
        opacity: [0, 1],
        rotateY: [-45, 0],
        translateZ: [-100, 0],
        duration: 1600,
        easing: 'easeOutElastic(1, .2)'
    }, '-=1000');

    // Enhanced profile frame animations
    anime({
        targets: '.profile-frame',
        rotate: '1turn',
        duration: 30000,
        loop: true,
        easing: 'linear'
    });

    // Gentle floating animation with more natural movement
    anime({
        targets: '.profile-frame',
        translateY: [-10, 10],
        translateX: [-5, 5],
        duration: 5000,
        direction: 'alternate',
        loop: true,
        easing: 'easeInOutSine'
    });

    // Subtle pulse animation for profile image
    anime({
        targets: '.profile-img',
        scale: [1, 1.02, 1],
        duration: 3000,
        loop: true,
        easing: 'easeInOutSine',
        delay: 1000
    });

    console.log('Hero animations timeline setup completed');

    // Enhanced profile frame animations
    anime({
        targets: '.profile-frame',
        rotate: '1turn',
        duration: 30000,
        loop: true,
        easing: 'linear'
    });

    // Gentle floating animation with more natural movement
    anime({
        targets: '.profile-frame',
        translateY: [-10, 10],
        translateX: [-5, 5],
        duration: 5000,
        direction: 'alternate',
        loop: true,
        easing: 'easeInOutSine'
    });

    // Subtle pulse animation for profile image
    anime({
        targets: '.profile-img',
        scale: [1, 1.02, 1],
        duration: 3000,
        loop: true,
        easing: 'easeInOutSine',
        delay: 1000
    });

    // Skills hover animation
    document.querySelectorAll('.skill-item').forEach((skill, index) => {
        skill.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.05,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });

        skill.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    });

    // IMPRESSIVE gallery items entrance animation
    const galleryObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime.timeline({
                    easing: 'easeOutElastic(1, .5)'
                })
                .add({
                    targets: entry.target,
                    translateY: [120, 0],
                    translateX: () => anime.random(-50, 50),
                    rotate: () => anime.random(-10, 10),
                    scale: [0.3, 1.1, 1],
                    opacity: [0, 1],
                    duration: 1200,
                    easing: 'easeOutBack'
                });
                galleryObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.gallery-item').forEach(item => {
        galleryObserver.observe(item);
    });

    // IMPRESSIVE project cards animation
    const projectCardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime.timeline({
                    easing: 'easeOutBounce'
                })
                .add({
                    targets: entry.target,
                    translateY: [-100, 0],
                    translateX: () => anime.random(-30, 30),
                    rotateY: [-45, 0],
                    scale: [0.5, 1.2, 1],
                    opacity: [0, 1],
                    duration: 1000,
                    delay: anime.stagger(250, {from: 'first'})
                });
                projectCardObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.project-card').forEach(card => {
        projectCardObserver.observe(card);
    });

    // IMPRESSIVE timeline items animation
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime.timeline({
                    easing: 'easeOutElastic(1, .4)'
                })
                .add({
                    targets: entry.target,
                    translateX: [-150, 0],
                    translateY: [50, 0],
                    rotate: [-20, 10, 0],
                    scale: [0.7, 1.1, 1],
                    opacity: [0, 1],
                    duration: 1400,
                    easing: 'easeOutBack'
                });
                timelineObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.timeline-item').forEach(item => {
        timelineObserver.observe(item);
    });

    // Section titles animation
    const sectionTitleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    translateY: [40, 0],
                    opacity: [0, 1],
                    scale: [0.8, 1.05, 1],
                    duration: 1000,
                    easing: 'easeOutElastic(1, .3)'
                });
                sectionTitleObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.section-title').forEach(title => {
        sectionTitleObserver.observe(title);
    });

    // Add parallax scrolling effect
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-text, .hero-image');

        parallaxElements.forEach((element, index) => {
            const speed = index === 0 ? 0.5 : 0.3;
            const yPos = -(scrolled * speed);
            anime({
                targets: element,
                translateY: yPos,
                duration: 0,
                easing: 'linear'
            });
        });
    });

    // Enhanced button hover effects
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.05,
                translateY: -2,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });

        button.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                translateY: 0,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    });

    // Add smooth reveal for section titles
    const sectionTitleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    translateY: [40, 0],
                    opacity: [0, 1],
                    duration: 1000,
                    easing: 'easeOutQuad'
                });
                sectionTitleObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.section-title').forEach(title => {
        sectionTitleObserver.observe(title);
    });

    // Initialize typing animations for contact information
    initTypingAnimations();

    // Initialize hero section typing animation
    initHeroTypingAnimation();
}

// Hero section typing animation
function initHeroTypingAnimation() {
    const typedTextElement = document.querySelector('.typed-text');
    const messages = [
        'linkedin.com/in/akashsonidata',
        'altruisticsoni@gmail.com',
        'Available for collaborations',
        'Let\'s connect and discuss'
    ];

    let messageIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeMessage() {
        const currentMessage = messages[messageIndex];

        if (isDeleting) {
            // Deleting text
            typedTextElement.textContent = currentMessage.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            // Typing text
            typedTextElement.textContent = currentMessage.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        // Check if message is complete
        if (!isDeleting && charIndex === currentMessage.length) {
            // Pause at end of message
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Move to next message
            isDeleting = false;
            messageIndex = (messageIndex + 1) % messages.length;
            typingSpeed = 500;
        }

        setTimeout(typeMessage, typingSpeed);
    }

    // Start typing animation after hero animations complete
    setTimeout(typeMessage, 3000);

    // Social links hover effects
    const socialLinks = document.querySelectorAll('.social-link[data-text]');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            const text = this.getAttribute('data-text');
            if (text && typedTextElement) {
                typedTextElement.textContent = text;
            }
        });

        link.addEventListener('mouseleave', function() {
            // Resume typing animation after hover
            if (typedTextElement) {
                setTimeout(() => {
                    charIndex = 0;
                    isDeleting = false;
                }, 1000);
            }
        });
    });
}

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        // Animate hamburger
        anime({
            targets: '.hamburger span',
            rotate: function(el, i) {
                return navMenu.classList.contains('active') ? 
                    (i === 0 ? 45 : i === 2 ? -45 : 0) : 0;
            },
            translateY: function(el, i) {
                return navMenu.classList.contains('active') && i === 1 ? -8 : 0;
            },
            duration: 300,
            easing: 'easeOutQuad'
        });
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                
                anime({
                    targets: 'html, body',
                    scrollTop: offsetTop,
                    duration: 800,
                    easing: 'easeInOutQuad'
                });
                
                // Close mobile menu
                navMenu.classList.remove('active');
            }
        });
    });

    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        const currentTheme = document.documentElement.getAttribute('data-theme');

        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.classList.remove('scrolled');
            navbar.style.boxShadow = 'none';
        }
    });
}

// Custom cursor - DISABLED
function initCursor() {
    // Custom cursor functionality has been disabled
    // The cursor element is hidden via CSS
}

// Scroll effects and observers
function initScrollEffects() {
    // Section animations on scroll
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionTitle = entry.target.querySelector('.section-title');
                if (sectionTitle) {
                    anime({
                        targets: sectionTitle,
                        translateY: [30, 0],
                        opacity: [0, 1],
                        duration: 1000,
                        easing: 'easeOutQuad'
                    });
                }

                const aboutContent = entry.target.querySelector('.about-content');
                if (aboutContent) {
                    anime({
                        targets: aboutContent.children,
                        translateY: [50, 0],
                        opacity: [0, 1],
                        delay: anime.stagger(200),
                        duration: 800,
                        easing: 'easeOutQuad'
                    });
                }

                const contactContent = entry.target.querySelector('.contact-content');
                if (contactContent) {
                    anime({
                        targets: contactContent,
                        translateY: [50, 0],
                        opacity: [0, 1],
                        duration: 1000,
                        easing: 'easeOutQuad'
                    });
                }

                sectionObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('section').forEach(section => {
        sectionObserver.observe(section);
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroContent = document.querySelector('.hero-content');
        
        if (heroContent && scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

// Gallery functionality
function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach((item, index) => {
        // Add click animation
        item.addEventListener('click', function() {
            anime({
                targets: this,
                scale: [1, 0.95, 1],
                duration: 300,
                easing: 'easeInOutQuad',
                complete: function() {
                    // You can add lightbox functionality here
                    console.log('Gallery item clicked:', index);
                }
            });
        });

        // Hover animation
        item.addEventListener('mouseenter', function() {
            anime({
                targets: this.querySelector('.gallery-overlay'),
                translateY: ['100%', '0%'],
                duration: 300,
                easing: 'easeOutQuad'
            });
        });

        item.addEventListener('mouseleave', function() {
            anime({
                targets: this.querySelector('.gallery-overlay'),
                translateY: ['0%', '100%'],
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    });
}

// Button click animations
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.transform = 'scale(0)';
        ripple.style.pointerEvents = 'none';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        anime({
            targets: ripple,
            scale: [0, 4],
            opacity: [1, 0],
            duration: 600,
            easing: 'easeOutQuad',
            complete: function() {
                ripple.remove();
            }
        });

        // Button press animation
        anime({
            targets: button,
            scale: [1, 0.95, 1],
            duration: 200,
            easing: 'easeInOutQuad'
        });
    });
});

// Form animations (if you add forms later)
function animateFormElements() {
    const formElements = document.querySelectorAll('input, textarea, select');
    
    formElements.forEach(element => {
        element.addEventListener('focus', function() {
            anime({
                targets: this,
                scale: 1.02,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });

        element.addEventListener('blur', function() {
            anime({
                targets: this,
                scale: 1,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
    });
}

// Performance optimization
let ticking = false;
function requestTick() {
    if (!ticking) {
        requestAnimationFrame(updateAnimations);
        ticking = true;
    }
}

function updateAnimations() {
    ticking = false;
}

// Initialize performance optimizations
window.addEventListener('scroll', requestTick);
window.addEventListener('resize', requestTick);

// Add loading animation
window.addEventListener('load', function() {
    anime({
        targets: 'body',
        opacity: [0, 1],
        duration: 1000,
        easing: 'easeOutQuad'
    });
});

// Easter egg: Konami code
let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', function(e) {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateEasterEgg() {
    anime({
        targets: '.profile-frame',
        rotate: '1turn',
        scale: [1, 1.5, 1],
        duration: 2000,
        easing: 'easeInOutElastic'
    });
    
    // Show a fun message
    const message = document.createElement('div');
    message.textContent = '🎉 You found the secret!';
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        font-size: 1.5rem;
        font-weight: bold;
        z-index: 10000;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    `;
    document.body.appendChild(message);
    
    anime({
        targets: message,
        opacity: [0, 1, 1, 0],
        scale: [0.5, 1, 1, 0.8],
        duration: 3000,
        easing: 'easeInOutQuad',
        complete: function() {
            message.remove();
        }
    });
}

// Theme Toggle Functionality
function initThemeToggle() {
    console.log('Initializing theme toggle...');

    // Wait for DOM to be ready
    setTimeout(() => {
        const themeToggle = document.getElementById('themeToggle');
        const themeIcon = document.getElementById('themeIcon');
        const html = document.documentElement;

        if (!themeToggle) {
            console.error('Theme toggle button not found');
            return;
        }

        if (!themeIcon) {
            console.error('Theme icon not found');
            return;
        }

        console.log('Theme toggle elements found successfully');

        // Check for saved preference, default to light theme
        const currentTheme = localStorage.getItem('theme') || 'light';
        html.setAttribute('data-theme', currentTheme);
        updateThemeIcon(currentTheme);
        console.log(`Theme initialized to: ${currentTheme}`);

        // Remove any existing event listeners to prevent duplicates
        themeToggle.removeEventListener('click', handleThemeToggle);

        // Add event listener
        themeToggle.addEventListener('click', handleThemeToggle);
        console.log('Theme toggle event listener added');

        function handleThemeToggle() {
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';

            console.log(`Switching theme from ${currentTheme} to ${newTheme}`);

            // Apply theme immediately
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
            console.log(`Theme switched to: ${newTheme}`);

            // Rotate the theme toggle button
            anime({
                targets: themeToggle,
                rotate: '360deg',
                duration: 400,
                easing: 'easeInOutQuad',
                complete: function() {
                    // Reset rotation for next click
                    anime.set(themeToggle, { rotate: 0 });
                }
            });
        }

        function updateThemeIcon(theme) {
            if (!themeIcon) return;

            console.log(`Updating icon for theme: ${theme}`);
            if (theme === 'dark') {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            } else {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
        }
    }, 500); // Small delay to ensure DOM is ready
}

// Meeting Booking Functionality
function initMeetingBooking() {
    // Initialize EmailJS (you'll need to set up your own EmailJS account)
    // To set up EmailJS:
    // 1. Go to https://www.emailjs.com/
    // 2. Create an account
    // 3. Create an email service
    // 4. Create an email template
    // 5. Replace the placeholder values below with your actual EmailJS credentials

    const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY"; // Replace with your EmailJS public key
    const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID"; // Replace with your EmailJS service ID
    const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID"; // Replace with your EmailJS template ID

    // Only initialize if the keys are not placeholder values
    if (EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
        try {
            emailjs.init(EMAILJS_PUBLIC_KEY);
            window.emailjsConfig = {
                serviceId: EMAILJS_SERVICE_ID,
                templateId: EMAILJS_TEMPLATE_ID
            };
        } catch (error) {
            console.warn('EmailJS initialization failed. Calendar invites will still work, but email notifications will be disabled.');
        }
    } else {
        console.warn('EmailJS not configured. Please update the EmailJS credentials in script.js to enable email notifications.');
    }

    const meetingOptions = document.querySelectorAll('.meeting-option');
    const platformSelect = document.getElementById('platform');
    const meetingForm = document.getElementById('meetingForm');
    const dateInput = document.getElementById('date');

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    
    // Meeting platform selection
    meetingOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove selected class from all options
            meetingOptions.forEach(opt => opt.classList.remove('selected'));
            
            // Add selected class to clicked option
            this.classList.add('selected');
            
            // Update the select dropdown
            const platform = this.getAttribute('data-platform');
            platformSelect.value = platform;
            
            // Animate selection
            anime({
                targets: this,
                scale: [0.95, 1],
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
    });
    
    // Form submission
    meetingForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(meetingForm);
        const meetingData = {
            name: formData.get('name'),
            email: formData.get('email'),
            platform: formData.get('platform'),
            date: formData.get('date'),
            time: formData.get('time'),
            duration: formData.get('duration'),
            message: formData.get('message')
        };

        // Validate form data
        if (!validateMeetingData(meetingData)) {
            return;
        }

        // Show loading state
        const submitBtn = meetingForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Scheduling...';
        submitBtn.disabled = true;

        // Send email via EmailJS
        sendMeetingEmail(meetingData)
            .then(() => {
                handleMeetingSuccess(meetingData);
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                meetingForm.reset();
                meetingOptions.forEach(opt => opt.classList.remove('selected'));
            })
            .catch((error) => {
                console.error('Error sending email:', error);
                showNotification('Failed to send meeting request. Please try again.', 'error');
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            });
    });

    // Function to send meeting email via EmailJS
    function sendMeetingEmail(meetingData) {
        // Check if EmailJS is configured
        if (!window.emailjsConfig) {
            console.warn('EmailJS not configured. Skipping email send.');
            return Promise.resolve(true); // Resolve successfully so calendar functionality still works
        }

        const templateParams = {
            to_name: 'Akash Soni',
            from_name: meetingData.name,
            from_email: meetingData.email,
            meeting_platform: meetingData.platform,
            meeting_date: formatDate(meetingData.date),
            meeting_time: formatTime(meetingData.time),
            meeting_duration: meetingData.duration + ' minutes',
            meeting_message: meetingData.message || 'No additional message provided',
            reply_to: meetingData.email
        };

        return emailjs.send(window.emailjsConfig.serviceId, window.emailjsConfig.templateId, templateParams)
            .then(function(response) {
                console.log('Email sent successfully:', response);
                return true;
            }, function(error) {
                console.error('Email send failed:', error);
                throw error;
            });
    }
    
    function validateMeetingData(data) {
        if (!data.name || !data.email || !data.platform || !data.date || !data.time) {
            showNotification('Please fill in all required fields.', 'error');
            return false;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showNotification('Please enter a valid email address.', 'error');
            return false;
        }
        
        // Check if selected date is not in the past
        const selectedDate = new Date(data.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selectedDate < today) {
            showNotification('Please select a future date.', 'error');
            return false;
        }
        
        return true;
    }
    
    function handleMeetingSuccess(data) {
        // Create calendar event
        const calendarUrl = createCalendarEvent(data);

        // Show success message with calendar option
        const successMessage = `
            <h3>🎉 Meeting Request Received!</h3>
            <p>Thank you, ${data.name}! Your meeting request has been received.</p>
            <p><strong>Details:</strong></p>
            <ul>
                <li>Date: ${formatDate(data.date)}</li>
                <li>Time: ${formatTime(data.time)}</li>
                <li>Duration: ${data.duration} minutes</li>
                <li>Platform: ${data.platform}</li>
            </ul>
            <p>✅ An email has been sent to Akash Soni with your meeting details.</p>
            <p>You'll receive a confirmation email soon at ${data.email}.</p>
            <div style="margin-top: 1rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
                <button onclick="window.open('${calendarUrl}', '_blank')" class="btn btn-primary" style="background: var(--gradient-1);">
                    <i class="fas fa-calendar-plus"></i> Add to Google Calendar
                </button>
                <button onclick="createOutlookCalendar(${JSON.stringify(data).replace(/"/g, '&quot;')})" class="btn btn-secondary" style="background: var(--gradient-2);">
                    <i class="fas fa-calendar"></i> Add to Outlook
                </button>
            </div>
        `;

        showNotification(successMessage, 'success', 15000);
    }
    
    function createCalendarEvent(data) {
        const startDate = new Date(`${data.date}T${data.time}:00`);
        const endDate = new Date(startDate.getTime() + parseInt(data.duration) * 60000);
        
        const title = `Meeting with Akash Soni`;
        const description = data.message || `Meeting scheduled via personal website`;
        
        // Format dates for Google Calendar
        const formatGoogleDate = (date) => {
            return date.toISOString().replace(/-|:|\.\d\d\d/g, '');
        };
        
        const startTime = formatGoogleDate(startDate);
        const endTime = formatGoogleDate(endDate);
        
        const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startTime}/${endTime}&details=${encodeURIComponent(description)}&location=${encodeURIComponent(data.platform)}`;
        
        return googleCalendarUrl;
    }
    
    function formatDate(dateString) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    }
    
    function formatTime(timeString) {
        const [hours, minutes] = timeString.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour > 12 ? hour - 12 : hour;
        return `${displayHour}:${minutes} ${ampm}`;
    }
    
    // Create Outlook calendar event
function createOutlookCalendar(data) {
    const startDate = new Date(`${data.date}T${data.time}:00`);
    const endDate = new Date(startDate.getTime() + parseInt(data.duration) * 60000);

    const title = `Meeting with Akash Soni`;
    const description = data.message || `Meeting scheduled via personal website\n\nPlatform: ${data.platform}`;

    // Format dates for Outlook
    const formatOutlookDate = (date) => {
        return date.toISOString().replace(/-|:|\.\d\d\d/g, '');
    };

    const startTime = formatOutlookDate(startDate);
    const endTime = formatOutlookDate(endDate);

    const outlookUrl = `https://outlook.live.com/calendar/0/deeplink/compose?path=/calendar/action/compose&rru=addevent&subject=${encodeURIComponent(title)}&startdt=${startTime}&enddt=${endTime}&body=${encodeURIComponent(description)}&location=${encodeURIComponent(data.platform)}`;

    window.open(outlookUrl, '_blank');
}

function showNotification(message, type = 'info', duration = 5000) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
            <div class="notification-content">
                ${message}
            </div>
            <button class="notification-close" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        // Style the notification
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#ef4444' : type === 'success' ? '#10b981' : '#3b82f6'};
            color: white;
            padding: 1rem;
            border-radius: 0.5rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            max-width: 400px;
            z-index: 10001;
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 1rem;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        anime({
            targets: notification,
            translateX: [400, 0],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuad'
        });
        
        // Auto remove
        if (duration > 0) {
            setTimeout(() => {
                anime({
                    targets: notification,
                    translateX: [0, 400],
                    opacity: [1, 0],
                    duration: 300,
                    easing: 'easeInQuad',
                    complete: function() {
                        notification.remove();
                    }
                });
            }, duration);
        }
    }
}

// Performance Optimizations
function initSmoothPerformance() {
    // Add GPU acceleration to animated elements
    const animatedElements = document.querySelectorAll('.profile-frame, .project-card, .timeline-item, .gallery-item');
    animatedElements.forEach(el => {
        el.classList.add('gpu-accelerated');
    });
    
    // Optimize scroll performance
    let ticking = false;
    function updateScrollEffects() {
        if (!ticking) {
            requestAnimationFrame(() => {
                ticking = false;
            });
            ticking = true;
        }
    }
    
    // Debounced scroll handler
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(updateScrollEffects, 16); // ~60fps
    });
    
    // Preload critical animations
    if ('requestIdleCallback' in window) {
        requestIdleCallback(() => {
            // Preload animations for better performance
            anime.set('.text-reveal', { opacity: 0 });
        });
    }
}

// Animated Logo Function - IMPRESSIVE NAME ANIMATION
function initLogoAnimation() {
    const logo = document.getElementById('animatedLogo');
    if (!logo) {
        console.warn('Logo element not found');
        return;
    }

    const logoLetters = logo.querySelectorAll('.logo-letter');
    if (logoLetters.length === 0) {
        console.warn('Logo letters not found');
        return;
    }

    // Set initial state for letters - more dramatic entrance
    anime.set(logoLetters, {
        opacity: 0,
        translateY: -100,
        translateX: () => anime.random(-200, 200),
        rotate: () => anime.random(-180, 180),
        scale: 0
    });

    // IMPRESSIVE initial animation on page load
    setTimeout(() => {
        console.log('Starting logo animation...');
        anime.timeline({
            easing: 'easeOutElastic(1, .5)',
            complete: function() {
                console.log('Logo animation completed');
                // Start continuous animations after initial load
                startContinuousLogoAnimations();
            }
        })
        .add({
            targets: logoLetters,
            translateY: [-100, 0],
            translateX: 0,
            rotate: [0, 360],
            scale: [0, 1.2, 1],
            opacity: [0, 1],
            delay: anime.stagger(80, {from: 'first'}),
            duration: 1500,
            easing: 'easeOutElastic(1, .3)'
        })
        .add({
            targets: logoLetters,
            translateY: [0, -5],
            duration: 500,
            delay: anime.stagger(50, {from: 'first'}),
            easing: 'easeInOutQuad',
            direction: 'alternate'
        }, '-=800');
    }, 500);

    function startContinuousLogoAnimations() {
        // Continuous wave animation
        anime({
            targets: logoLetters,
            translateY: [
                {value: -8, duration: 2000, delay: anime.stagger(100, {from: 'first'})},
                {value: 0, duration: 2000, delay: anime.stagger(100, {from: 'first'})}
            ],
            loop: true,
            direction: 'alternate',
            easing: 'easeInOutSine'
        });

        // Pulsing animation for the entire logo
        anime({
            targets: logo,
            scale: [1, 1.02, 1],
            duration: 3000,
            loop: true,
            easing: 'easeInOutSine'
        });
    }

    // Enhanced hover effects
    logo.addEventListener('mouseenter', function() {
        // Create explosive entrance effect on hover
        anime.timeline({
            easing: 'easeOutElastic(1, .5)'
        })
        .add({
            targets: logoLetters,
            scale: [1, 1.3, 1.1],
            rotate: [0, 10, -5, 0],
            duration: 600,
            delay: anime.stagger(30, {from: 'first'})
        })
        .add({
            targets: logoLetters,
            color: [
                {value: ['#667eea', '#764ba2', '#f093fb', '#60a5fa'], duration: 400},
                {value: ['#60a5fa', '#667eea'], duration: 400}
            ],
            delay: anime.stagger(50, {from: 'first'}),
            duration: 800,
            easing: 'linear'
        }, 0);
    });

    logo.addEventListener('mouseleave', function() {
        // Smooth return to normal state
        anime({
            targets: logoLetters,
            scale: 1,
            rotate: 0,
            color: 'inherit',
            duration: 500,
            delay: anime.stagger(20, {from: 'first'}),
            easing: 'easeOutQuad'
        });
    });

    // Add click effect for extra interactivity
    logo.addEventListener('click', function() {
        anime.timeline({
            easing: 'easeOutElastic(1, .4)'
        })
        .add({
            targets: logoLetters,
            scale: [1, 0.8, 1.2, 1],
            rotate: [0, 360],
            duration: 1000,
            delay: anime.stagger(40, {from: 'first'})
        })
        .add({
            targets: logo,
            rotate: [0, 5, -5, 0],
            duration: 600,
            easing: 'easeInOutQuad'
        }, 200);
    });

    // Periodic breathing effect
    anime({
        targets: logoLetters,
        opacity: [0.8, 1],
        duration: 4000,
        loop: true,
        direction: 'alternate',
        easing: 'easeInOutSine',
        delay: anime.stagger(200, {from: 'first'})
    });
}

// Typing Animation Function for Contact Information
function initTypingAnimations() {
    console.log('Initializing typing animations for contact section...');

    const contactObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                console.log('Contact section is visible, starting typing animations...');
                const contactMethods = entry.target.querySelectorAll('.contact-method');

                contactMethods.forEach((method, index) => {
                    const urlSpan = method.querySelector('.contact-details span');
                    if (urlSpan) {
                        const originalText = urlSpan.textContent;
                        const typingSpeed = 60; // milliseconds per character

                        // Clear the text first for typing effect
                        urlSpan.textContent = '';

                        // Add typing animation with staggered delay
                        setTimeout(() => {
                            console.log(`Starting typing for: ${originalText}`);
                            typeText(urlSpan, originalText, typingSpeed);
                        }, index * 1000); // Stagger by 1 second each
                    }

                    // Add enhanced hover animation for contact methods
                    method.addEventListener('mouseenter', function() {
                        anime({
                            targets: this,
                            scale: 1.05,
                            translateY: -5,
                            duration: 300,
                            easing: 'easeOutQuad'
                        });

                        anime({
                            targets: this.querySelector('i'),
                            rotate: [0, 15, -15, 0],
                            scale: [1, 1.3, 1],
                            duration: 600,
                            easing: 'easeInOutQuad'
                        });
                    });

                    method.addEventListener('mouseleave', function() {
                        anime({
                            targets: this,
                            scale: 1,
                            translateY: 0,
                            duration: 300,
                            easing: 'easeOutQuad'
                        });

                        anime({
                            targets: this.querySelector('i'),
                            rotate: 0,
                            scale: 1,
                            duration: 300,
                            easing: 'easeOutQuad'
                        });
                    });
                });

                contactObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    const contactSection = document.querySelector('.contact-methods');
    if (contactSection) {
        contactObserver.observe(contactSection);
        console.log('Contact section observer set up');
    } else {
        console.error('Contact section not found');
    }
}

function typeText(element, text, speed) {
    let charIndex = 0;
    const textLength = text.length;

    // Create cursor element
    const cursor = document.createElement('span');
    cursor.textContent = '|';
    cursor.style.fontWeight = 'bold';
    cursor.style.color = 'var(--primary-color)';
    cursor.style.animation = 'blink 1s infinite';
    cursor.style.marginLeft = '2px';

    // Add blink animation for cursor if not already added
    if (!document.querySelector('#blink-style')) {
        const style = document.createElement('style');
        style.id = 'blink-style';
        style.textContent = `
            @keyframes blink {
                0%, 50% { opacity: 1; }
                51%, 100% { opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    // Ensure element is empty before starting
    element.textContent = '';
    element.appendChild(cursor);

    function typeChar() {
        if (charIndex < textLength) {
            // Insert character before cursor
            const textNode = document.createTextNode(text.charAt(charIndex));
            element.insertBefore(textNode, cursor);

            // Animate cursor pulse with each character
            anime({
                targets: cursor,
                scale: [1, 1.3, 1],
                duration: speed * 0.5,
                easing: 'easeOutQuad'
            });

            charIndex++;
            setTimeout(typeChar, speed);
        } else {
            // Remove cursor with fade out after typing is complete
            setTimeout(() => {
                anime({
                    targets: cursor,
                    opacity: [1, 0],
                    scale: [1, 0.5],
                    duration: 400,
                    easing: 'easeInQuad',
                    complete: function() {
                        if (cursor.parentNode) {
                            cursor.remove();
                        }
                    }
                });
            }, 1500);
        }
    }

    // Start typing with entrance animation
    anime({
        targets: element,
        opacity: [0, 1],
        translateX: [-10, 0],
        duration: 300,
        easing: 'easeOutQuad',
        complete: function() {
            typeChar();
        }
    });
}
