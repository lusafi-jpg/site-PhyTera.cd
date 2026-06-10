document.addEventListener('DOMContentLoaded', () => {

    const scrollContainer = document.getElementById('scrollContainer');

    // Horizontal Scroll with Mouse Wheel (Only applied if desktop size)
    window.addEventListener('wheel', (evt) => {
        if (window.innerWidth > 1024) {
            evt.preventDefault();
            scrollContainer.scrollLeft += evt.deltaY * 3; // Multiplier for speed
        }
    }, { passive: false });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // Active link highlighting & Smooth scroll navigation
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('a[href^="#"]');

    // Smooth navigation for horizontal and vertical
    navItems.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');

            // Allow empty anchors like # to act as safe clickers without scrolling to top
            if (!targetId || targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                if (window.innerWidth > 1024) {
                    // For Horizontal
                    targetElement.scrollIntoView({ behavior: 'smooth', inline: 'start' });
                } else {
                    // For Vertical
                    const headerOffset = 80;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Update active link on scroll
    const updateActiveLink = () => {
        let current = '';
        if (window.innerWidth > 1024) {
            sections.forEach(section => {
                const sectionLeft = section.offsetLeft;
                const sectionWidth = section.clientWidth;
                if (scrollContainer.scrollLeft >= (sectionLeft - sectionWidth / 3)) {
                    current = section.getAttribute('id');
                }
            });
        } else {
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (window.pageYOffset >= (sectionTop - sectionHeight / 3)) {
                    current = section.getAttribute('id');
                }
            });
        }

        document.querySelectorAll('.nav-links a').forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    };

    if (window.innerWidth > 1024) {
        scrollContainer.addEventListener('scroll', updateActiveLink);
    } else {
        window.addEventListener('scroll', updateActiveLink);
    }

    // Number Counter Animation
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const animateCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target;
                }
            };

            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    updateCount();
                    observer.disconnect();
                }
            }, {
                threshold: 0.5,
                root: window.innerWidth > 1024 ? scrollContainer : null
            });

            observer.observe(counter);
        });
    };

    animateCounters();

    // Form Submission Handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Envoi en cours...';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerHTML = '<i class="fa-solid fa-check"></i> Message envoyé !';
                btn.style.backgroundColor = '#027A48';
                setTimeout(() => {
                    contactForm.reset();
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                    btn.style.backgroundColor = '';
                }, 3000);
            }, 1500);
        });
    }

    // Simple scroll reveal
    const revealElements = document.querySelectorAll('.about-card, .split-content, .step, .blog-card');
    revealElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.6s ease-out";
    });

    const revealOnScroll = () => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            // Visible if it's within the viewport (both X and Y directions)
            if (
                rect.top < window.innerHeight - 50 &&
                rect.left < window.innerWidth - 100
            ) {
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
            }
        });
    };

    if (window.innerWidth > 1024) {
        scrollContainer.addEventListener('scroll', revealOnScroll);
    } else {
        window.addEventListener('scroll', revealOnScroll);
    }

    // Initial check
    setTimeout(revealOnScroll, 100);
});
