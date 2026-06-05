document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       PAGE INITIALIZATION & HERO TRIGGERS
       ========================================================================= */
    // Trigger hero animations by adding .loaded class to body
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.body.classList.add('loaded');
        }, 100);
    });

    /* ==========================================================================
       NAVIGATION & STICKY HEADER
       ========================================================================== */
    const header = document.querySelector('.header');
    const hamburger = document.querySelector('.hamburger');
    const mobileDrawer = document.querySelector('.mobile-drawer');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    // Toggle navigation background opacity on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            header.style.backgroundColor = 'var(--color-white)';
            header.style.boxShadow = 'var(--shadow-sm)';
            header.style.padding = '5px 0';
        } else {
            header.style.backgroundColor = 'var(--color-glass-bg)';
            header.style.boxShadow = 'none';
            header.style.padding = '0';
        }
    });

    // Mobile Hamburger Menu toggle
    const toggleMenu = () => {
        hamburger.classList.toggle('open');
        mobileDrawer.classList.toggle('open');
        document.body.style.overflow = mobileDrawer.classList.contains('open') ? 'hidden' : '';
    };

    hamburger.addEventListener('click', toggleMenu);

    // Close menu drawer on link click
    drawerLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileDrawer.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    /* ==========================================================================
       SCROLL OBSERVER & ANIMATION ACTIVATION
       ========================================================================== */
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-links a');

    // Trigger state flags to avoid running counting scripts repeatedly
    let skillsAnimated = false;
    let statsAnimated = false;

    // IntersectionObserver configuration
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.10 // Trigger when 10% of section is visible
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetId = entry.target.getAttribute('id');
                
                // Add visible class to section to trigger CSS entrance animations
                entry.target.classList.add('visible');

                // Update navigation links highlight
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${targetId}`) {
                        link.classList.add('active');
                    }
                });

                // Trigger skills progress count-up
                if (targetId === 'skills' && !skillsAnimated) {
                    animateSkills();
                    skillsAnimated = true;
                }

                // Trigger achievements counter count-up
                if (targetId === 'achievements' && !statsAnimated) {
                    animateStats();
                    statsAnimated = true;
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    const revealVisibleSections = () => {
        sections.forEach(section => {
            if (section.classList.contains('visible')) return;

            const rect = section.getBoundingClientRect();
            const isInView = rect.top < window.innerHeight * 0.9 && rect.bottom > 0;

            if (!isInView) return;

            section.classList.add('visible');

            const targetId = section.getAttribute('id');
            if (targetId === 'skills' && !skillsAnimated) {
                animateSkills();
                skillsAnimated = true;
            }

            if (targetId === 'achievements' && !statsAnimated) {
                animateStats();
                statsAnimated = true;
            }
        });
    };

    revealVisibleSections();
    window.addEventListener('load', revealVisibleSections);
    window.addEventListener('resize', revealVisibleSections);

    // Sub-items trigger observer (for individual scrolling project cards or achievements)
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.project-item, .achievement-card').forEach(card => {
        cardObserver.observe(card);
    });

    /* ==========================================================================
       SKILLS PROGRESS BARS & COUNT-UP
       ========================================================================== */
    const animateSkills = () => {
        const categories = document.querySelectorAll('.skills-category-card');
        
        categories.forEach((card, cardIndex) => {
            const delay = cardIndex * 150; // matches CSS stagger delay
            
            setTimeout(() => {
                const skillItems = card.querySelectorAll('.skill-item');
                skillItems.forEach(item => {
                    const percentageElement = item.querySelector('.skill-percentage');
                    const progressFill = item.querySelector('.progress-bar-fill');
                    const targetVal = parseInt(percentageElement.getAttribute('data-target'), 10) || 0;
                    
                    // Set filling bar width
                    progressFill.style.width = `${targetVal}%`;

                    // Percentage count-up numbers in sync with bar fill
                    let count = 0;
                    const duration = 1000; // 1s total count time
                    const stepTime = Math.max(Math.floor(duration / targetVal), 8);
                    
                    const timer = setInterval(() => {
                        count++;
                        percentageElement.textContent = `${count}%`;
                        if (count >= targetVal) {
                            clearInterval(timer);
                            percentageElement.textContent = `${targetVal}%`; // lock target
                        }
                    }, stepTime);
                });
            }, delay + 100); // Trigger exactly as card becomes visible
        });
    };

    /* ==========================================================================
       ACHIEVEMENTS STATS COUNTERS
       ========================================================================== */
    const animateStats = () => {
        const statCounters = document.querySelectorAll('.stat-num');
        
        statCounters.forEach(counter => {
            const targetVal = parseInt(counter.getAttribute('data-target'));
            let count = 0;
            const duration = 1400; // 1.4s total time
            const stepTime = Math.max(Math.floor(duration / targetVal), 30);
            
            const timer = setInterval(() => {
                count++;
                counter.textContent = count;
                if (count >= targetVal) {
                    clearInterval(timer);
                    counter.textContent = targetVal; // lock target
                }
            }, stepTime);
        });
    };

    /* ==========================================================================
       CERTIFICATIONS CURSOR-TILT EFFECT (3D TILT)
       ========================================================================== */
    const certCards = document.querySelectorAll('.cert-card');

    certCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const mouseX = e.clientX - rect.left; // Mouse X inside card
            const mouseY = e.clientY - rect.top;  // Mouse Y inside card
            
            // Get center coordinates of the card
            const cardCenterX = rect.width / 2;
            const cardCenterY = rect.height / 2;
            
            // Calculate distance of cursor from card center (-1 to 1)
            const deltaX = (mouseX - cardCenterX) / cardCenterX;
            const deltaY = (mouseY - cardCenterY) / cardCenterY;
            
            // Tilt settings (max 4 degrees tilt)
            const tiltMax = 4.5;
            const tiltX = -(deltaY * tiltMax).toFixed(2);
            const tiltY = (deltaX * tiltMax).toFixed(2);
            
            // Apply 3D transform skew
            card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        // Reset orientation on mouse leave
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            card.style.transition = 'transform 0.5s ease';
        });

        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none'; // disable transitions while hovering to avoid lag
        });
    });

    /* ==========================================================================
       CERTIFICATE IMAGE ZOOM LIGHT-BOX MODAL
       ========================================================================== */
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-img');
    const modalCaption = document.getElementById('modal-caption');
    const closeBtn = document.querySelector('.modal-close');
    const zoomIcons = document.querySelectorAll('.cert-zoom-overlay');

    zoomIcons.forEach(icon => {
        icon.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = icon.closest('.cert-card');
            const img = card.querySelector('.cert-img');
            const title = card.querySelector('.cert-title').textContent;
            
            modal.style.display = 'block';
            setTimeout(() => {
                modal.classList.add('show');
            }, 10);
            
            modalImg.src = img.src;
            modalCaption.textContent = title;
            document.body.style.overflow = 'hidden'; // block page scroll
        });
    });

    // Close Modal actions
    const closeModal = () => {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = ''; // restore scrolling
        }, 300);
    };

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target === modalImg) {
            closeModal();
        }
    });

    // Handle Escape key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });

    /* ==========================================================================
       NOTIFICATION TOAST MODULE
       ========================================================================== */
    const toast = document.getElementById('toast');
    const toastMessage = toast.querySelector('.toast-message');

    const showToast = (message) => {
        toastMessage.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    };

    /* ==========================================================================
       CONTACT FORM SUBMISSION Redirection
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Grab inputs
        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const subject = document.getElementById('contact-subject').value.trim();
        const message = document.getElementById('contact-message').value.trim();

        if (!name || !email || !subject || !message) {
            showToast("Please fill in all details.");
            return;
        }

        // Show premium feedback Toast
        showToast("Generating your message draft...");

        // Format Mailto hyperlink
        const emailTo = "areebamumtaz786786@gmail.com";
        const emailSubject = encodeURIComponent(`Portfolio Inquiry: ${subject}`);
        const emailBody = encodeURIComponent(
            `Hi Areeba,\n\n${message}\n\nSincerely,\n${name}\nContact Email: ${email}`
        );
        
        const mailtoLink = `mailto:${emailTo}?subject=${emailSubject}&body=${emailBody}`;

        // Redirect after a micro-animation delay
        setTimeout(() => {
            window.location.href = mailtoLink;
            showToast("Redirecting to your mail client!");
            contactForm.reset();
        }, 1200);
    });

});
