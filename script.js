// DOM Elements
const loading = document.getElementById('loading');
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const hamburger = document.querySelector('.hamburger');
const navLinksContainer = document.querySelector('.nav-links');
const typingText = document.getElementById('typing-text');
const scrollToTopBtn = document.getElementById('scrollToTop');
const sections = document.querySelectorAll('section');

// Typing Animation
const textArray = [
    "BTech IT Student",
    "DevOps Enthusiast",
    "MERN Stack Developer",
    "Problem Solver"
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
    const currentText = textArray[textIndex];
    
    if (isDeleting) {
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(typeWriter, 2000); // Pause at end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % textArray.length;
        setTimeout(typeWriter, 500); // Pause before next word
    } else {
        setTimeout(typeWriter, isDeleting ? 100 : 150);
    }
}

// Smooth Scrolling
function smoothScroll(target) {
    const element = document.querySelector(target);
    const headerOffset = 70;
    const elementPosition = element.offsetTop;
    const offsetPosition = elementPosition - headerOffset;

    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
}

// Navbar Scroll Effect
function handleScroll() {
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.9)';
        navbar.style.boxShadow = 'none';
    }
    
    // Show/hide scroll to top button
    if (window.scrollY > 300) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
    
    // Fade in sections on scroll
    sections.forEach(section => {
        const sectionTop = section.offsetTop - window.innerHeight + 100;
        if (window.scrollY > sectionTop) {
            section.classList.add('fade-in');
        }
    });
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    navLinksContainer.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Scroll to Top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Form Submission with EmailJS
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(e.target);
    const templateParams = {
        from_name: formData.get('name'), // Assuming input name="name"
        from_email: formData.get('email'), // Assuming input name="email"
        message: formData.get('message'), // Assuming textarea name="message"
        to_name: 'Saurabh Tripathi'
    };
    
    // Replace with your EmailJS IDs
    const serviceID = 'service_pe4h0tk';
    const templateID = 'template_ei632ib';
    const publicKey = 'LSepgMhuhML8tOj0h';
    
    emailjs.send(serviceID, templateID, templateParams, publicKey)
        .then(function(response) {
            alert('Thank you for your message! I\'ll get back to you soon.');
            e.target.reset();
        }, function(error) {
            alert('Oops! Something went wrong. Please try again later.');
            console.error('EmailJS error:', error);
        });
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Hide loading animation
    setTimeout(() => {
        loading.style.opacity = '0';
        setTimeout(() => {
            loading.style.display = 'none';
        }, 500);
    }, 1500);
    
    // Start typing animation
    setTimeout(typeWriter, 1000);
    
    // Navbar links smooth scroll
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            smoothScroll(target);
            
            // Close mobile menu if open
            if (navLinksContainer.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });
    
    // Hamburger menu
    hamburger.addEventListener('click', toggleMobileMenu);
    
    // Scroll to top button
    scrollToTopBtn.addEventListener('click', scrollToTop);
    
    // Contact form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Initial check for sections in view
    handleScroll();
});

// Window scroll event
window.addEventListener('scroll', handleScroll);

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    if (!navbar.contains(e.target) && navLinksContainer.classList.contains('active')) {
        toggleMobileMenu();
    }
});