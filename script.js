// ========== MAIN APPLICATION ==========
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    initNavigation();
    initScrollEffects();
    initParticles();
    initAnimations();
    initScrollProgress();
    initCursorGlow();
    initHeaderShrink();
    initRippleButtons();
    
    // Load page from URL hash, or default to 'about'
    const initialPage = window.location.hash.substring(1) || 'about';
    loadPage(initialPage);
}

// ========== DYNAMIC PAGE LOADING ==========
async function loadPage(pageName) {
    const contentContainer = document.getElementById('content-container');
    
    try {
        // Show loading spinner
        contentContainer.innerHTML = `
            <div class="loading-spinner">
                <div class="spinner"></div>
                <p>Loading...</p>
            </div>
        `;
        
        // Fetch page content
        const response = await fetch(`pages/${pageName}.html`);
        
        if (!response.ok) {
            throw new Error('Page not found');
        }
        
        const content = await response.text();
        
        // Load content
        contentContainer.innerHTML = content;
        
        // Initialize page-specific features
        initPageFeatures(pageName);
        initScrollReveal();
        initCardTilt();
        
    } catch (error) {
        console.error('Error loading page:', error);
        contentContainer.innerHTML = `
            <div class="container">
                <h1 class="section-title">Error Loading Page</h1>
                <p>Sorry, the requested page could not be loaded.</p>
            </div>
        `;
    }
}

// ========== NAVIGATION ==========
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Get page name from href
            const pageName = this.getAttribute('href').substring(1);
            
            // Load page
            loadPage(pageName);
            
            // Update URL hash
            history.pushState(null, null, `#${pageName}`);
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
    
    // Handle browser back/forward
    window.addEventListener('popstate', function() {
        const hash = window.location.hash.substring(1) || 'about';
        loadPage(hash);
        updateActiveNav(hash);
    });
    
    // Load page from URL hash on init
    const initialHash = window.location.hash.substring(1) || 'about';
    updateActiveNav(initialHash);
}

function updateActiveNav(pageName) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${pageName}`) {
            link.classList.add('active');
        }
    });
}

// ========== PAGE-SPECIFIC FEATURES ==========
function initPageFeatures(pageName) {
    switch(pageName) {
        case 'about':
            initAboutPage();
            break;
        case 'projects':
            initProjectsPage();
            break;
        case 'skills':
            initSkillsPage();
            break;
        case 'experience':
            initExperiencePage();
            break;
        case 'contact':
            initContactPage();
            break;
    }
}

// About Page Features
function initAboutPage() {
    // Animate stat numbers
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        animateNumber(stat, 0, target, 2000);
    });
}

function animateNumber(element, start, end, duration) {
    let startTime = null;
    
    function animation(currentTime) {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value;
        
        if (progress < 1) {
            requestAnimationFrame(animation);
        }
    }
    
    requestAnimationFrame(animation);
}

// Projects Page Features
function initProjectsPage() {
    // Filter functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            // Filter projects
            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Excel File Viewer Modal (uses SheetJS)
function openFileViewer(src, title) {
    const modal = document.getElementById('fileViewerModal');
    const loading = document.getElementById('fileViewerLoading');
    const content = document.getElementById('fileViewerContent');
    const titleEl = document.getElementById('fileViewerTitle');

    if (titleEl) titleEl.textContent = title || 'Excel Preview';
    loading.style.display = 'flex';
    content.style.display = 'none';
    content.innerHTML = '';
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    const onKey = (e) => { if (e.key === 'Escape') { closeFileViewer(); document.removeEventListener('keydown', onKey); } };
    document.addEventListener('keydown', onKey);
    modal.onclick = (e) => { if (e.target === modal) closeFileViewer(); };

    fetch(src)
        .then(r => r.arrayBuffer())
        .then(buf => {
            const wb = XLSX.read(buf, { type: 'array' });
            const ws = wb.Sheets[wb.SheetNames[0]];
            const html = XLSX.utils.sheet_to_html(ws, { id: 'xlsx-table', editable: false });
            content.innerHTML = `
                <style>
                    #xlsx-table { border-collapse: collapse; width: 100%; font-size: 0.85rem; font-family: inherit; }
                    #xlsx-table th, #xlsx-table td { border: 1px solid #333; padding: 7px 12px; white-space: nowrap; }
                    #xlsx-table tr:first-child th, #xlsx-table tr:first-child td { background: #ff6600; color: #fff; font-weight: 700; position: sticky; top: 0; }
                    #xlsx-table tr:nth-child(even) td { background: rgba(255,102,0,0.08); }
                    #xlsx-table tr:nth-child(odd) td { background: rgba(255,255,255,0.03); }
                    #xlsx-table td { color: #ddd; }
                </style>
                ${html}`;
            loading.style.display = 'none';
            content.style.display = 'block';
        })
        .catch(() => {
            loading.textContent = 'Could not load file.';
        });
}
function closeFileViewer() {
    const modal = document.getElementById('fileViewerModal');
    modal.style.display = 'none';
    document.getElementById('fileViewerContent').innerHTML = '';
    document.body.style.overflow = '';
}

// Project Modal — reads data directly from the clicked card's DOM
function openProjectModal(btn) {
    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');

    // Walk up to the .project-card
    const card = btn.closest('.project-card');

    // Extract data from the card
    const imgEl = card.querySelector('.project-image img');
    const imgSrc = imgEl ? imgEl.src : '';
    const imgAlt = imgEl ? imgEl.alt : '';
    const gradientClass = [...card.querySelector('.project-image').classList]
        .find(c => c.startsWith('project-gradient-')) || '';

    const title = card.querySelector('.project-info h3')?.textContent || '';
    const description = card.querySelector('.project-info p')?.textContent || '';

    const tags = [...card.querySelectorAll('.project-tags .tag')]
        .map(t => t.textContent.trim());

    const links = [...card.querySelectorAll('.project-links a')]
        .map(a => ({ icon: a.querySelector('.link-icon')?.textContent || '', label: a.textContent.trim(), href: a.href }));

    modalBody.innerHTML = `
        <div style="margin-top:2rem;border-radius:12px;overflow:hidden;margin-bottom:1.5rem;max-height:60vh;display:flex;align-items:center;justify-content:center;background:#111;">
            ${imgSrc
                ? `<img src="${imgSrc}" alt="${imgAlt}" style="width:100%;height:100%;max-height:60vh;object-fit:contain;display:block;">`
                : `<div class="project-image ${gradientClass}" style="height:240px;width:100%;"></div>`
            }
        </div>
        <h2 style="color:var(--primary-color);margin-bottom:0.8rem;font-size:1.6rem;">${title}</h2>
        <p style="color:var(--gray-text);margin-bottom:1.5rem;line-height:1.7;">${description}</p>
        ${tags.length ? `
        <h3 style="color:var(--primary-color);margin-bottom:0.6rem;font-size:1rem;">Technologies / Tools</h3>
        <div class="project-tags" style="margin-bottom:1.5rem;">
            ${tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>` : ''}
        ${links.length ? `
        <div style="display:flex;flex-wrap:wrap;gap:0.8rem;margin-top:1rem;">
            ${links.map(l => `
                <a href="${l.href}" class="submit-btn" style="display:inline-flex;align-items:center;gap:0.4rem;text-decoration:none;padding:0.7rem 1.5rem;font-size:0.95rem;" target="_blank" rel="noopener">
                    ${l.label}
                </a>`).join('')}
        </div>` : ''}
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    modal.querySelector('.close-modal').onclick = closeModal;
    modal.onclick = (e) => { if (e.target === modal) closeModal(); };

    // Close on Escape key
    const escHandler = (e) => { if (e.key === 'Escape') { closeModal(); document.removeEventListener('keydown', escHandler); } };
    document.addEventListener('keydown', escHandler);
}

// Skills Page Features
function initSkillsPage() {
    // Add scroll animations for skill items
    const skillItems = document.querySelectorAll('.skill-item-text');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, observerOptions);
    
    skillItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.5s ease';
        observer.observe(item);
    });
}

// Experience Page Features
function initExperiencePage() {
    const expTabs = document.querySelectorAll('.exp-tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    expTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Update active tab
            expTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding content
            const targetTab = this.getAttribute('data-tab');
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === targetTab) {
                    content.classList.add('active');
                }
            });
        });
    });
}

// Contact Page Features
function initContactPage() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                subject: document.getElementById('subject')?.value || 'Portfolio Contact Form',
                message: document.getElementById('message').value
            };
            
            // Show loading state
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="spinner"></span> Sending...';
            submitBtn.disabled = true;
            
            // Send email using EmailJS
            const templateParams = {
                from_name: formData.name,
                from_email: formData.email,
                subject: formData.subject,
                message: formData.message,
                to_email: 'bagayan.johnwilmer.timaan@gmail.com'
            };
            
            // EmailJS send method
            if (typeof emailjs !== 'undefined') {
                emailjs.send('service_szbt966', 'template_rzyqit9', templateParams)
                    .then(function(response) {
                        console.log('SUCCESS!', response.status, response.text);
                        const formStatus = document.getElementById('formStatus');
                        formStatus.className = 'form-status success';
                        formStatus.textContent = `Thank you, ${formData.name}! Your message has been sent successfully to bagayan.johnwilmer.timaan@gmail.com`;
                        
                        // Reset form
                        contactForm.reset();
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                        
                        // Hide success message after 5 seconds
                        setTimeout(() => {
                            formStatus.style.display = 'none';
                        }, 5000);
                    }, function(error) {
                        console.log('FAILED...', error);
                        const formStatus = document.getElementById('formStatus');
                        formStatus.className = 'form-status error';
                        formStatus.textContent = 'Failed to send message. Please try again or email directly at bagayan.johnwilmer.timaan@gmail.com';
                        
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                        
                        // Hide error message after 7 seconds
                        setTimeout(() => {
                            formStatus.style.display = 'none';
                        }, 7000);
                    });
            } else {
                // Fallback if EmailJS is not loaded - open default email client
                const mailtoLink = `mailto:bagayan.johnwilmer.timaan@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent('From: ' + formData.name + ' (' + formData.email + ')\n\n' + formData.message)}`;
                window.location.href = mailtoLink;
                
                const formStatus = document.getElementById('formStatus');
                formStatus.className = 'form-status success';
                formStatus.textContent = 'Opening your email client...';
                
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
    }
}

// ========== SCROLL EFFECTS ==========
function initScrollEffects() {
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    if (scrollTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        }, { passive: true });
        
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    // Intersection Observer for legacy animation classes
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    setTimeout(() => {
        document.querySelectorAll('.slide-in, .slide-up, .fade-in').forEach(el => {
            observer.observe(el);
        });
    }, 500);
}

// ========== PARTICLE BACKGROUND ==========
function initParticles() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.zIndex = '0';
    canvas.style.pointerEvents = 'none';
    
    const particlesContainer = document.getElementById('particles-js');
    if (particlesContainer) {
        particlesContainer.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const particles = [];
        const particleCount = 50;
        
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1;
                this.speedX = Math.random() * 0.5 - 0.25;
                this.speedY = Math.random() * 0.5 - 0.25;
                this.opacity = Math.random() * 0.5 + 0.2;
            }
            
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                
                if (this.x > canvas.width) this.x = 0;
                if (this.x < 0) this.x = canvas.width;
                if (this.y > canvas.height) this.y = 0;
                if (this.y < 0) this.y = canvas.height;
            }
            
            draw() {
                ctx.fillStyle = `rgba(255, 102, 0, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
        
        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });
            
            // Connect nearby particles
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 150) {
                        ctx.strokeStyle = `rgba(255, 102, 0, ${0.1 * (1 - distance / 150)})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
            
            requestAnimationFrame(animateParticles);
        }
        
        animateParticles();
        
        window.addEventListener('resize', function() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }
}

// ========== ANIMATIONS ==========
function initAnimations() {
    // Add stagger animation delays
    setTimeout(() => {
        const slideInElements = document.querySelectorAll('.slide-in');
        slideInElements.forEach((el, index) => {
            el.style.animationDelay = `${index * 0.1}s`;
        });
    }, 100);
}

// ========== UTILITY FUNCTIONS ==========
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ========== SCROLL PROGRESS BAR ==========
function initScrollProgress() {
    const bar = document.createElement('div');
    bar.id = 'scroll-progress';
    document.body.prepend(bar);

    const main = document.querySelector('main') || document.documentElement;
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = docHeight > 0 ? `${(scrollTop / docHeight) * 100}%` : '0%';
    }, { passive: true });
}

// ========== HEADER SHRINK ON SCROLL ==========
function initHeaderShrink() {
    const header = document.querySelector('header');
    if (!header) return;
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });
}

// ========== CUSTOM CURSOR GLOW ==========
function initCursorGlow() {
    if (window.matchMedia('(pointer: coarse)').matches) return; // skip on touch
    const glow = document.createElement('div');
    glow.id = 'cursor-glow';
    const dot = document.createElement('div');
    dot.id = 'cursor-dot';
    document.body.appendChild(glow);
    document.body.appendChild(dot);

    let mx = 0, my = 0, gx = 0, gy = 0;

    document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        dot.style.left = mx + 'px';
        dot.style.top = my + 'px';
    });

    function animateCursor() {
        gx += (mx - gx) * 0.15;
        gy += (my - gy) * 0.15;
        glow.style.left = gx + 'px';
        glow.style.top = gy + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
}

// ========== RIPPLE EFFECT ON BUTTONS ==========
function initRippleButtons() {
    document.addEventListener('click', function(e) {
        const btn = e.target.closest('button, .submit-btn, .download-cv-btn, .filter-btn, .preview-btn, .project-link');
        if (!btn) return;
        btn.classList.add('ripple-btn');
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const wave = document.createElement('span');
        wave.className = 'ripple-wave';
        wave.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size/2}px;top:${e.clientY - rect.top - size/2}px`;
        btn.appendChild(wave);
        wave.addEventListener('animationend', () => wave.remove());
    });
}

// ========== SCROLL REVEAL ==========
function initScrollReveal() {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.revealDelay || 0;
                setTimeout(() => entry.target.classList.add('revealed'), delay);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    // Tag all major blocks for reveal after page load
    setTimeout(() => {
        document.querySelectorAll(
            '.project-card, .skill-category-text, .timeline-item, .reference-card, .info-item, .contact-item, .about-extra'
        ).forEach((el, i) => {
            if (!el.classList.contains('reveal') && !el.classList.contains('reveal-left') && !el.classList.contains('reveal-right')) {
                el.classList.add('reveal');
                el.dataset.revealDelay = (i % 4) * 80;
            }
            revealObserver.observe(el);
        });
    }, 100);
}

// ========== 3D CARD TILT ==========
function initCardTilt() {
    document.querySelectorAll('.project-card, .skill-category-text, .reference-card').forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;
            const rotX = ((y - cy) / cy) * -6;
            const rotY = ((x - cx) / cx) * 6;
            card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.03)`;
        });
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
            card.style.transition = 'transform 0.4s ease';
        });
        card.addEventListener('mouseenter', function() {
            card.style.transition = 'transform 0.1s ease';
        });
    });
}

// ========== CV DOWNLOAD FUNCTIONALITY ==========
function getCVHTML() {
    return `
    <div style="font-family:'Segoe UI',Arial,sans-serif;line-height:1.5;color:#333;max-width:780px;margin:0;padding:10px 15px 10px;background:#fff;font-size:13px;">
        <div style="text-align:center;border-bottom:3px solid #ff6600;padding-bottom:15px;margin-bottom:18px;">
            <h1 style="color:#ff6600;margin:0 0 6px 0;font-size:2rem;">John Wilmer T. Bagayan</h1>
            <div style="color:#666;font-size:1rem;margin:3px 0;">Data Filer / Data Organizer | Data Encoder</div>
            <div style="margin-top:10px;display:flex;justify-content:center;flex-wrap:wrap;gap:12px;color:#555;font-size:0.85rem;">
                <span>📧 johnwilmerbagayan@gmail.com</span>
                <span>📱 +639918445664</span>
                <span>📍 16 Capricorn St. Carmel 5, Tandang Sora, Quezon City</span>
            </div>
        </div>
        <div style="margin-bottom:18px;page-break-inside:avoid;">
            <h2 style="color:#ff6600;font-size:1.2rem;border-bottom:2px solid #ff6600;padding-bottom:5px;margin-bottom:10px;">Personal Information</h2>
            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px 20px;">
                <div><span style="font-weight:bold;color:#555;">Full Name:</span> John Wilmer Tima-an Bagayan</div>
                <div><span style="font-weight:bold;color:#555;">Email:</span> johnwilmerbagayan@gmail.com</div>
                <div><span style="font-weight:bold;color:#555;">Phone:</span> +639918445664</div>
                <div><span style="font-weight:bold;color:#555;">Address:</span> 16 Capricorn St. Carmel 5, Tandang Sora, Quezon City</div>
                <div><span style="font-weight:bold;color:#555;">Availability:</span> Open to opportunities</div>
            </div>
        </div>
        <div style="margin-bottom:18px;page-break-inside:avoid;">
            <h2 style="color:#ff6600;font-size:1.2rem;border-bottom:2px solid #ff6600;padding-bottom:5px;margin-bottom:10px;">Professional Summary</h2>
            <p style="margin:0;">Seeking a challenging opportunity where I can use my skills, ability and expertise in software and hardware application to improve my educational background, communicative skills, and work well with people — leading me to grow professionally. Fluent in English and Filipino. Computer literate and proficient in MS Word, Google Suite, MS PowerPoint, and MS Excel.</p>
        </div>
        <div style="margin-bottom:18px;page-break-inside:avoid;">
            <h2 style="color:#ff6600;font-size:1.2rem;border-bottom:2px solid #ff6600;padding-bottom:5px;margin-bottom:10px;">Core Competencies</h2>
            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:10px;">
                <div style="background:#f5f5f5;padding:8px;border-radius:4px;border-left:3px solid #ff6600;"><div style="font-weight:bold;color:#333;">Data Entry &amp; Encoding</div><div style="color:#ff6600;font-size:0.85rem;">Expert Level</div></div>
                <div style="background:#f5f5f5;padding:8px;border-radius:4px;border-left:3px solid #ff6600;"><div style="font-weight:bold;color:#333;">Microsoft Excel</div><div style="color:#ff6600;font-size:0.85rem;">Advanced Level</div></div>
                <div style="background:#f5f5f5;padding:8px;border-radius:4px;border-left:3px solid #ff6600;"><div style="font-weight:bold;color:#333;">Database Management</div><div style="color:#ff6600;font-size:0.85rem;">Advanced Level</div></div>
                <div style="background:#f5f5f5;padding:8px;border-radius:4px;border-left:3px solid #ff6600;"><div style="font-weight:bold;color:#333;">File Organization</div><div style="color:#ff6600;font-size:0.85rem;">Expert Level</div></div>
                <div style="background:#f5f5f5;padding:8px;border-radius:4px;border-left:3px solid #ff6600;"><div style="font-weight:bold;color:#333;">Google Drive / Cloud Storage</div><div style="color:#ff6600;font-size:0.85rem;">Advanced Level</div></div>
                <div style="background:#f5f5f5;padding:8px;border-radius:4px;border-left:3px solid #ff6600;"><div style="font-weight:bold;color:#333;">Form Design &amp; Creation</div><div style="color:#ff6600;font-size:0.85rem;">Expert Level</div></div>
                <div style="background:#f5f5f5;padding:8px;border-radius:4px;border-left:3px solid #ff6600;"><div style="font-weight:bold;color:#333;">Microsoft Word &amp; Templates</div><div style="color:#ff6600;font-size:0.85rem;">Advanced Level</div></div>
                <div style="background:#f5f5f5;padding:8px;border-radius:4px;border-left:3px solid #ff6600;"><div style="font-weight:bold;color:#333;">Google Forms &amp; Surveys</div><div style="color:#ff6600;font-size:0.85rem;">Advanced Level</div></div>
            </div>
        </div>
        <div style="margin-bottom:18px;page-break-inside:avoid;">
            <h2 style="color:#ff6600;font-size:1.2rem;border-bottom:2px solid #ff6600;padding-bottom:5px;margin-bottom:10px;">Programming Skills</h2>
            <ul style="margin:0;padding-left:20px;">
                <li><strong>HTML &amp; CSS:</strong> Creating responsive, well-structured web pages with modern styling</li>
                <li><strong>JavaScript:</strong> DOM manipulation, event handling, form validation, and dynamic content</li>
                <li><strong>Python:</strong> Data processing, automation scripts, and file manipulation</li>
                <li><strong>SQL:</strong> Database queries, data retrieval, filtering, and basic operations</li>
            </ul>
        </div>
        <div style="margin-bottom:18px;page-break-inside:avoid;">
            <h2 style="color:#ff6600;font-size:1.2rem;border-bottom:2px solid #ff6600;padding-bottom:5px;margin-bottom:10px;">Hardware &amp; Technical Skills</h2>
            <ul style="margin:0;padding-left:20px;">
                <li><strong>Computer Assembly &amp; Maintenance:</strong> Desktop PC assembly, component installation, hardware upgrades</li>
                <li><strong>Network Setup:</strong> LAN configuration, router/switch setup, troubleshooting connectivity</li>
                <li><strong>Peripheral Configuration:</strong> Printer, scanner, and external device installation</li>
                <li><strong>OS Installation:</strong> Windows installation, configuration, and technical support</li>
                <li><strong>Hardware Diagnostics:</strong> Troubleshooting, component testing, performance optimization</li>
            </ul>
        </div>
        <div style="margin-bottom:18px;">
            <h2 style="color:#ff6600;font-size:1.2rem;border-bottom:2px solid #ff6600;padding-bottom:5px;margin-bottom:10px;">Work Experience</h2>
            <div style="margin-bottom:15px;padding-left:12px;border-left:3px solid #ff6600;page-break-inside:avoid;">
                <div style="font-weight:bold;font-size:1rem;color:#333;">Data Filer / Data Organizer</div>
                <div style="color:#ff6600;font-style:italic;">Colosal Security &amp; Investigation Agency Inc.</div>
                <div style="color:#999;font-size:0.85rem;">Unit 102 Bayo Condotel &amp; Suites No. 6 Sct. Bayoran, Diliman, South Triangle, QC</div>
                <ul style="margin-top:5px;padding-left:20px;">
                    <li>Filed and organized security and employee records</li>
                    <li>Maintained accurate digital and physical data archives</li>
                    <li>Ensured proper labeling, sorting, and retrieval of documents</li>
                </ul>
            </div>
            <div style="margin-bottom:15px;padding-left:12px;border-left:3px solid #ff6600;page-break-inside:avoid;">
                <div style="font-weight:bold;font-size:1rem;color:#333;">Data Encoder</div>
                <div style="color:#ff6600;font-style:italic;">10 General Torres Street, Tandang Sora, Quezon City</div>
                <ul style="margin-top:5px;padding-left:20px;">
                    <li>Accurately encoded large volumes of data into digital systems</li>
                    <li>Verified and validated data entries for completeness and accuracy</li>
                    <li>Maintained organized digital records for easy retrieval</li>
                </ul>
            </div>
            <div style="margin-bottom:15px;padding-left:12px;border-left:3px solid #ff6600;page-break-inside:avoid;">
                <div style="font-weight:bold;font-size:1rem;color:#333;">Loam Soil Bagger</div>
                <div style="color:#ff6600;font-style:italic;">Analie's Garden — 106 Mindanao Avenue, Novaliches, Quezon City</div>
            </div>
            <div style="margin-bottom:15px;padding-left:12px;border-left:3px solid #ff6600;page-break-inside:avoid;">
                <div style="font-weight:bold;font-size:1rem;color:#333;">House Cleaner</div>
                <div style="color:#ff6600;font-style:italic;">Gloria 5, Karpa Street, Novaliches, Quezon City</div>
            </div>
            <div style="margin-bottom:15px;padding-left:12px;border-left:3px solid #ff6600;page-break-inside:avoid;">
                <div style="font-weight:bold;font-size:1rem;color:#333;">Street Vendor</div>
                <div style="color:#ff6600;font-style:italic;">16 Capricorn St., Carmel 5, Tandang Sora, Quezon City</div>
            </div>
        </div>
        <div style="margin-bottom:18px;page-break-inside:avoid;">
            <h2 style="color:#ff6600;font-size:1.2rem;border-bottom:2px solid #ff6600;padding-bottom:5px;margin-bottom:10px;">Academic Background</h2>
            <div style="margin-bottom:12px;padding-left:12px;border-left:3px solid #ff6600;">
                <div style="font-weight:bold;font-size:1rem;color:#333;">College</div>
                <div style="color:#ff6600;font-style:italic;">Quezon City University</div>
                <div style="color:#999;font-size:0.85rem;">673 Quirino Hi-way, Quezon City, Metro Manila</div>
            </div>
            <div style="margin-bottom:12px;padding-left:12px;border-left:3px solid #ff6600;">
                <div style="font-weight:bold;font-size:1rem;color:#333;">Senior High School</div>
                <div style="color:#ff6600;font-style:italic;">Melchora Aquino High School</div>
                <div style="color:#999;font-size:0.85rem;">179 Denmark St, Tandang Sora, Quezon City, Metro Manila</div>
            </div>
            <div style="margin-bottom:12px;padding-left:12px;border-left:3px solid #ff6600;">
                <div style="font-weight:bold;font-size:1rem;color:#333;">Secondary</div>
                <div style="color:#ff6600;font-style:italic;">Tandang Sora National High School</div>
                <div style="color:#999;font-size:0.85rem;">Mindanao Ave., Ext. Tandang Sora, 1116 Quezon City</div>
            </div>
            <div style="padding-left:12px;border-left:3px solid #ff6600;">
                <div style="font-weight:bold;font-size:1rem;color:#333;">Primary</div>
                <div style="color:#ff6600;font-style:italic;">Tandang Sora Elementary School</div>
                <div style="color:#999;font-size:0.85rem;">10 General Torres Street, Tandang Sora, Quezon City</div>
            </div>
        </div>
        <div style="margin-bottom:18px;page-break-inside:avoid;">
            <h2 style="color:#ff6600;font-size:1.2rem;border-bottom:2px solid #ff6600;padding-bottom:5px;margin-bottom:10px;">Skills</h2>
            <ul style="margin:0;padding-left:20px;">
                <li><strong>Languages:</strong> Fluent in English and Filipino</li>
                <li><strong>Microsoft Office Suite:</strong> Word, Excel, PowerPoint</li>
                <li><strong>Google Suite:</strong> Docs, Sheets, Forms, Drive</li>
                <li>Computer literate with proficiency in common office applications</li>
            </ul>
        </div>
        <div style="margin-bottom:10px;page-break-inside:avoid;">
            <h2 style="color:#ff6600;font-size:1.2rem;border-bottom:2px solid #ff6600;padding-bottom:5px;margin-bottom:10px;">Character References</h2>
            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;">
                <div style="padding:8px 10px;border-left:3px solid #ff6600;background:#f9f9f9;border-radius:0 4px 4px 0;">
                    <div style="font-weight:bold;color:#333;">Ruby Q. Borres</div>
                    <div style="color:#ff6600;font-size:0.85rem;">Professional Teacher</div>
                    <div style="color:#888;font-size:0.8rem;margin-top:3px;">📞 09685070188</div>
                </div>
                <div style="padding:8px 10px;border-left:3px solid #ff6600;background:#f9f9f9;border-radius:0 4px 4px 0;">
                    <div style="font-weight:bold;color:#333;">Melinda G. Solmayor</div>
                    <div style="color:#ff6600;font-size:0.85rem;">Professional Teacher</div>
                    <div style="color:#888;font-size:0.8rem;margin-top:3px;">📞 09306300854</div>
                </div>
            </div>
            <p style="margin-top:8px;color:#888;font-size:0.8rem;">I hereby certify that the above information is true and correct to the best of my ability.</p>
        </div>
    </div>`;
}

function ensureCVPrintStyles() {
    if (document.getElementById('cv-print-styles')) return;
    const style = document.createElement('style');
    style.id = 'cv-print-styles';
    style.textContent = `
        #cv-printable { display: none; }
        @media print {
            body > *:not(#cv-printable) { display: none !important; }
            #cv-printable {
                display: block !important;
                background: #fff;
                color: #333;
                font-family: 'Segoe UI', Arial, sans-serif;
            }
            #cv-printable * { color: #333 !important; background: transparent !important; }
            #cv-printable h1 { color: #ff6600 !important; font-size: 1.8rem !important; }
            #cv-printable h2 { color: #ff6600 !important; font-size: 1.1rem !important; }
            #cv-printable [style*="color:#ff6600"] { color: #ff6600 !important; }
            #cv-printable [style*="color:#999"] { color: #999 !important; }
            #cv-printable [style*="color:#666"] { color: #666 !important; }
            #cv-printable [style*="border-bottom:3px solid #ff6600"] { border-bottom: 3px solid #ff6600 !important; }
            #cv-printable [style*="border-bottom:2px solid #ff6600"] { border-bottom: 2px solid #ff6600 !important; }
            #cv-printable [style*="border-left:3px solid #ff6600"] { border-left: 3px solid #ff6600 !important; }
            #cv-printable [style*="background:#f5f5f5"] { background: #f5f5f5 !important; }
            @page { margin: 10mm 12mm; size: A4; }
        }
    `;
    document.head.appendChild(style);
}

function downloadCV() {
    ensureCVPrintStyles();

    let printDiv = document.getElementById('cv-printable');
    if (!printDiv) {
        printDiv = document.createElement('div');
        printDiv.id = 'cv-printable';
        document.body.appendChild(printDiv);
    }
    printDiv.innerHTML = getCVHTML();

    showNotification('Print dialog opening — select "Save as PDF" to download.', 'info');

    setTimeout(() => {
        window.print();
    }, 200);

    window.addEventListener('afterprint', function cleanup() {
        const div = document.getElementById('cv-printable');
        if (div) div.innerHTML = '';
        window.removeEventListener('afterprint', cleanup);
    }, { once: true });
}

function viewCV() {
    const cvWindow = window.open('', '_blank');
    if (!cvWindow) {
        showNotification('Please allow popups to preview the CV.', 'error');
        return;
    }
    cvWindow.document.write(`<!DOCTYPE html><html><head>
        <title>CV - John Wilmer Bagayan</title>
        <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { background: #fff; color: #333; font-family: 'Segoe UI', Arial, sans-serif; }
            @media print {
                @page { margin: 10mm 12mm; size: A4; }
                body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            }
        </style>
    </head><body>${getCVHTML()}</body></html>`);
    cvWindow.document.close();
    showNotification('CV opened in new window. Use Ctrl+P to print/save as PDF.', 'success');
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    let bgColor;
    if (type === 'success') {
        bgColor = '#00ff00';
    } else if (type === 'error') {
        bgColor = '#ff5555';
    } else if (type === 'info') {
        bgColor = '#ff9933';
    } else {
        bgColor = '#cccccc';
    }
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: ${bgColor};
        color: #000;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        font-weight: bold;
        max-width: 350px;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 4 seconds (longer for info messages)
    const duration = type === 'info' ? 6000 : 4000;
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, duration);
}

// Export functions for global access
window.openProjectModal = openProjectModal;
window.downloadCV = downloadCV;
window.viewCV = viewCV;

