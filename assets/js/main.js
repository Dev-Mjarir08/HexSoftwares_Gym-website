
const loadingScreen = document.getElementById('loading-screen');
const progressBar = document.getElementById('scroll-progress');
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navAnchors = document.querySelectorAll('.nav-link');
const backToTop = document.getElementById('backToTop');
const sliderTrack = document.getElementById('sliderTrack');
const dots = document.querySelectorAll('.dot');

window.addEventListener('load', () => {
    setTimeout(() => {
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.visibility = 'hidden';
            }, 500);
        }
    }, 800);
});

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    
    if (progressBar) {
        progressBar.style.width = scrollPercent + '%';
    }


    if (navbar) {
        navbar.classList.toggle('scrolled', scrollTop > 50);
    }

    if (backToTop) {
        backToTop.classList.toggle('active', scrollTop > 400);
    }
});


if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const isOpen = navLinks.classList.contains('active');
        const icon = hamburger.querySelector('i');
        if (icon) {
            icon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        }
    });
}


navAnchors.forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks) {
            navLinks.classList.remove('active');
        }
        if (hamburger) {
            const icon = hamburger.querySelector('i');
            if (icon) {
                icon.className = 'fa-solid fa-bars';
            }
        }
    });
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});


const sections = document.querySelectorAll('section, header');
const onScrollSpy = () => {
    let current = '';
    const scrollY = window.scrollY;
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });
    navAnchors.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
};
window.addEventListener('scroll', onScrollSpy);


const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


const statsSection = document.querySelector('.hero-stats');
const counters = document.querySelectorAll('.stat-number[data-target]');
let counted = false;

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !counted) {
            counted = true;
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;

                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };
                updateCounter();
            });
        }
    });
}, { threshold: 0.5 });

if (statsSection) counterObserver.observe(statsSection);


const words = ["Fitness", "Strength", "Health", "Confidence", "Power"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById('typingText');

function typeEffect() {
    if (!typingElement) return;
    
    const currentWord = words[wordIndex];
    if (isDeleting) {
        typingElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 100 : 200;
    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500;
    }
    setTimeout(typeEffect, typeSpeed);
}
document.addEventListener('DOMContentLoaded', typeEffect);


let currentSlide = 0;
const totalSlides = 3;
let slideInterval;

function showSlide(index) {
    if (sliderTrack) {
        sliderTrack.style.transform = `translateX(-${index * 100}%)`;
    }
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    currentSlide = index;
}

function nextSlide() {
    showSlide((currentSlide + 1) % totalSlides);
}

function startSlider() {
    slideInterval = setInterval(nextSlide, 5000);
}

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        clearInterval(slideInterval);
        showSlide(parseInt(dot.dataset.index));
        startSlider();
    });
});

if (dots.length > 0) {
    startSlider();
}

const bmiHeight = document.getElementById('bmiHeight');
const bmiWeight = document.getElementById('bmiWeight');
const bmiResultBox = document.getElementById('bmiResult');
const bmiValueEl = document.getElementById('bmiValue');
const bmiCategoryEl = document.getElementById('bmiCategory');
const scaleSegments = document.querySelectorAll('.scale-segment');

function calculateBMI() {
    if (!bmiHeight || !bmiWeight || !bmiResultBox || !bmiValueEl || !bmiCategoryEl) return;
    
    const h = parseFloat(bmiHeight.value);
    const w = parseFloat(bmiWeight.value);
    if (!h || !w || h <= 0 || w <= 0) {
        bmiResultBox.classList.remove('active');
        return;
    }

    const bmi = (w / ((h / 100) ** 2)).toFixed(1);
    bmiValueEl.textContent = bmi;
    bmiResultBox.classList.add('active');

    let category = '';
    let color = '';
    let activeIndex = 0;

    if (bmi < 18.5) {
        category = 'Underweight';
        color = '#3498db';
        activeIndex = 0;
    } else if (bmi >= 18.5 && bmi < 25) {
        category = 'Normal';
        color = '#2ecc71';
        activeIndex = 1;
    } else if (bmi >= 25 && bmi < 30) {
        category = 'Overweight';
        color = '#f39c12';
        activeIndex = 2;
    } else {
        category = 'Obese';
        color = '#e74c3c';
        activeIndex = 3;
    }

    bmiCategoryEl.textContent = category;
    bmiCategoryEl.style.color = color;
    bmiValueEl.style.color = color;

    scaleSegments.forEach((seg, idx) => {
        seg.style.background = idx === activeIndex ? color : 'rgba(255,255,255,0.1)';
        seg.classList.toggle('active', idx === activeIndex);
        seg.style.color = color;
    });
}

if (bmiHeight && bmiWeight) {
    bmiHeight.addEventListener('input', calculateBMI);
    bmiWeight.addEventListener('input', calculateBMI);
}


const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!formMessage) return;
        
        formMessage.className = 'form-message';

        const name = document.getElementById('name') ? document.getElementById('name').value.trim() : '';
        const email = document.getElementById('email') ? document.getElementById('email').value.trim() : '';
        const phone = document.getElementById('phone') ? document.getElementById('phone').value.trim() : '';
        const message = document.getElementById('message') ? document.getElementById('message').value.trim() : '';

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;

        // Reset visual errors first
        const inputs = [
            document.getElementById('name'),
            document.getElementById('email'),
            document.getElementById('phone'),
            document.getElementById('message')
        ];
        inputs.forEach(input => {
            if (input) input.style.borderColor = 'rgba(255, 255, 255, 0.08)';
        });

        if (name.length < 2) {
            formMessage.textContent = 'Please enter a valid name (at least 2 characters).';
            formMessage.classList.add('error');
            const nameEl = document.getElementById('name');
            if (nameEl) nameEl.style.borderColor = 'var(--primary)';
            return;
        }
        if (!emailRegex.test(email)) {
            formMessage.textContent = 'Please enter a valid email address.';
            formMessage.classList.add('error');
            const emailEl = document.getElementById('email');
            if (emailEl) emailEl.style.borderColor = 'var(--primary)';
            return;
        }
        if (!phoneRegex.test(phone)) {
            formMessage.textContent = 'Please enter a valid phone number.';
            formMessage.classList.add('error');
            const phoneEl = document.getElementById('phone');
            if (phoneEl) phoneEl.style.borderColor = 'var(--primary)';
            return;
        }
        if (message.length < 10) {
            formMessage.textContent = 'Message must be at least 10 characters long.';
            formMessage.classList.add('error');
            const messageEl = document.getElementById('message');
            if (messageEl) messageEl.style.borderColor = 'var(--primary)';
            return;
        }

        // Success
        formMessage.textContent = 'Thank you! Your message has been sent successfully. We will contact you shortly.';
        formMessage.classList.add('success');
        contactForm.reset();
    });
}
