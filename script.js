// ===========================
// BACKEND API CONFIGURATION
// ===========================
const API_BASE_URL = 'http://localhost:5000/api';

// ===========================
// DOM ELEMENTS
// ===========================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const navbar = document.querySelector('.navbar');

// ===========================
// PAGE LOAD ANIMATIONS
// ===========================
window.addEventListener('load', () => {
    // Animate hero elements on page load
    const heroElements = document.querySelectorAll('.hero-badge, .hero-title, .hero-subtitle-container, .hero-intro, .hero-buttons, .hero-stats');
    heroElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`;
    });

    // Animate profile image
    const profileImage = document.querySelector('.profile-placeholder');
    if (profileImage) {
        profileImage.style.animation = 'fadeInScale 0.8s ease-out 0.3s forwards';
    }
});

// ===========================
// MOBILE MENU TOGGLE
// ===========================
hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
    });
});

// ===========================
// NAVBAR SCROLL EFFECT
// ===========================
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    if (scrollY > 50) {
        navbar.style.boxShadow = '0 10px 30px rgba(37, 99, 235, 0.15)';
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
    }
    
    lastScroll = scrollY;
});

// ===========================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===========================
// CONTACT FORM HANDLING
// ===========================
contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validate form
    if (!name || !email || !subject || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    // Validate email
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }

    submitForm(name, email, subject, message);
});

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Form submission
function submitForm(name, email, subject, message) {
    const button = contactForm.querySelector('button[type="submit"]');
    const originalText = button.innerHTML;

    button.disabled = true;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    // Simulate submission
    setTimeout(() => {
        button.disabled = false;
        button.innerHTML = originalText;
        showNotification('✓ Message sent successfully! I\'ll get back to you soon.', 'success');
        contactForm.reset();
    }, 1500);
}

// Notification system
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = message;

    // Add styles if not already added
    if (!document.querySelector('style[data-notification]')) {
        const style = document.createElement('style');
        style.setAttribute('data-notification', 'true');
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                padding: 1rem 1.5rem;
                border-radius: 12px;
                font-weight: 600;
                z-index: 1000;
                animation: slideInRight 0.3s ease-out;
                max-width: 350px;
                font-size: 0.95rem;
                box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
            }
            .notification-success {
                background: linear-gradient(135deg, #10b981 0%, #059669 100%);
                color: white;
            }
            .notification-error {
                background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
                color: white;
            }
            @media (max-width: 640px) {
                .notification {
                    left: 20px;
                    right: 20px;
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// ===========================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animate elements on scroll
            if (entry.target.classList.contains('project-card')) {
                entry.target.style.opacity = '1';
                entry.target.style.animation = 'slideInUp 0.6s ease-out';
            }
            if (entry.target.classList.contains('service-card')) {
                entry.target.style.opacity = '1';
                entry.target.style.animation = 'fadeInUp 0.6s ease-out';
            }
            if (entry.target.classList.contains('skill-category')) {
                entry.target.style.opacity = '1';
                entry.target.style.animation = 'fadeInUp 0.6s ease-out';
            }
            if (entry.target.classList.contains('skill-item')) {
                entry.target.style.opacity = '1';
                entry.target.style.animation = 'fadeInUp 0.6s ease-out';
                // Animate progress bars
                const progress = entry.target.querySelector('.progress');
                if (progress) {
                    const width = progress.style.width;
                    progress.style.width = '0';
                    setTimeout(() => {
                        progress.style.width = width;
                    }, 100);
                }
            }
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.project-card, .service-card, .skill-item').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ===========================
// SCROLL TO TOP BUTTON
// ===========================
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.id = 'scrollToTop';
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'scroll-to-top';
    document.body.appendChild(button);

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .scroll-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #3b82f6, #8b5cf6);
            color: white;
            border: none;
            border-radius: 50%;
            font-size: 1.2rem;
            cursor: pointer;
            display: none;
            align-items: center;
            justify-content: center;
            z-index: 999;
            box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
            transition: all 0.3s ease;
        }
        .scroll-to-top.show {
            display: flex;
        }
        .scroll-to-top:hover {
            transform: translateY(-5px);
            box-shadow: 0 6px 20px rgba(59, 130, 246, 0.6);
        }
        @media (max-width: 640px) {
            .scroll-to-top {
                bottom: 20px;
                right: 20px;
                width: 45px;
                height: 45px;
            }
        }
    `;
    document.head.appendChild(style);

    // Show/hide button on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            button.classList.add('show');
        } else {
            button.classList.remove('show');
        }
    });

    // Scroll to top on click
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

createScrollToTopButton();

// ===========================
// ACTIVE NAV LINK INDICATOR
// ===========================
window.addEventListener('scroll', () => {
    let current = '';

    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add active link styling
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--primary);
    }
`;
document.head.appendChild(style);

// ===========================
// COUNTER ANIMATION FOR STATS
// ===========================
function animateCounters() {
    const statCards = document.querySelectorAll('.stat-card h3');
    const counterSpeed = 2000; // 2 seconds

    statCards.forEach(card => {
        const finalValue = parseInt(card.textContent);
        const isPercentage = card.textContent.includes('%');
        const originalText = card.textContent;

        // Check if already a number to avoid re-animation
        if (isNaN(finalValue) && !isPercentage) {
            return;
        }

        let currentValue = 0;
        const increment = finalValue / (counterSpeed / 50);

        const counter = setInterval(() => {
            currentValue += increment;
            if (currentValue >= finalValue) {
                currentValue = finalValue;
                clearInterval(counter);
            }
            card.textContent = Math.ceil(currentValue) + (isPercentage ? '%' : '+');
        }, 50);
    });
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (!entry.target.classList.contains('animated')) {
                animateCounters();
                entry.target.classList.add('animated');
            }
        }
    });
}, { threshold: 0.5 });

document.querySelector('.about-stats')?.parentElement && 
    statsObserver.observe(document.querySelector('.about-stats').parentElement);

// ===========================
// KEYBOARD NAVIGATION
// ===========================
document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ===========================
// PERFORMANCE: LAZY LOADING IMAGES
// ===========================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===========================
// DARK MODE TOGGLE (Optional Enhancement)
// ===========================
function initDarkMode() {
    // Check for saved dark mode preference
    const darkMode = localStorage.getItem('darkMode') === 'true';
    
    if (darkMode) {
        document.body.classList.add('dark-mode');
    }
}

// Uncomment to enable dark mode
// initDarkMode();

// ===========================
// PRELOAD CRITICAL RESOURCES
// ===========================
window.addEventListener('load', () => {
    // You can add analytics, performance monitoring, etc. here
    console.log('Portfolio loaded successfully');
});

// ===========================
// DARK MODE TOGGLE
// ===========================
const themeToggle = document.getElementById('themeToggle');

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';

// Apply saved theme on page load
if (currentTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

// Theme toggle functionality
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    // Update icon
    if (document.body.classList.contains('dark-mode')) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', 'light');
    }
});

// ===========================
// ANIMATED TEXT SEQUENCE
// ===========================
const animatedTextElement = document.getElementById('animatedText');

const textSequence = [
    'MERN Stack Developer',
    'React.js Frontend Developer',
    'Node.js Backend Developer'
];

let currentTextIndex = 0;
let isDeleting = false;
let charIndex = 0;
const typingSpeed = 100; // milliseconds per character
const deleteSpeed = 50; // milliseconds per character
const pauseTime = 2000; // milliseconds pause between sequences

function typeText() {
    const currentText = textSequence[currentTextIndex];
    
    if (!isDeleting) {
        // Typing phase
        if (charIndex < currentText.length) {
            animatedTextElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            setTimeout(typeText, typingSpeed);
        } else {
            // Finished typing, pause before deleting
            isDeleting = true;
            setTimeout(typeText, pauseTime);
        }
    } else {
        // Deleting phase
        if (charIndex > 0) {
            charIndex--;
            animatedTextElement.textContent = currentText.substring(0, charIndex);
            setTimeout(typeText, deleteSpeed);
        } else {
            // Finished deleting, move to next text
            isDeleting = false;
            currentTextIndex = (currentTextIndex + 1) % textSequence.length;
            setTimeout(typeText, 500);
        }
    }
}

// Start the animation when DOM is loaded
if (animatedTextElement) {
    typeText();
}

// ===========================
// ERROR HANDLING
// ===========================
window.addEventListener('error', (event) => {
    console.error('Error:', event.error);
    // Could send error to logging service
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
});

// ===========================
// BACKEND INTEGRATION
// ===========================

/**
 * Check backend connection status
 */
async function checkBackendConnection() {
    try {
        const response = await fetch(`${API_BASE_URL.replace('/api', '')}/api/health`);
        const result = await response.json();
        
        if (result.success) {
            console.log('✓ Backend server is connected');
            return true;
        }
    } catch (error) {
        console.warn('⚠️  Backend server not running. Visit http://localhost:5000 to start');
        return false;
    }
}

/**
 * Show notification to user
 */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        font-weight: 500;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        max-width: 400px;
        word-wrap: break-word;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        info: '#3b82f6',
        warning: '#f59e0b',
    };
    
    notification.style.backgroundColor = colors[type] || colors.info;
    notification.style.color = 'white';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

/**
 * Handle contact form submission with backend
 */
async function handleContactFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    try {
        // Get form data
        const formData = new FormData(form);
        const data = {
            name: formData.get('name') || '',
            email: formData.get('email') || '',
            subject: formData.get('subject') || 'Contact Form',
            message: formData.get('message') || '',
        };
        
        // Validate on client side
        if (!data.name || data.name.trim().length < 2) {
            showNotification('Please enter your name', 'error');
            return;
        }
        
        if (!data.email || !isValidEmail(data.email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        if (!data.message || data.message.trim().length < 10) {
            showNotification('Message must be at least 10 characters', 'error');
            return;
        }
        
        // Disable submit button
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        // Send to backend
        const response = await fetch(`${API_BASE_URL}/contact`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
        
        const result = await response.json();
        
        if (result.success) {
            showNotification('✓ Message sent successfully! I will get back to you soon.', 'success');
            form.reset();
        } else {
            showNotification(result.message || 'Failed to send message', 'error');
        }
    } catch (error) {
        console.error('Error sending form:', error);
        showNotification('Unable to send message. Please check if backend is running (http://localhost:5000)', 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
}

/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Track visitor on page load
 */
async function trackVisitor() {
    try {
        const response = await fetch(`${API_BASE_URL}/visit`);
        const result = await response.json();
        
        if (result.success && result.tracked) {
            console.log('✓ Visitor tracked');
        }
    } catch (error) {
        console.warn('Could not track visitor:', error.message);
    }
}

/**
 * Initialize backend integration
 */
function initializeBackendIntegration() {
    // Check backend connection
    checkBackendConnection();
    
    // Update contact form handler
    if (contactForm) {
        contactForm.removeEventListener('submit', submitForm);
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }
    
    // Track visitor
    trackVisitor();
}

// Initialize on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeBackendIntegration);
} else {
    initializeBackendIntegration();
}

// Export functions to window
window.backendAPI = {
    showNotification,
    checkBackendConnection,
    trackVisitor,
};
