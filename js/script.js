
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');

    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            navbar.style.transition = 'box-shadow 0.3s ease';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });

    
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
});


document.addEventListener('DOMContentLoaded', function() {
    const newsletterForm = document.querySelector('.newsletter-form');
    const emailInput = document.querySelector('.newsletter-input');
    const submitBtn = document.querySelector('.newsletter-btn');

    
    submitBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const email = emailInput.value.trim();

        if (validateEmail(email)) {
            alert('Thank you for subscribing!');
            emailInput.value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });

    
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});


document.addEventListener('DOMContentLoaded', () => {
    const heroText = document.querySelector('.text-content');
    const heroImg = document.querySelector('.hero-image');
    const registerBtn = document.getElementById('registerBtn');

    
    const fadeIn = (element, delay = 0) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, delay);
    };

    fadeIn(heroText, 200);
    fadeIn(heroImg, 500);

    
    registerBtn.addEventListener('click', () => {
        
        console.log('Registration flow initiated');
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const logoWrapper = document.querySelector('.logo-wrapper');
    
    const observerOptions = {
        threshold: 0.2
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

    
    logoWrapper.style.opacity = '0';
    logoWrapper.style.transform = 'translateY(20px)';
    logoWrapper.style.transition = 'all 0.8s ease-out';

    observer.observe(logoWrapper);
});


document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.community-card');

    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 150);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const imageElement = document.querySelector('.reveal-image');

    const observerOptions = {
        threshold: 0.2 
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                
                entry.target.classList.add('active');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    if (imageElement) {
        scrollObserver.observe(imageElement);
    }
});


document.addEventListener('DOMContentLoaded', () => {
    const statsSection = document.querySelector('.stats-section');
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; 

    const startCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText.replace(/,/g, '');
                
                
                const inc = target / speed;

                if (count < target) {
                    const newValue = Math.ceil(count + inc);
                    
                    counter.innerText = newValue.toLocaleString();
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target.toLocaleString();
                }
            };
            updateCount();
        });
    };

    
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            startCounters();
            observer.unobserve(statsSection);
        }
    }, { threshold: 0.4 });

    observer.observe(statsSection);
});


document.addEventListener('DOMContentLoaded', () => {
    const statsSection = document.querySelector('.achievements-section');
    const counters = document.querySelectorAll('.stat-number');
    let activated = false;

    
    const startCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const increment = target / 100; 

            const updateCount = () => {
                const count = +counter.innerText.replace(/,/g, '');
                if (count < target) {
                    const newValue = Math.ceil(count + increment);
                    counter.innerText = newValue.toLocaleString();
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target.toLocaleString();
                }
            };
            updateCount();
        });
    };

    
    window.addEventListener('scroll', () => {
        if (window.scrollY > (statsSection.offsetTop - window.innerHeight + 100) && !activated) {
            startCounters();
            activated = true;
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const logos = document.querySelectorAll('.mini-logo');
    const ctaLink = document.querySelector('.meet-customers-link');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                
                logos.forEach((logo, index) => {
                    setTimeout(() => {
                        logo.style.opacity = '0.7';
                        logo.style.transform = 'translateY(0)';
                    }, index * 100);
                });
                
                ctaLink.style.opacity = '1';
                ctaLink.style.transform = 'translateX(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    
    logos.forEach(logo => {
        logo.style.opacity = '0';
        logo.style.transform = 'translateY(10px)';
        logo.style.transition = 'all 0.5s ease-out';
    });
    
    if (ctaLink) {
        ctaLink.style.opacity = '0';
        ctaLink.style.transform = 'translateX(-20px)';
        ctaLink.style.transition = 'all 0.6s ease-out 0.5s';
        observer.observe(document.querySelector('.testimonial-section'));
    }
});





document.addEventListener('DOMContentLoaded', () => {
    const blogModal = document.getElementById('blogModal');
    
    if (blogModal) {
        blogModal.addEventListener('show.bs.modal', (event) => {
            
            const button = event.relatedTarget;
            
            
            const title = button.getAttribute('data-title');
            
            
            const modalTitle = blogModal.querySelector('#modalTitle');
            const modalBody = blogModal.querySelector('#modalBody');

            modalTitle.textContent = title;
            modalBody.innerHTML = `
                <p>Detailed insights regarding <strong>${title}</strong> are presented here.</p>
                <p>Nexcent provides the tools to grow your community effectively while maintaining 
                high standards of safeguarding and membership management.</p>
            `;
        });
    }
});