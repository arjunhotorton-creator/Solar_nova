// Sunova Landing Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileMenu();
    initSmoothScroll();
    initFAQ();
    initScrollAnimations();
    initNavbarScroll();
    initCounterAnimations();
});

// Mobile Menu Toggle
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            
            // Create mobile menu if it doesn't exist
            let mobileNav = document.querySelector('.mobile-nav');
            
            if (!mobileNav) {
                mobileNav = document.createElement('div');
                mobileNav.className = 'mobile-nav';
                mobileNav.innerHTML = `
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#solutions">Solar</a></li>
                        <li><a href="#analytics">Panels</a></li>
                        <li><a href="#impact">Saving</a></li>
                        <li><a href="#contact" class="btn btn-primary">Contact us</a></li>
                    </ul>
                `;
                document.querySelector('.navbar').appendChild(mobileNav);
                
                // Add styles for mobile nav
                const style = document.createElement('style');
                style.textContent = `
                    .mobile-nav {
                        position: absolute;
                        top: 72px;
                        left: 0;
                        right: 0;
                        background: white;
                        padding: 24px;
                        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                        transform: translateY(-100%);
                        opacity: 0;
                        visibility: hidden;
                        transition: all 0.3s ease;
                    }
                    .mobile-nav.active {
                        transform: translateY(0);
                        opacity: 1;
                        visibility: visible;
                    }
                    .mobile-nav ul {
                        list-style: none;
                        padding: 0;
                        margin: 0;
                    }
                    .mobile-nav li {
                        margin-bottom: 16px;
                    }
                    .mobile-nav a {
                        display: block;
                        padding: 12px 16px;
                        text-decoration: none;
                        color: #1a1a1a;
                        font-weight: 500;
                        border-radius: 8px;
                        transition: all 0.3s ease;
                    }
                    .mobile-nav a:hover {
                        background: #f3f4f6;
                        color: #22c55e;
                    }
                    .mobile-menu-btn.active span:nth-child(1) {
                        transform: rotate(45deg) translate(5px, 5px);
                    }
                    .mobile-menu-btn.active span:nth-child(2) {
                        opacity: 0;
                    }
                    .mobile-menu-btn.active span:nth-child(3) {
                        transform: rotate(-45deg) translate(5px, -5px);
                    }
                `;
                document.head.appendChild(style);
            }
            
            mobileNav.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on links
        document.addEventListener('click', function(e) {
            if (e.target.matches('.mobile-nav a')) {
                const mobileNav = document.querySelector('.mobile-nav');
                const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
                if (mobileNav) mobileNav.classList.remove('active');
                if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
            }
        });
    }
}

// Smooth Scroll for Navigation Links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// FAQ Accordion
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all other items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
    
    // Open first FAQ by default
    if (faqItems.length > 0) {
        faqItems[0].classList.add('active');
    }
}

// Scroll Animations with Intersection Observer
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.solution-card, .testimonial-card, .stat-card-large, .impact-card, .faq-item'
    );
    
    // Add initial styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-on-scroll {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .animate-on-scroll.animated {
            opacity: 1;
            transform: translateY(0);
        }
        .solution-card:nth-child(2) { transition-delay: 0.1s; }
        .solution-card:nth-child(3) { transition-delay: 0.2s; }
        .testimonial-card:nth-child(2) { transition-delay: 0.1s; }
        .testimonial-card:nth-child(3) { transition-delay: 0.2s; }
    `;
    document.head.appendChild(style);
    
    animatedElements.forEach(el => {
        el.classList.add('animate-on-scroll');
    });
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Navbar Background on Scroll
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.05)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.9)';
            navbar.style.boxShadow = 'none';
        }
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
        
        lastScroll = currentScroll;
    });
}

// Update Active Navigation Link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Counter Animation for Statistics
function initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-value, .stat-value-lg, .impact-value, .card-value');
    
    const animateCounter = (el) => {
        const text = el.textContent;
        const hasPrefix = text.startsWith('$') || text.startsWith('+');
        const hasSuffix = text.endsWith('k') || text.endsWith('m') || text.endsWith('%');
        
        let prefix = '';
        let suffix = '';
        let numStr = text;
        
        if (hasPrefix) {
            prefix = text.charAt(0);
            numStr = text.substring(1);
        }
        
        if (hasSuffix) {
            suffix = numStr.slice(-1);
            numStr = numStr.slice(0, -1);
        }
        
        const target = parseFloat(numStr);
        if (isNaN(target)) return;
        
        let current = 0;
        const increment = target / 50;
        const duration = 1500;
        const stepTime = duration / 50;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                el.textContent = prefix + current.toFixed(1) + suffix;
                setTimeout(updateCounter, stepTime);
            } else {
                el.textContent = text;
            }
        };
        
        el.textContent = prefix + '0' + suffix;
        updateCounter();
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// Parallax Effect for Hero Section (subtle)
window.addEventListener('scroll', function() {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;
    
    if (hero && scrolled < window.innerHeight) {
        const heroVisual = document.querySelector('.hero-visual');
        if (heroVisual) {
            heroVisual.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    }
});

// Add hover effect to solution cards
document.querySelectorAll('.solution-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Animate bars on scroll
const barChart = document.querySelector('.bar-chart');
if (barChart) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.bar').forEach((bar, index) => {
                    setTimeout(() => {
                        bar.style.transform = 'scaleY(1)';
                        bar.style.opacity = '1';
                    }, index * 100);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    // Set initial state
    barChart.querySelectorAll('.bar').forEach(bar => {
        bar.style.transform = 'scaleY(0)';
        bar.style.transformOrigin = 'bottom';
        bar.style.opacity = '0';
        bar.style.transition = 'transform 0.5s ease, opacity 0.5s ease';
    });
    
    observer.observe(barChart);
}

// Button ripple effect
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.cssText = `
            position: absolute;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
            width: 100px;
            height: 100px;
            left: ${x - 50}px;
            top: ${y - 50}px;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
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
