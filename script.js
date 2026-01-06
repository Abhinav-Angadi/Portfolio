// ===== Loading Screen =====
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        loadingScreen.style.visibility = 'hidden';
        
        // Animate in body content
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
            animateElementsOnLoad();
        }, 100);
    }, 1000);
});

function animateElementsOnLoad() {
    // Animate header elements
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(-20px)';
        item.style.transition = `all 0.5s ease ${index * 100}ms`;
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 100 + index * 100);
    });

    // Animate hero content
    const heroElements = document.querySelectorAll('.home-title, .home-subtitle, .cta-buttons');
    heroElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.8s ease ${index * 200 + 300}ms`;
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 500 + index * 200);
    });

    // Animate profile image
    const profileImage = document.querySelector('.profile-image');
    profileImage.style.opacity = '0';
    profileImage.style.transform = 'scale(0.8) rotate(-10deg)';
    profileImage.style.transition = 'all 1s ease 0.5s';
    
    setTimeout(() => {
        profileImage.style.opacity = '1';
        profileImage.style.transform = 'scale(1) rotate(0)';
    }, 800);
}

// ===== Mobile Navigation Toggle =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ===== Enhanced Smooth Scrolling =====
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            // Close mobile menu if open
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
            
            // Smooth scroll with easing
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Header Scroll Effect =====
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add/remove shadow based on scroll
    if (currentScroll > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.05)';
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(5px)';
    }
    
    // Hide/show header on scroll
    if (currentScroll > lastScroll && currentScroll > 100) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
    updateActiveSection();
});

// ===== Active Navigation Link Highlighting =====
const sections = document.querySelectorAll('section[id]');

function updateActiveSection() {
    const scrollY = window.pageYOffset;
    const headerHeight = header.offsetHeight;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - headerHeight - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                    
                    // Add active animation
                    link.style.transform = 'scale(1.1)';
                    setTimeout(() => {
                        link.style.transform = 'scale(1)';
                    }, 300);
                }
            });
        }
    });
}

// ===== Animate Skill Bars on Scroll =====
const skillBars = document.querySelectorAll('.skill-progress');
const skillsSection = document.getElementById('skills');

function animateSkillBars() {
    skillBars.forEach((bar, index) => {
        const width = bar.style.width;
        bar.style.width = '0';
        
        // Store original width
        bar.dataset.width = width;
        
        setTimeout(() => {
            bar.style.transition = 'width 1.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            bar.style.width = width;
            
            // Add completion animation
            setTimeout(() => {
                bar.style.boxShadow = '0 0 20px rgba(79, 70, 229, 0.3)';
                setTimeout(() => {
                    bar.style.boxShadow = 'none';
                }, 300);
            }, 100);
        }, index * 200);
    });
}

let skillsAnimated = false;

// ===== Enhanced Intersection Observer =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            const delay = (index % 3) * 100;
            
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
                
                // Add specific animations
                if (entry.target.classList.contains('skill-progress') && !skillsAnimated) {
                    animateSkillBars();
                    skillsAnimated = true;
                }
                
                if (entry.target.classList.contains('project-card')) {
                    entry.target.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`;
                }
            }, delay);
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.learning-item, .assignment-card, .project-card, .skill-category, .about-card, .contact-item')
    .forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px) scale(0.95)';
        observer.observe(el);
    });

// Observe skill bars specifically
skillBars.forEach(bar => {
    bar.style.opacity = '0';
    bar.style.transform = 'scaleX(0)';
    observer.observe(bar);
});

// ===== Form Submission Handler =====
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    const formInputs = contactForm.querySelectorAll('input, textarea');
    
    // Add focus effects
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.style.transform = 'translateY(-2px)';
        });
        
        input.addEventListener('blur', () => {
            input.parentElement.style.transform = 'translateY(0)';
        });
        
        input.addEventListener('input', (e) => {
            if (e.target.value) {
                e.target.style.borderColor = 'var(--primary-color)';
            } else {
                e.target.style.borderColor = '#e2e8f0';
            }
        });
    });
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Enhanced validation
        let isValid = true;
        formInputs.forEach(input => {
            if (!input.value.trim()) {
                // Shake animation for invalid fields
                input.style.animation = 'shake 0.5s ease-in-out';
                isValid = false;
                
                setTimeout(() => {
                    input.style.animation = '';
                }, 500);
            }
        });
        
        if (isValid) {
            // Success animation
            contactForm.style.animation = 'pulse 0.6s ease-in-out';
            
            setTimeout(() => {
                contactForm.style.animation = '';
                
                // Show success message
                showSuccessMessage();
                contactForm.reset();
            }, 600);
        }
    });
}

function showSuccessMessage() {
    // Create success message element
    const successMsg = document.createElement('div');
    successMsg.className = 'success-message';
    successMsg.innerHTML = `
        <div class="success-icon">
            <i class="fas fa-check-circle"></i>
        </div>
        <div class="success-text">
            <h4>Message Sent!</h4>
            <p>Thank you for your message. I will get back to you soon.</p>
        </div>
    `;
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .success-message {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) scale(0);
            background: white;
            padding: 2rem;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            display: flex;
            align-items: center;
            gap: 1.5rem;
            z-index: 10000;
            animation: popIn 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
            max-width: 400px;
            width: 90%;
        }
        
        .success-icon {
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, #4CAF50, #8BC34A);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2rem;
            color: white;
            flex-shrink: 0;
        }
        
        .success-text h4 {
            margin: 0 0 0.5rem 0;
            color: #1e293b;
        }
        
        .success-text p {
            margin: 0;
            color: #64748b;
            line-height: 1.6;
        }
        
        @keyframes popIn {
            0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
            70% { transform: translate(-50%, -50%) scale(1.1); }
            100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(successMsg);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        successMsg.style.animation = 'popOut 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards';
        
        // Add popOut animation
        const popOutStyle = document.createElement('style');
        popOutStyle.textContent = `
            @keyframes popOut {
                0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
                100% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
            }
        `;
        document.head.appendChild(popOutStyle);
        
        setTimeout(() => {
            document.body.removeChild(successMsg);
        }, 400);
    }, 3000);
}

// ===== Scroll Progress Indicator =====
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
});

// ===== Scroll to Top Button =====
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.className = 'scroll-top-btn';
document.body.appendChild(scrollTopBtn);

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.visibility = 'visible';
        scrollTopBtn.style.transform = 'translateY(0)';
    } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.visibility = 'hidden';
        scrollTopBtn.style.transform = 'translateY(20px)';
    }
});

// ===== Parallax Effect =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const homeSection = document.querySelector('.home');
    
    if (homeSection) {
        const rate = scrolled * -0.5;
        homeSection.style.backgroundPosition = `center ${rate}px`;
    }
});

// ===== Mouse Move Effects =====
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.project-card, .learning-item, .assignment-card');
    
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Only apply effect when mouse is near the card
        if (x > -50 && x < rect.width + 50 && y > -50 && y < rect.height + 50) {
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const angleX = (y - centerY) * 0.01;
            const angleY = (centerX - x) * 0.01;
            
            card.style.transform = `
                perspective(1000px)
                rotateX(${angleX}deg)
                rotateY(${angleY}deg)
                translateZ(10px)
            `;
            
            // Add glow effect
            const glow = card.querySelector('.glow') || (() => {
                const glowEl = document.createElement('div');
                glowEl.className = 'glow';
                glowEl.style.cssText = `
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: radial-gradient(circle at ${x}px ${y}px, rgba(79, 70, 229, 0.1), transparent 50%);
                    pointer-events: none;
                    z-index: -1;
                    border-radius: inherit;
                `;
                card.style.position = 'relative';
                card.appendChild(glowEl);
                return glowEl;
            })();
            
            glow.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(79, 70, 229, 0.15), transparent 50%)`;
        } else {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        }
    });
});

// ===== Typing Effect for Title (Optional) =====
function typeWriter() {
    const title = document.querySelector('.home-title');
    if (!title) return;
    
    const text = title.textContent;
    title.textContent = '';
    let i = 0;
    
    function type() {
        if (i < text.length) {
            title.textContent += text.charAt(i);
            i++;
            setTimeout(type, 50);
        }
    }
    
    // Start typing after page load
    setTimeout(type, 1000);
}

// Uncomment to enable typing effect
// window.addEventListener('load', typeWriter);

// ===== Initialize everything =====
document.addEventListener('DOMContentLoaded', () => {
    // Add initial styles for scroll progress
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0;
        height: 3px;
        background: var(--gradient-primary);
        z-index: 1001;
        transition: width 0.1s ease;
    `;
    
    // Add styles for scroll to top button
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--gradient-primary);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.25rem;
        box-shadow: var(--shadow);
        transition: all 0.3s ease;
        z-index: 999;
        opacity: 0;
        visibility: hidden;
        transform: translateY(20px);
    `;
    
    // Hover effects for scroll to top button
    scrollTopBtn.addEventListener('mouseenter', () => {
        scrollTopBtn.style.transform = 'translateY(-5px) scale(1.1)';
        scrollTopBtn.style.boxShadow = 'var(--shadow-xl)';
    });
    
    scrollTopBtn.addEventListener('mouseleave', () => {
        scrollTopBtn.style.transform = 'translateY(0) scale(1)';
        scrollTopBtn.style.boxShadow = 'var(--shadow)';
    });
});