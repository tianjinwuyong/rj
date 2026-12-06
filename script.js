// Theme toggle functionality
const themeToggle = document.getElementById('themeToggle');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');

// Check for saved theme preference or use system preference
const currentTheme = localStorage.getItem('theme');
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (currentTheme === 'dark' || (!currentTheme && systemPrefersDark)) {
    document.documentElement.setAttribute('data-theme', 'dark');
}

// Theme toggle event
themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    
    if (isDark) {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
    
    // Rotate the icon
    themeToggle.classList.toggle('theme-toggle--active');
});

// Mobile menu toggle
mobileMenuBtn.addEventListener('click', () => {
    const nav = document.querySelector('.nav');
    const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true' || false;
    
    mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
    
    if (!isExpanded) {
        nav.classList.add('nav--open');
        document.body.style.overflow = 'hidden';
    } else {
        nav.classList.remove('nav--open');
        document.body.style.overflow = '';
    }
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    const nav = document.querySelector('.nav');
    const isNavOpen = nav.classList.contains('nav--open');
    
    if (isNavOpen && !e.target.closest('.nav') && !e.target.closest('.mobile-menu-btn')) {
        nav.classList.remove('nav--open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
});

// Signup form submission
const signupForm = document.getElementById('signupForm');
const emailInput = document.getElementById('email');

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = emailInput.value;
    
    if (!email) {
        return;
    }
    
    // Show success message
    const btn = signupForm.querySelector('.btn');
    const originalText = btn.textContent;
    btn.textContent = 'Starting your free trial...';
    btn.disabled = true;
    
    setTimeout(() => {
        btn.textContent = 'Trial Started! ✓';
        btn.style.background = '#10b981';
        btn.style.transform = 'scale(1.05)';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.disabled = false;
            btn.style.background = '';
            btn.style.transform = '';
            emailInput.value = '';
        }, 2000);
    }, 1000);
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections with animation classes
document.querySelectorAll('.section-title, .feature-card, .step, .benefit-item').forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Smooth scroll for navigation links
document.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
            
            // Close mobile menu
            const nav = document.querySelector('.nav');
            nav.classList.remove('nav--open');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });
});

// Window resize handling
window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
        const nav = document.querySelector('.nav');
        nav.classList.remove('nav--open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
});

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const nav = document.querySelector('.nav');
        if (nav.classList.contains('nav--open')) {
            nav.classList.remove('nav--open');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    }
});

// Preload the device mockup image for smoother rendering
document.addEventListener('DOMContentLoaded', () => {
    // Add loaded class to body for CSS transitions
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// Analytics placeholder (to be replaced with actual analytics)
const analytics = {
    track: (event, data) => {
        console.log('Analytics:', event, data);
        // In production, this would send to your analytics service
    },
    
    trackClick: (element, event) => {
        analytics.track('click', {
            element: element.tagName,
            id: element.id,
            classes: element.className,
            event: event
        });
    }
};

// Add click tracking to buttons
document.querySelectorAll('.btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        analytics.trackClick(btn, 'landing-page');
    });
});

// Performance monitoring
const perfObserver = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
        if (entry.entryType === 'largest-contentful-paint') {
            analytics.track('LCP', { time: entry.startTime });
        }
    }
});
perfObserver.observe({ entryTypes: ['largest-contentful-paint'] });