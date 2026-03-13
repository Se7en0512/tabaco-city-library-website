// Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scroll function
function scrollTo(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// FAQ Toggle
function toggleFAQ(button) {
    const faqQuestion = button;
    const faqAnswer = faqQuestion.nextElementSibling;
    
    // Close other FAQs
    document.querySelectorAll('.faq-question').forEach(q => {
        if (q !== faqQuestion) {
            q.classList.remove('active');
            q.nextElementSibling.classList.remove('active');
        }
    });
    
    // Toggle current FAQ
    faqQuestion.classList.toggle('active');
    faqAnswer.classList.toggle('active');
}

// Form Handlers
function handleLibraryCardForm(event) {
    event.preventDefault();
    const formData = {
        fullname: document.getElementById('fullname').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value
    };
    
    console.log('Library Card Application:', formData);
    alert('Thank you for applying! Your application has been submitted. We will contact you within 2-3 business days.');
    event.target.reset();
}

function handleContactForm(event) {
    event.preventDefault();
    const formData = {
        name: document.getElementById('contact-name').value,
        email: document.getElementById('contact-email').value,
        subject: document.getElementById('contact-subject').value,
        message: document.getElementById('contact-message').value
    };
    
    console.log('Contact Form:', formData);
    alert('Thank you for your message! We will get back to you as soon as possible.');
    event.target.reset();
}

function handleNewsletterSignup(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    console.log('Newsletter Signup:', email);
    alert('Thank you for subscribing! Check your email for confirmation.');
    event.target.reset();
}

// Language Toggle (Basic implementation)
const langBtn = document.getElementById('langBtn');
if (langBtn) {
    langBtn.addEventListener('click', () => {
        // This would typically switch between English and Filipino
        // For now, just show a message
        alert('Language switching feature coming soon!');
    });
}

// Add active class to nav links based on scroll position
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - 200)) {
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

// Lazy loading for images (if needed)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                imageObserver.unobserve(entry.target);
            }
        });
    });
    
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Initialize AOS-like animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .stat-card, .program-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Print friendly styles
window.addEventListener('beforeprint', () => {
    document.body.style.backgroundColor = 'white';
});

// Console message
console.log('%cTCLIC - Tabaco City Library & Information Center', 'font-size: 16px; font-weight: bold; color: #1e5a96;');
console.log('%cWelcome! This website was created with ❤️ for the Tabaco City Community', 'font-size: 12px; color: #27ae60;');