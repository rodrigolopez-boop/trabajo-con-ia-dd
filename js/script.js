document.addEventListener('DOMContentLoaded', function() {
    const modeSwitch = document.getElementById('mode-switch');
    const body = document.body;
    const profileDay = document.getElementById('profile-picture-day');
    const profileNight = document.getElementById('profile-picture-night');
    const contactBtn = document.getElementById('contact-btn');
    const contactModal = document.getElementById('contact-modal');
    const closeModal = document.querySelector('.close-modal');
    const contactForm = document.getElementById('contact-form');
    const skillLevels = document.querySelectorAll('.skill-level');
    const notificationContainer = document.getElementById('notification-container');
    const navLinks = document.querySelectorAll('.nav-link');
    const contentSections = document.querySelectorAll('.content-section');
    const confirmLogout = document.getElementById('confirm-logout');
    const cancelLogout = document.getElementById('cancel-logout');
    const themeSelect = document.getElementById('theme');

    let isNightMode = false;
    particlesJS('particles-js', {
        particles: {
            number: {
                value: 80,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: "#ffffff"
            },
            shape: {
                type: "circle",
                stroke: {
                    width: 0,
                    color: "#000000"
                }
            },
            opacity: {
                value: 0.5,
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    opacity_min: 0.1,
                    sync: false
                }
            },
            size: {
                value: 3,
                random: true,
                anim: {
                    enable: true,
                    speed: 2,
                    size_min: 0.1,
                    sync: false
                }
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: "#ffffff",
                opacity: 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 1,
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false,
                attract: {
                    enable: false,
                    rotateX: 600,
                    rotateY: 1200
                }
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: {
                    enable: true,
                    mode: "grab"
                },
                onclick: {
                    enable: true,
                    mode: "push"
                },
                resize: true
            },
            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 1
                    }
                },
                push: {
                    particles_nb: 4
                }
            }
        },
        retina_detect: true
    });
    function toggleMode() {
        isNightMode = !isNightMode;
        
        if (isNightMode) {
            body.classList.add('night-mode');
            modeSwitch.innerHTML = '<i class="fas fa-sun"></i><span>Daylight Mode</span>';
            profileDay.classList.add('hidden');
            profileNight.classList.remove('hidden');
            updateParticles('#232526');
            showNotification('Midnight mode activated', 'success');
        } else {
            body.classList.remove('night-mode');
            modeSwitch.innerHTML = '<i class="fas fa-moon"></i><span>Midnight Mode</span>';
            profileDay.classList.remove('hidden');
            profileNight.classList.add('hidden');
            updateParticles('#6e8efb');
            showNotification('Daylight mode activated', 'success');
        }
    }

    function updateParticles(color) {
        if (window.pJSDom && window.pJSDom[0] && window.pJSDom[0].pJS) {
            window.pJSDom[0].pJS.particles.color.value = color;
            window.pJSDom[0].pJS.particles.line_linked.color = color;
            window.pJSDom[0].pJS.fn.particlesRefresh();
        }
    }

    function showContactModal() {
        contactModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        showNotification('Contact form opened', 'info');
    }
    
    function hideContactModal() {
        contactModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    function handleContactForm(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        showNotification(`Thanks ${name}! Your message has been sent.`, 'success');
        hideContactModal();
        contactForm.reset();
    }

    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        
        let icon = 'fas fa-info-circle';
        if (type === 'success') icon = 'fas fa-check-circle';
        if (type === 'warning') icon = 'fas fa-exclamation-triangle';
        if (type === 'error') icon = 'fas fa-exclamation-circle';
        
        notification.innerHTML = `
            <i class="${icon}"></i>
            <span>${message}</span>
        `;
        
        notificationContainer.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notificationContainer.contains(notification)) {
                    notificationContainer.removeChild(notification);
                }
            }, 300);
        }, 4000);
    }
    
    function animateSkillBars() {
        skillLevels.forEach(skill => {
            const level = skill.getAttribute('data-level');
            skill.style.width = '0%';
            
            setTimeout(() => {
                skill.style.width = `${level}%`;
            }, 500);
        });
    }
    
    function apply3DEffect() {
        const profileCard = document.querySelector('.profile-card');
        
        profileCard.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const angleX = (y - centerY) / 40;
            const angleY = (centerX - x) / 40;
            
            this.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale3d(1.01, 1.01, 1.01)`;
        });
        
        profileCard.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    }
    
    function changeContentSection(sectionId) {
        navLinks.forEach(link => link.classList.remove('active'));
        contentSections.forEach(section => section.classList.remove('active'));
        
        document.querySelector(`.nav-link[data-section="${sectionId}"]`).classList.add('active');
        document.getElementById(`${sectionId}-section`).classList.add('active');
        
        if (sectionId === 'profile') {
            showNotification('Profile details loaded', 'info');
        } else if (sectionId === 'settings') {
            showNotification('Settings panel opened', 'info');
        } else if (sectionId === 'home') {
            showNotification('Home view activated', 'info');
        }
    }
    
    function initAnimations() {
        animateSkillBars();
        apply3DEffect();
        
        const animatedElements = document.querySelectorAll('.profile-header, .stats, .nav-links, .content-sections, .action-buttons');
        
        animatedElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, 300 + (index * 100));
        });
        
        setTimeout(() => {
            showNotification('Welcome to your interactive profile!', 'info');
        }, 1000);
        
        setTimeout(() => {
            showNotification('You have a new connection request', 'info');
        }, 3000);
    }
    
    function handleThemeChange() {
        const theme = themeSelect.value;
        
        if (theme === 'Dark') {
            if (!isNightMode) toggleMode();
        } else if (theme === 'Light') {
            if (isNightMode) toggleMode();
        } else {
            // Auto - basado en la preferencia del sistema
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                if (!isNightMode) toggleMode();
            } else {
                if (isNightMode) toggleMode();
            }
        }
        
        showNotification(`Theme changed to ${theme}`, 'success');
    }
    
    modeSwitch.addEventListener('click', toggleMode);
    contactBtn.addEventListener('click', showContactModal);
    closeModal.addEventListener('click', hideContactModal);
    contactForm.addEventListener('submit', handleContactForm);
    confirmLogout.addEventListener('click', function() {
        showNotification('You have been logged out successfully', 'success');
        changeContentSection('home');
    });
    cancelLogout.addEventListener('click', function() {
        changeContentSection('home');
        showNotification('Logout cancelled', 'info');
    });
    themeSelect.addEventListener('change', handleThemeChange);
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            changeContentSection(sectionId);
        });
    });
    
    contactModal.addEventListener('click', function(e) {
        if (e.target === contactModal) {
            hideContactModal();
        }
    });
    
    if (window.matchMedia) {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        
        if (mediaQuery.matches && !isNightMode) {
            toggleMode();
        }
        
        mediaQuery.addEventListener('change', (e) => {
            if (themeSelect.value === 'Auto') {
                if (e.matches && !isNightMode) {
                    toggleMode();
                } else if (!e.matches && isNightMode) {
                    toggleMode();
                }
            }
        });
    }
    initAnimations();
});