// Initialize Particles.js
document.addEventListener('DOMContentLoaded', function() {
    // Particles.js Configuration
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
                value: "#64ffda"
            },
            shape: {
                type: "circle",
                stroke: {
                    width: 0,
                    color: "#000000"
                }
            },
            opacity: {
                value: 0.3,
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
                color: "#64ffda",
                opacity: 0.2,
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
                        opacity: 0.5
                    }
                },
                push: {
                    particles_nb: 4
                }
            }
        },
        retina_detect: true
    });

    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Check for saved theme or prefer-color-scheme
    const savedTheme = localStorage.getItem('theme') || 
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    
    if (savedTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        themeIcon.className = 'fas fa-sun';
    }
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'light') {
            document.documentElement.removeAttribute('data-theme');
            themeIcon.className = 'fas fa-moon';
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            themeIcon.className = 'fas fa-sun';
            localStorage.setItem('theme', 'light');
        }
    });

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.innerHTML = navLinks.classList.contains('active') ? 
            '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
    });

    // Smooth scrolling for anchor links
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
            }
        });
    });

    // Animate skill bars on scroll
    const skillBars = document.querySelectorAll('.skill-progress');
    
    function animateSkillBars() {
        skillBars.forEach(bar => {
            const rect = bar.getBoundingClientRect();
            const isVisible = (rect.top <= window.innerHeight * 0.8);
            
            if (isVisible && !bar.classList.contains('animated')) {
                const width = bar.getAttribute('data-width');
                bar.style.width = width + '%';
                bar.classList.add('animated');
            }
        });
    }
    
    window.addEventListener('scroll', animateSkillBars);
    animateSkillBars(); // Run once on load

    // Portfolio Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            
            portfolioItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Timeline Animation
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    function animateTimeline() {
        timelineItems.forEach(item => {
            const rect = item.getBoundingClientRect();
            const isVisible = (rect.top <= window.innerHeight * 0.8);
            
            if (isVisible) {
                item.classList.add('visible');
            }
        });
    }
    
    window.addEventListener('scroll', animateTimeline);
    animateTimeline(); // Run once on load

    // Testimonial Slider
    const testimonials = document.querySelectorAll('.testimonial');
    const prevBtn = document.querySelector('.testimonial-prev');
    const nextBtn = document.querySelector('.testimonial-next');
    let currentTestimonial = 0;
    
    function showTestimonial(index) {
        testimonials.forEach(testimonial => {
            testimonial.classList.remove('active');
        });
        
        testimonials[index].classList.add('active');
        currentTestimonial = index;
    }
    
    prevBtn.addEventListener('click', () => {
        let index = currentTestimonial - 1;
        if (index < 0) index = testimonials.length - 1;
        showTestimonial(index);
    });
    
    nextBtn.addEventListener('click', () => {
        let index = currentTestimonial + 1;
        if (index >= testimonials.length) index = 0;
        showTestimonial(index);
    });
    
    // Auto rotate testimonials
    setInterval(() => {
        let index = currentTestimonial + 1;
        if (index >= testimonials.length) index = 0;
        showTestimonial(index);
    }, 5000);

    // Project Modal
    const modal = document.getElementById('projectModal');
    const viewButtons = document.querySelectorAll('.view-btn');
    const closeModal = document.querySelector('.modal-close');
    
    // Project data
    const projects = {
        1: {
            title: "BYTEVERSE1.0 - Hackathon - Dept. pf CSE, CTGI",
            category: "Video Editing & Shooting",
            description: "A showcasing of hackathon, events, and student experiences at CT Institute. Used multi-camera editing techniques to create a cohesive narrative that captures the essence of campus culture.",
            role: "Lead Video Editor & Cinematographer",
            technologies: "Adobe Premiere Pro, Color Grading, Multi-cam Editing, Sound Design",
            achievements: "Successfully captured the campus spirit through cinematic, received positive feedback from faculty and students alike."
        },
        2: {
            title: "ByteVerse Hackathon Promo",
            category: "Promotional Video",
            description: "Created an engaging promotional video for the ByteVerse Hackathon 2025, featuring fast-paced editing, motion graphics, and dynamic transitions to build excitement among participants.",
            role: "Video Editor",
            technologies: "Premiere Pro, After Effects (basic), Sound Design, Motion Graphics",
            achievements: "Video helped increase hackathon registration by 30% compared to previous year."
        },
        3: {
            title: "Portfolio Website Development",
            category: "Web Development",
            description: "A fully responsive portfolio website with animated elements, gradient backgrounds, and particle effects showcasing my web development skills alongside video work.",
            role: "Front-end Developer & Designer",
            technologies: "HTML, CSS, JavaScript, Particle.js, GSAP Animations",
            achievements: "Created a visually engaging portfolio that effectively showcases both technical and creative skills."
        },
        4: {
            title: "Local Business Promotional Series",
            category: "Commercial Video Editing",
            description: "A series of short promotional videos for local businesses in Jalandhar, featuring product showcases, customer testimonials, and service demonstrations.",
            role: "Video Editor & Assistant Videographer",
            technologies: "Premiere Pro, Audio Enhancement, Subtitling, Color Correction",
            achievements: "Helped local businesses increase their social media engagement by an average of 45%."
        },
        5: {
            title: "Photography to Cinemagraphs",
            category: "Creative Editing",
            description: "Transformed static photography into living cinemagraphs by adding subtle motion elements, creating engaging visual content for social media that stands out in feeds.",
            role: "Photo/Video Editor",
            technologies: "Premiere Pro, Photoshop, Loop Animation, Masking Techniques",
            achievements: "Created viral content with over 10K combined views on social media platforms."
        }
    };
    
    viewButtons.forEach(button => {
        button.addEventListener('click', () => {
            const projectId = button.getAttribute('data-project');
            const project = projects[projectId];
            
            if (project) {
                document.getElementById('modalBody').innerHTML = `
                    <h2>${project.title}</h2>
                    <p class="modal-category">${project.category}</p>
                    <p class="modal-description">${project.description}</p>
                    <div class="modal-details">
                        <div class="modal-detail">
                            <h4>My Role</h4>
                            <p>${project.role}</p>
                        </div>
                        <div class="modal-detail">
                            <h4>Technologies Used</h4>
                            <p>${project.technologies}</p>
                        </div>
                        <div class="modal-detail">
                            <h4>Key Achievements</h4>
                            <p>${project.achievements}</p>
                        </div>
                    </div>
                `;
                
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Formspree Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const loadingSpinner = submitBtn.querySelector('.loading-spinner');
    const formMessage = document.getElementById('formMessage');

    // Form Validation
    function validateForm() {
        let isValid = true;
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');
        
        // Reset previous errors
        clearErrors();
        
        // Name validation
        if (!name.value.trim()) {
            showError('nameError', 'Please enter your name');
            name.classList.add('error');
            isValid = false;
        } else if (name.value.trim().length < 2) {
            showError('nameError', 'Name must be at least 2 characters');
            name.classList.add('error');
            isValid = false;
        } else {
            name.classList.add('success');
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            showError('emailError', 'Please enter your email');
            email.classList.add('error');
            isValid = false;
        } else if (!emailRegex.test(email.value)) {
            showError('emailError', 'Please enter a valid email address');
            email.classList.add('error');
            isValid = false;
        } else {
            email.classList.add('success');
        }
        
        // Subject validation
        if (!subject.value.trim()) {
            showError('subjectError', 'Please enter a subject');
            subject.classList.add('error');
            isValid = false;
        } else if (subject.value.trim().length < 3) {
            showError('subjectError', 'Subject must be at least 3 characters');
            subject.classList.add('error');
            isValid = false;
        } else {
            subject.classList.add('success');
        }
        
        // Message validation
        if (!message.value.trim()) {
            showError('messageError', 'Please enter your message');
            message.classList.add('error');
            isValid = false;
        } else if (message.value.trim().length < 10) {
            showError('messageError', 'Message must be at least 10 characters');
            message.classList.add('error');
            isValid = false;
        } else {
            message.classList.add('success');
        }
        
        return isValid;
    }

    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }

    function clearErrors() {
        const errorElements = document.querySelectorAll('.error-message');
        const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
        
        errorElements.forEach(element => {
            element.style.display = 'none';
            element.textContent = '';
        });
        
        formInputs.forEach(input => {
            input.classList.remove('error', 'success');
        });
    }

    function showFormMessage(type, message) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        
        // Auto-hide success messages after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }
    }

    // Confetti animation for successful form submission
    function createConfetti() {
        const confettiContainer = document.createElement('div');
        confettiContainer.className = 'confetti-container';
        document.body.appendChild(confettiContainer);
        
        const colors = ['#64ffda', '#0a192f', '#112240', '#ccd6f6'];
        
        for (let i = 0; i < 150; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = `${Math.random() * 100}vw`;
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = `${Math.random() * 10 + 5}px`;
            confetti.style.height = `${Math.random() * 10 + 5}px`;
            confetti.style.animationDelay = `${Math.random() * 2}s`;
            confettiContainer.appendChild(confetti);
        }
        
        confettiContainer.style.display = 'block';
        
        // Remove confetti after animation
        setTimeout(() => {
            confettiContainer.remove();
        }, 5000);
    }

    // Real-time validation
    const formInputs = document.querySelectorAll('#contactForm input, #contactForm textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', validateForm);
        input.addEventListener('input', function() {
            // Clear error when user starts typing
            const errorId = this.id + 'Error';
            const errorElement = document.getElementById(errorId);
            if (errorElement) {
                errorElement.style.display = 'none';
                this.classList.remove('error');
            }
        });
    });

    // Form submission
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            showFormMessage('error', 'Please fix the errors before submitting.');
            return;
        }
        
        // Show loading state
        submitBtn.disabled = true;
        btnText.textContent = 'Sending...';
        loadingSpinner.style.display = 'inline-block';
        
        try {
            // Get form data
            const formData = new FormData(contactForm);
            
            // Send to Formspree
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                // Success
                showFormMessage('success', '🎉 Message sent successfully! I\'ll get back to you soon.');
                contactForm.classList.add('form-complete');
                createConfetti();
                
                // Reset form
                setTimeout(() => {
                    contactForm.reset();
                    clearErrors();
                    contactForm.classList.remove('form-complete');
                }, 2000);
                
                // Log to console (for debugging)
                console.log('Form submitted successfully:', {
                    name: formData.get('name'),
                    email: formData.get('email'),
                    subject: formData.get('subject'),
                    message: formData.get('message')
                });
            } else {
                // Formspree error
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to send message');
            }
        } catch (error) {
            // Network or other error
            console.error('Form submission error:', error);
            showFormMessage('error', `Oops! Something went wrong. Please try again or email me directly at ranveeranand206@gmail.com`);
        } finally {
            // Reset button state
            submitBtn.disabled = false;
            btnText.textContent = 'Send Message';
            loadingSpinner.style.display = 'none';
        }
    });

    // Form reset handler
    contactForm.addEventListener('reset', () => {
        clearErrors();
        showFormMessage('info', 'Form has been reset.');
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 3000);
    });

    // Add floating label effect (optional enhancement)
    function initializeFloatingLabels() {
        const formGroups = document.querySelectorAll('.form-group');
        
        formGroups.forEach(group => {
            const input = group.querySelector('input, textarea');
            if (input && input.placeholder) {
                // Create label
                const label = document.createElement('label');
                label.textContent = input.placeholder;
                label.htmlFor = input.id;
                
                // Clear placeholder
                input.placeholder = '';
                
                // Add classes
                group.classList.add('floating');
                group.appendChild(label);
                
                // Initialize label position
                if (input.value) {
                    label.style.top = '-20px';
                    label.style.fontSize = '0.85rem';
                    label.style.color = 'var(--accent-color)';
                }
                
                // Add events
                input.addEventListener('focus', () => {
                    label.style.top = '-20px';
                    label.style.fontSize = '0.85rem';
                    label.style.color = 'var(--accent-color)';
                });
                
                input.addEventListener('blur', () => {
                    if (!input.value) {
                        label.style.top = '12px';
                        label.style.fontSize = '1rem';
                        label.style.color = 'var(--text-secondary)';
                    }
                });
            }
        });
    }

    // Uncomment to enable floating labels
    // initializeFloatingLabels();

    // Update active nav link based on scroll position
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 150)) {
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

    // Add CSS for modal details
    const style = document.createElement('style');
    style.textContent = `
        .modal-category {
            color: var(--accent-color);
            font-weight: 600;
            margin-bottom: 1.5rem;
        }
        
        .modal-description {
            margin-bottom: 2rem;
            color: var(--text-secondary);
            line-height: 1.8;
        }
        
        .modal-details {
            display: grid;
            gap: 1.5rem;
        }
        
        .modal-detail h4 {
            color: var(--accent-color);
            margin-bottom: 0.5rem;
        }
        
        .modal-detail p {
            color: var(--text-secondary);
            margin: 0;
        }
    `;
    document.head.appendChild(style);

    // Initialize animations
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});
// Update the sphere items with tooltips and links
function initializeSphere() {
    const sphereItems = document.querySelectorAll('.sphere-item i');
    const tooltips = [
        'Video Editing',
        'HTML5',
        'CSS3',
        'Coding',
        'Photography',
        'Film Making',
        'Photo/Video',
        'Web Development',
        'JavaScript',
        'Design',
        'Video Production',
        'Video Cutting'
    ];
    
    sphereItems.forEach((item, index) => {
        // Add tooltip
        item.parentElement.setAttribute('data-tooltip', tooltips[index]);
        
        // Add click functionality
        item.addEventListener('click', () => {
            // Map icons to sections
            const sectionMap = {
                0: '#portfolio', // Video Editing
                1: '#skills',    // HTML5
                2: '#skills',    // CSS3
                3: '#skills',    // Coding
                4: '#portfolio', // Photography
                5: '#portfolio', // Film Making
                6: '#portfolio', // Photo/Video
                7: '#portfolio', // Web Development
                8: '#skills',    // JavaScript
                9: '#portfolio', // Design
                10: '#portfolio', // Video Production
                11: '#portfolio'  // Video Cutting
            };
            
            const targetSection = document.querySelector(sectionMap[index]);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
            
            // Add click animation
            item.style.transform = item.style.transform + ' scale(0.8)';
            setTimeout(() => {
                item.style.transform = item.style.transform.replace(' scale(0.8)', '');
            }, 300);
        });
    });
}

// Add this to the DOMContentLoaded event listener
initializeSphere();

// Add sphere interaction with mouse
function addSphereMouseInteraction() {
    const sphere = document.querySelector('.sphere');
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let rotation = { x: 0, y: 0 };
    
    if (!sphere) return;
    
    sphere.addEventListener('mousedown', (e) => {
        isDragging = true;
        previousMousePosition = {
            x: e.clientX,
            y: e.clientY
        };
        sphere.style.animationPlayState = 'paused';
        sphere.style.cursor = 'grabbing';
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        
        const deltaX = e.clientX - previousMousePosition.x;
        const deltaY = e.clientY - previousMousePosition.y;
        
        rotation.y += deltaX * 0.5;
        rotation.x += deltaY * 0.5;
        
        sphere.style.transform = `rotateY(${rotation.y}deg) rotateX(${rotation.x}deg)`;
        
        previousMousePosition = {
            x: e.clientX,
            y: e.clientY
        };
    });
    
    document.addEventListener('mouseup', () => {
        isDragging = false;
        setTimeout(() => {
            sphere.style.animationPlayState = 'running';
        }, 2000);
        sphere.style.cursor = 'grab';
    });
    
    // Touch events for mobile
    sphere.addEventListener('touchstart', (e) => {
        isDragging = true;
        previousMousePosition = {
            x: e.touches[0].clientX,
            y: e.touches[0].clientY
        };
        sphere.style.animationPlayState = 'paused';
        e.preventDefault();
    });
    
    sphere.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        
        const deltaX = e.touches[0].clientX - previousMousePosition.x;
        const deltaY = e.touches[0].clientY - previousMousePosition.y;
        
        rotation.y += deltaX * 0.5;
        rotation.x += deltaY * 0.5;
        
        sphere.style.transform = `rotateY(${rotation.y}deg) rotateX(${rotation.x}deg)`;
        
        previousMousePosition = {
            x: e.touches[0].clientX,
            y: e.touches[0].clientY
        };
        e.preventDefault();
    });
    
    sphere.addEventListener('touchend', () => {
        isDragging = false;
        setTimeout(() => {
            sphere.style.animationPlayState = 'running';
        }, 2000);
    });
    
    sphere.style.cursor = 'grab';
}

// Call this function in DOMContentLoaded
addSphereMouseInteraction();

// Alternative: Skills Tag Cloud Sphere (Optional - Add if you want another sphere)
function createSkillsSphere() {
    const skillsSphere = document.createElement('div');
    skillsSphere.className = 'skills-sphere';
    
    const skills = [
        { name: 'Adobe Premiere Pro', icon: 'fas fa-video' },
        { name: 'Video Editing', icon: 'fas fa-cut' },
        { name: 'HTML/CSS', icon: 'fab fa-html5' },
        { name: 'C/C++', icon: 'fas fa-code' },
        { name: 'VS Code', icon: 'fas fa-laptop-code' },
        { name: 'Videography', icon: 'fas fa-video' },
        { name: 'Photography', icon: 'fas fa-camera' },
        { name: 'Photo Editing', icon: 'fas fa-edit' },
        { name: 'JavaScript', icon: 'fab fa-js' },
        { name: 'Web Design', icon: 'fas fa-paint-brush' },
        { name: 'Storyboarding', icon: 'fas fa-clipboard-list' },
        { name: 'Color Grading', icon: 'fas fa-palette' }
    ];
    
    skills.forEach((skill, index) => {
        const angle = (index / skills.length) * Math.PI * 2;
        const radius = 150;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = Math.sin(index * 0.5) * 50;
        
        const skillItem = document.createElement('div');
        skillItem.className = 'skills-sphere-item';
        skillItem.style.transform = `translate3d(${x}px, ${y}px, ${z}px)`;
        
        const skillTag = document.createElement('div');
        skillTag.className = 'skill-tag';
        skillTag.innerHTML = `<i class="${skill.icon}"></i> ${skill.name}`;
        
        skillTag.addEventListener('click', () => {
            const targetSection = skill.name.includes('Premiere') || skill.name.includes('Video') || 
                                skill.name.includes('Videography') || skill.name.includes('Photo') ? 
                                '#portfolio' : '#skills';
            
            const section = document.querySelector(targetSection);
            if (section) {
                window.scrollTo({
                    top: section.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
            
            // Pulse animation
            skillTag.style.transform = 'scale(1.2)';
            setTimeout(() => {
                skillTag.style.transform = 'scale(1)';
            }, 300);
        });
        
        skillItem.appendChild(skillTag);
        skillsSphere.appendChild(skillItem);
    });
    
    // Add to about section
    const aboutText = document.querySelector('.about-text');
    if (aboutText) {
        const container = document.createElement('div');
        container.style.marginTop = '2rem';
        container.style.textAlign = 'center';
        container.innerHTML = '<h3 style="margin-bottom: 1rem; color: var(--accent-color);">Skills Sphere</h3>';
        container.appendChild(skillsSphere);
        aboutText.appendChild(container);
    }
}

// Uncomment to add skills sphere
// createSkillsSphere();

// Image Modal Functionality
function initializeImageModal() {
    const profileImage = document.querySelector('.profile-image');
    const imageNote = document.querySelector('.image-note');
    
    if (!profileImage || !imageNote) return;
    
    // Create modal element
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="image-modal-content">
            <span class="image-modal-close">&times;</span>
            <img src="" alt="Full size view">
        </div>
    `;
    document.body.appendChild(modal);
    
    const modalImg = modal.querySelector('img');
    const closeBtn = modal.querySelector('.image-modal-close');
    
    // Open modal on image click
    profileImage.addEventListener('click', openModal);
    imageNote.addEventListener('click', openModal);
    
    function openModal() {
        modalImg.src = profileImage.src;
        modalImg.alt = profileImage.alt;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // Close modal
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
    
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Image loading error handling
function handleImageLoading() {
    const profileImage = document.querySelector('.profile-image');
    const imagePlaceholder = document.querySelector('.image-placeholder');
    
    if (!profileImage || !imagePlaceholder) return;
    
    // Check if image loads successfully
    profileImage.onload = function() {
        // Image loaded successfully
        imagePlaceholder.style.display = 'none';
        console.log('Profile image loaded successfully');
    };
    
    profileImage.onerror = function() {
        // Image failed to load
        console.warn('Profile image failed to load, showing placeholder');
        imagePlaceholder.style.display = 'flex';
        profileImage.style.display = 'none';
        profileImage.classList.add('error');
    };
    
    // Preload image
    const img = new Image();
    img.src = profileImage.src;
}

// Image zoom effect on hover
function initializeImageZoom() {
    const imageFrame = document.querySelector('.image-frame');
    const profileImage = document.querySelector('.profile-image');
    
    if (!imageFrame || !profileImage) return;
    
    imageFrame.addEventListener('mousemove', (e) => {
        const rect = imageFrame.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        
        profileImage.style.transformOrigin = `${x}% ${y}%`;
    });
    
    imageFrame.addEventListener('mouseleave', () => {
        profileImage.style.transformOrigin = 'center center';
        profileImage.style.transform = 'scale(1)';
    });
}

// Download image functionality (optional)
function addDownloadImageOption() {
    const downloadBtn = document.createElement('button');
    downloadBtn.className = 'btn btn-secondary download-image-btn';
    downloadBtn.innerHTML = '<i class="fas fa-camera"></i> Download Photo';
    downloadBtn.style.marginTop = '1rem';
    downloadBtn.style.width = '100%';
    
    downloadBtn.addEventListener('click', () => {
        const profileImage = document.querySelector('.profile-image');
        if (!profileImage) return;
        
        // Create a temporary link element
        const link = document.createElement('a');
        link.href = profileImage.src;
        link.download = 'ranveer-anand-profile.jpg';
        link.target = '_blank';
        
        // Trigger download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Show notification
        alert('Profile photo download started!');
    });
    
    // Add to about image section
    const aboutImage = document.querySelector('.about-image');
    if (aboutImage) {
        aboutImage.appendChild(downloadBtn);
    }
}

// Initialize all image-related functions
function initializeImageFeatures() {
    initializeImageModal();
    handleImageLoading();
    initializeImageZoom();
    // Uncomment if you want download option
    // addDownloadImageOption();
    
    // Add hover effect for image note
    const imageNote = document.querySelector('.image-note');
    if (imageNote) {
        imageNote.addEventListener('mouseenter', () => {
            imageNote.innerHTML = '📸 Click to view full size';
        });
        
        imageNote.addEventListener('mouseleave', () => {
            imageNote.innerHTML = 'Click image to view full size';
        });
    }
}

// Call this function in DOMContentLoaded
initializeImageFeatures();