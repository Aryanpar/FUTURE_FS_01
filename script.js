// ===================================
// PREMIUM PORTFOLIO - JAVASCRIPT
// Enhanced Animations & Interactivity
// ===================================

// ===================================
// SPLASH SCREEN FUNCTIONALITY
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    const splashScreen = document.getElementById('splashScreen');
    const portfolioWrapper = document.getElementById('portfolioWrapper');
    
    const hasSeenSplash = sessionStorage.getItem('hasSeenSplash');
    
    if (hasSeenSplash) {
        splashScreen.style.display = 'none';
        portfolioWrapper.classList.add('active');
        document.body.style.overflow = 'auto';
    } else {
        document.body.style.overflow = 'hidden';
        
        splashScreen.addEventListener('click', transitionToPortfolio);
        
        document.addEventListener('keydown', (e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !splashScreen.classList.contains('fade-out')) {
                transitionToPortfolio();
            }
        });
    }
    
    function transitionToPortfolio() {
        sessionStorage.setItem('hasSeenSplash', 'true');
        splashScreen.classList.add('fade-out');
        
        setTimeout(() => {
            portfolioWrapper.classList.add('active');
            document.body.style.overflow = 'auto';
        }, 400);
        
        setTimeout(() => {
            splashScreen.style.display = 'none';
        }, 1200);
    }
});

// ===================================
// CUSTOM CURSOR
// ===================================
const cursor = document.createElement('div');
cursor.className = 'custom-cursor';
document.body.appendChild(cursor);

const cursorDot = document.createElement('div');
cursorDot.className = 'custom-cursor-dot';
document.body.appendChild(cursorDot);

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
});

function animateCursor() {
    const speed = 0.15;
    
    cursorX += (mouseX - cursorX) * speed;
    cursorY += (mouseY - cursorY) * speed;
    
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    
    requestAnimationFrame(animateCursor);
}

animateCursor();

document.querySelectorAll('a, button, .btn, .project-card, .skill-card, .contact-card-creative, .floating-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('cursor-hover');
        cursorDot.classList.add('cursor-hover');
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('cursor-hover');
        cursorDot.classList.remove('cursor-hover');
    });
});

// Smooth Scroll Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active Navigation Link
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Intersection Observer for Fade-In Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all fade-in-up elements
document.querySelectorAll('.fade-in-up').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.8s ease-out';
    observer.observe(element);
});

// Parallax Effect on Hero Section
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrollTop = window.pageYOffset;
            const heroSection = document.querySelector('.hero::before');
            
            if (scrollTop < window.innerHeight) {
                document.querySelector('.hero').style.transform = 
                    `translateY(${scrollTop * 0.5}px)`;
            }
            
            ticking = false;
        });
        
        ticking = true;
    }
});

// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Hamburger animation
        const spans = mobileMenuBtn.querySelectorAll('span');
        spans.forEach(span => span.classList.toggle('active'));
    });
}

// Hover Effects on Cards
const cards = document.querySelectorAll('.about-card, .skill-category, .project-card, .focus-card');

cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });
});

// Button Ripple Effect
const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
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

// Enhanced Stat Counter Animation
const statsSection = document.querySelector('.hero-stats');
const stats = document.querySelectorAll('.stat');

const countAnimation = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            stats.forEach((stat, index) => {
                stat.style.animation = `slideInUp 0.6s ease-out forwards`;
                stat.style.animationDelay = `${index * 0.1}s`;
            });
            countAnimation.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

if (statsSection) {
    countAnimation.observe(statsSection);
}

// Contact Form Interaction
const contactItems = document.querySelectorAll('.contact-item');

contactItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Floating Cards Animation Enhancement
const floatingCards = document.querySelectorAll('.floating-card');

floatingCards.forEach((card, index) => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) scale(1.05)';
        this.style.boxShadow = '0 15px 40px rgba(255,122,24,0.3)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = '';
        this.style.boxShadow = '';
    });
});

// Scroll Progress Indicator
const createProgressBar = () => {
    const progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #ff7a18, #ff9f45);
        width: 0%;
        z-index: 1001;
        transition: width 0.3s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
};

createProgressBar();

// Enhanced Nav Background on Scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(11, 13, 16, 0.95)';
        nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
    } else {
        nav.style.background = 'rgba(11, 13, 16, 0.92)';
        nav.style.boxShadow = 'none';
    }
});

// Text Animation on Hero Section
const heroTitle = document.querySelector('.hero h1');
if (heroTitle && !heroTitle.dataset.animated) {
    // We already have AOS-style animation via Intersection Observer or data-aos
    // Typewriter effect on a complex headline with spans can be messy
    // Let's instead ensure it's visible if the observer fails
    heroTitle.style.opacity = '1';
    heroTitle.dataset.animated = 'true';
}

// Tooltip Effect
const createTooltip = (element, text) => {
    element.addEventListener('mouseenter', function(e) {
        const tooltip = document.createElement('div');
        tooltip.style.cssText = `
            position: absolute;
            background: #ff7a18;
            color: #0b0d10;
            padding: 0.5rem 1rem;
            border-radius: 6px;
            font-size: 0.85rem;
            font-weight: 600;
            white-space: nowrap;
            pointer-events: none;
            z-index: 1000;
            animation: tooltipFade 0.3s ease-out;
        `;
        tooltip.innerText = text;
        
        const rect = this.getBoundingClientRect();
        tooltip.style.left = (rect.left + rect.width / 2) + 'px';
        tooltip.style.top = (rect.top - 40) + 'px';
        tooltip.style.transform = 'translateX(-50%)';
        
        document.body.appendChild(tooltip);
        
        this.addEventListener('mouseleave', () => {
            tooltip.remove();
        });
    });
};

// Add tooltips to social links
document.querySelectorAll('.social-links a').forEach(link => {
    const text = link.innerText;
    createTooltip(link, `Visit my ${text}`);
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu if open
        const navLinks = document.querySelector('.nav-links');
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    }
});

// Performance: Lazy Load Images
if ('IntersectionObserver' in window) {
    const imgObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imgObserver.observe(img);
    });
}

// Add CSS Animation Keyframes Dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes tooltipFade {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);


// ===================================
// CREATIVE CONTACT MODAL POP-UPS
// ===================================

const contactData = {
    email: {
        icon: '📧',
        title: 'Email',
        infoText: 'Send me your thoughts, ideas, or just say hi!',
        value: 'parmararyan342@gmail.com',
        actionText: 'Want to reach out directly?',
        actionLink: 'mailto:parmararyan342@gmail.com',
        actionText2: 'Send Email'
    },
    phone: {
        icon: '📱',
        title: 'Phone',
        infoText: 'Give me a call or send a message anytime!',
        value: '+91 9054512995',
        actionText: 'Ready to talk?',
        actionLink: 'tel:+919054512995',
        actionText2: 'Call Now'
    },
    linkedin: {
        icon: '💼',
        title: 'LinkedIn',
        infoText: 'Connect with me professionally on LinkedIn',
        value: 'linkedin.com/in/your-profile',
        actionText: 'Let\'s connect professionally',
        actionLink: 'https://www.linkedin.com/in/aryanpar/',
        actionText2: 'Visit LinkedIn'
    },
    github: {
        icon: '💻',
        title: 'GitHub',
        infoText: 'Check out my projects and code on GitHub',
        value: 'github.com/Aryanpar',
        actionText: 'Explore my repositories',
        actionLink: 'https://github.com/Aryanpar',
        actionText2: 'View GitHub'
    }
};

// Contact Card Click Handler
document.querySelectorAll('.contact-card-creative').forEach(card => {
    card.addEventListener('click', function() {
        const contactType = this.getAttribute('data-contact');
        openContactModal(contactType);
    });
});

// Open Contact Modal
function openContactModal(type) {
    const data = contactData[type];
    const modal = document.getElementById('contactModal');
    
    if (!data) return;
    
    // Update modal content
    modal.querySelector('.modal-icon').textContent = data.icon;
    modal.querySelector('.modal-title').textContent = data.title;
    modal.querySelector('.info-text').textContent = data.infoText;
    modal.querySelector('.copy-input').value = data.value;
    modal.querySelector('.action-text').textContent = data.actionText;
    modal.querySelector('.action-link').href = data.actionLink;
    modal.querySelector('.action-link').textContent = data.actionText2 + ' →';
    
    // Show modal with animation
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Reset copy button
    const copyBtn = modal.querySelector('.copy-btn');
    copyBtn.textContent = 'Copy';
    copyBtn.classList.remove('copied');
}

// Close Modal
function closeContactModal() {
    const modal = document.getElementById('contactModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close button
const closeBtn = document.querySelector('.modal-close');
if (closeBtn) {
    closeBtn.addEventListener('click', closeContactModal);
}

// Close on backdrop click
const backdrop = document.querySelector('.modal-backdrop');
if (backdrop) {
    backdrop.addEventListener('click', closeContactModal);
}

// Close on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeContactModal();
    }
});

// Copy to Clipboard
const copyBtn = document.querySelector('.copy-btn');
if (copyBtn) {
    copyBtn.addEventListener('click', function() {
        const copyInput = document.querySelector('.copy-input');
        copyInput.select();
        document.execCommand('copy');
        
        // Show feedback
        this.textContent = '✓ Copied!';
        this.classList.add('copied');
        
        // Reset after 2 seconds
        setTimeout(() => {
            this.textContent = 'Copy';
            this.classList.remove('copied');
        }, 2000);
    });
}

// Contact Card Keyboard Support
document.querySelectorAll('.contact-card-creative').forEach(card => {
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    
    card.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const contactType = this.getAttribute('data-contact');
            openContactModal(contactType);
        }
    });
});

// Creative Messages
const messages = [
    "Let's build something amazing together! 🚀",
    "Your next great project is just a message away ✨",
    "Connect with me and let's create! 💡",
    "Every connection leads to new possibilities 🌟",
    "Let's turn your ideas into reality 🎯"
];

// Console Message
console.log('%c🚀 Built by Aryan Parmar', 'font-size: 20px; color: #ff7a18; font-weight: bold;');
console.log('%cFlutter Developer | UI/UX Designer | Full-Stack Developer', 'font-size: 14px; color: #b0b3b8;');
console.log('%cGitHub: github.com/Aryanpar', 'font-size: 12px; color: #7a7d81;');
