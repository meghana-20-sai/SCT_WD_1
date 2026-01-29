const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const menuToggle = document.getElementById('menuToggle');
const backToTop = document.getElementById('backToTop');
const scrollProgress = document.getElementById('scrollProgress');
const dropdowns = document.querySelectorAll('.dropdown');
const notificationBar = document.getElementById('notificationBar');
const closeNotification = document.getElementById('closeNotification');
const themeToggle = document.getElementById('themeToggle');
const scrollDown = document.getElementById('scrollDown');
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const newsletterForm = document.getElementById('newsletterForm');
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const sliderContainer = document.getElementById('sliderContainer');
const sliderDots = document.querySelectorAll('.slider-dot');
let currentSlide = 0;
const statNumbers = document.querySelectorAll('.stat-number');
function setActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight; 
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    }); 
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}
closeNotification.addEventListener('click', () => {
    notificationBar.style.display = 'none';
    navbar.classList.remove('with-notification');
    document.querySelector('.hero').classList.remove('with-notification');
});
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    scrollProgress.style.width = `${scrolled}%`;
    if (window.innerWidth <= 992) {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
        dropdowns.forEach(dropdown => dropdown.classList.remove('active'));
    }
    animateStats();
    setActiveNavLink();
});
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('active');
});
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 992) {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
            dropdowns.forEach(dropdown => dropdown.classList.remove('active'));
        }
    });
});
dropdowns.forEach(dropdown => {
    const dropdownLink = dropdown.querySelector('a');  
    dropdownLink.addEventListener('click', (e) => {
        if (window.innerWidth <= 992) {
            e.preventDefault();
            e.stopPropagation();
            // Close other dropdowns
            dropdowns.forEach(otherDropdown => {
                if (otherDropdown !== dropdown) {
                    otherDropdown.classList.remove('active');
                }
            });
            dropdown.classList.toggle('active');
        }
    });
});
scrollDown.addEventListener('click', () => {
    window.scrollTo({
        top: window.innerHeight,
        behavior: 'smooth'
    });
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();    
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;     
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
        }
    });
});
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});
document.querySelectorAll('.value-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});
searchButton.addEventListener('click', () => {
    if (searchInput.value.trim()) {
        showToast(`Searching for: "${searchInput.value}"`);
        searchInput.value = '';
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        searchButton.click();
    }
});
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const icon = themeToggle.querySelector('i');
    
    if (document.body.classList.contains('dark-mode')) {
        icon.className = 'fas fa-sun';
        showToast('Dark mode activated');
    } else {
        icon.className = 'fas fa-moon';
        showToast('Light mode activated');
    }
});
function showSlide(index) {
    sliderContainer.style.transform = `translateX(-${index * 100}%)`;
    sliderDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    
    currentSlide = index;
}
sliderDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
    });
});
setInterval(() => {
    currentSlide = (currentSlide + 1) % sliderDots.length;
    showSlide(currentSlide);
}, 5000);
function animateStats() {
    statNumbers.forEach(stat => {
        const rect = stat.getBoundingClientRect();
        const isInView = rect.top >= 0 && rect.bottom <= window.innerHeight;  
        if (isInView && !stat.hasAttribute('data-animated')) {
            const target = parseInt(stat.getAttribute('data-count'));
            const duration = 2000; 
            const step = target / (duration / 16); 
            let current = 0;     
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    stat.textContent = target;
                    clearInterval(timer);
                    stat.setAttribute('data-animated', 'true');
                } else {
                    stat.textContent = Math.floor(current);
                }
            }, 16);
        }
    });
}
window.addEventListener('load', animateStats);
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input').value;
    newsletterForm.querySelector('button').textContent = 'Subscribing...';
    newsletterForm.querySelector('button').disabled = true;   
    setTimeout(() => {
        showToast(`Thank you for subscribing with: ${email}`);
        newsletterForm.reset();
        newsletterForm.querySelector('button').textContent = 'Subscribe';
        newsletterForm.querySelector('button').disabled = false;
    }, 1500);
});
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const service = document.getElementById('service').value;
    const submitBtn = contactForm.querySelector('.submit-btn');
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        showToast(`Thank you ${name}! We'll contact you at ${email} about ${service || 'your inquiry'} shortly.`);
        contactForm.reset();
        submitBtn.textContent = 'Send Message';
        submitBtn.disabled = false;
    }, 2000);
});
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');   
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
window.addEventListener('DOMContentLoaded', () => {
    setActiveNavLink();
    if (localStorage.getItem('notificationClosed')) {
        notificationBar.style.display = 'none';
    } else {
        navbar.classList.add('with-notification');
        document.querySelector('.hero').classList.add('with-notification');
    }
    closeNotification.addEventListener('click', () => {
        localStorage.setItem('notificationClosed', 'true');
    });
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        themeToggle.querySelector('i').className = 'fas fa-sun';
    }
    themeToggle.addEventListener('click', () => {
        localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
    });
}); 