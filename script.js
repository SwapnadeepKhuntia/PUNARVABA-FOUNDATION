// ===================================
// MOBILE MENU TOGGLE
// ===================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger) {
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
}

// ===================================
// CLOSE MENU WHEN CLICKING OUTSIDE
// ===================================

document.addEventListener('click', function(event) {
    if (navMenu && hamburger && 
        !navMenu.contains(event.target) && 
        !hamburger.contains(event.target) &&
        navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
    }
});

// ===================================
// GALLERY FILTER FUNCTIONALITY
// ===================================

function filterGallery(category) {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    // Update active button
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter items
    galleryItems.forEach(item => {
        if (category === 'all') {
            item.style.display = 'block';
        } else {
            item.style.display = item.dataset.category === category ? 'block' : 'none';
        }
    });
}

// ===================================
// SCROLL TO FORM
// ===================================

function scrollToForm(formType) {
    const form = document.getElementById('formType') || document.getElementById('involveForm');
    if (form) {
        form.scrollIntoView({ behavior: 'smooth' });
        if (document.getElementById('formType')) {
            document.getElementById('formType').value = formType;
        }
    }
}

// ===================================
// DONATION AMOUNT SELECTION
// ===================================

function selectAmount(amount) {
    const amountInput = document.getElementById('amount');
    if (amountInput) {
        if (amount === 'custom') {
            amountInput.focus();
            amountInput.value = '';
        } else {
            amountInput.value = amount;
        }
        amountInput.scrollIntoView({ behavior: 'smooth' });
    }
}

// ===================================
// PAYMENT GATEWAY REDIRECT
// ===================================

function goToPaymentGateway() {
    alert('Redirecting to payment gateway...');
    // Replace with actual payment gateway URL
    // window.location.href = 'https://payment-gateway.com';
}

// ===================================
// FORM SUBMISSIONS
// ===================================

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value,
            newsletter: document.getElementById('newsletter').checked
        };

        console.log('Contact Form Data:', formData);
        
        // Show success message
        showNotification('Thank you for your message! We will get back to you soon.', 'success');
        contactForm.reset();
    });
}

// Get Involved Form Submission
const involveForm = document.getElementById('involveForm');
if (involveForm) {
    involveForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            formType: document.getElementById('formType').value,
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            city: document.getElementById('city').value,
            skills: document.getElementById('skills').value,
            message: document.getElementById('message').value,
            terms: document.getElementById('terms').checked
        };

        console.log('Get Involved Form Data:', formData);
        
        showNotification('Thank you for your interest! We will contact you shortly.', 'success');
        involveForm.reset();
    });
}

// Donation Form Submission
const donationForm = document.getElementById('donationForm');
if (donationForm) {
    donationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            donationType: document.getElementById('donationType').value,
            amount: document.getElementById('amount').value,
            fund: document.querySelector('input[name="fund"]:checked').value,
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            city: document.getElementById('city').value,
            paymentMethod: document.getElementById('paymentMethod').value,
            anonymous: document.getElementById('anonymous').checked,
            receipt: document.getElementById('receipt').checked,
            updates: document.getElementById('updates').checked
        };

        console.log('Donation Form Data:', formData);
        
        showNotification('Thank you for your donation! Proceeding to payment...', 'success');
        // In a real application, you would redirect to payment gateway here
        // goToPaymentGateway();
    });
}

// ===================================
// NOTIFICATION SYSTEM
// ===================================

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#43e97b' : type === 'error' ? '#f5576c' : '#667eea'};
        color: white;
        padding: 20px 30px;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        max-width: 400px;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(500px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(500px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Remove notification after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// ===================================
// SET ACTIVE NAV LINK
// ===================================

function setActiveNav() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    navLinks.forEach(link => {
        link.classList.remove('active');
        
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Call on page load
document.addEventListener('DOMContentLoaded', setActiveNav);

// ===================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===================================
// PARALLAX EFFECT
// ===================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPosition = `0 ${scrolled * 0.5}px`;
    }
});

// ===================================
// COUNTER ANIMATION
// ===================================

const counters = document.querySelectorAll('.stat-card h3');
const speed = 200; // Lower is faster

const startCounter = (element) => {
    const target = parseInt(element.textContent);
    if (isNaN(target)) return;

    element.textContent = '0';
    let current = 0;

    const increment = target / speed;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 10);
};

// Start counters when they come into view
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((elements) => {
    elements.forEach(element => {
        if (element.isIntersecting) {
            startCounter(element.target);
            observer.unobserve(element.target);
        }
    });
}, observerOptions);

counters.forEach(counter => {
    observer.observe(counter);
});

// ===================================
// ANIMATE ELEMENTS ON SCROLL
// ===================================

const animateOnScroll = () => {
    const cards = document.querySelectorAll('.card, .program-card, .team-member, .mvv-card, .faq-item');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((elements) => {
        elements.forEach((element, index) => {
            if (element.isIntersecting) {
                element.target.style.animation = `slideInUp 0.6s ease ${index * 0.1}s both`;
                observer.unobserve(element.target);
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        card.style.opacity = '0';
        observer.observe(card);
    });
};

document.addEventListener('DOMContentLoaded', animateOnScroll);

// ===================================
// FORM VALIDATION
// ===================================

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
    return re.test(phone.replace(/\s/g, ''));
}

// Add real-time validation
const emailInputs = document.querySelectorAll('input[type="email"]');
const phoneInputs = document.querySelectorAll('input[type="tel"]');

emailInputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (this.value && !validateEmail(this.value)) {
            this.style.borderColor = '#f5576c';
            this.style.boxShadow = '0 0 0 3px rgba(245, 87, 108, 0.1)';
        } else {
            this.style.borderColor = '#e2e8f0';
            this.style.boxShadow = 'none';
        }
    });
});

phoneInputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (this.value && !validatePhone(this.value)) {
            this.style.borderColor = '#f5576c';
            this.style.boxShadow = '0 0 0 3px rgba(245, 87, 108, 0.1)';
        } else {
            this.style.borderColor = '#e2e8f0';
            this.style.boxShadow = 'none';
        }
    });
});

// ===================================
// TOOLTIP FUNCTIONALITY
// ===================================

const tooltips = document.querySelectorAll('[data-tooltip]');
tooltips.forEach(element => {
    element.addEventListener('mouseenter', function() {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = this.getAttribute('data-tooltip');
        tooltip.style.cssText = `
            position: absolute;
            background: #1a202c;
            color: white;
            padding: 8px 12px;
            border-radius: 5px;
            font-size: 0.85rem;
            white-space: nowrap;
            z-index: 1000;
            pointer-events: none;
        `;
        
        document.body.appendChild(tooltip);
        
        const rect = this.getBoundingClientRect();
        tooltip.style.top = (rect.top - tooltip.offsetHeight - 10) + 'px';
        tooltip.style.left = (rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + 'px';
    });

    element.addEventListener('mouseleave', function() {
        const tooltips = document.querySelectorAll('.tooltip');
        tooltips.forEach(t => t.remove());
    });
});

// ===================================
// LAZY LOADING IMAGES
// ===================================

if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ===================================
// ADD STYLES FOR ANIMATIONS
// ===================================

const style = document.createElement('style');
style.textContent = `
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

    .tooltip {
        animation: tooltipFadeIn 0.2s ease;
    }

    @keyframes tooltipFadeIn {
        from {
            opacity: 0;
            transform: translateY(-5px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    input[type="text"]:valid,
    input[type="email"]:valid,
    input[type="tel"]:valid {
        border-color: #43e97b !important;
    }
`;

document.head.appendChild(style);

// ===================================
// INITIALIZE ON PAGE LOAD
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('NGO Website loaded successfully!');
    setActiveNav();
    animateOnScroll();
});
