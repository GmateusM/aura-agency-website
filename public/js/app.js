document.addEventListener('DOMContentLoaded', () => {
    loadModels();
    setupThemeToggle();
    setupContactForm();
    setupMobileMenu();
    setupScrollAnimations();
    setupCustomCursor();
    setupScrollProgress();
    setup3DTilt();
    setupLinksHandler();
    setupStats();
    setupFAQ();
    setupThreeJSHero();
    setupMagneticButtons();
    setupCalculator();
    setupModal();
});

function setupMagneticButtons() {
    const btns = document.querySelectorAll('.magnetic-btn');
    
    btns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });
}

function setupThreeJSHero() {
    const container = document.getElementById('hero-canvas-container');
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    // Particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 2000;
    const posArray = new Float32Array(particlesCount * 3);

    for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const material = new THREE.PointsMaterial({
        size: 0.02,
        color: 0x0071e3,
        transparent: true,
        opacity: 0.8,
    });

    const particlesMesh = new THREE.Points(particlesGeometry, material);
    scene.add(particlesMesh);

    camera.position.z = 3;

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (event) => {
        mouseX = event.clientX / window.innerWidth - 0.5;
        mouseY = event.clientY / window.innerHeight - 0.5;
    });

    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();

        particlesMesh.rotation.y = elapsedTime * 0.05;
        particlesMesh.rotation.x = mouseY * 0.5;
        particlesMesh.rotation.y += mouseX * 0.5;

        renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

function setupStats() {
    const stats = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateValue(entry.target, 0, target, 2000);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
}

function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start) + (end > 100 ? '+' : '');
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

function setupFAQ() {
    const questions = document.querySelectorAll('.faq-question');
    
    questions.forEach(q => {
        q.addEventListener('click', () => {
            q.classList.toggle('active');
            const answer = q.nextElementSibling;
            
            if (q.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = 0;
            }
        });
    });
}

function setupLinksHandler() {
    const deadLinks = document.querySelectorAll('a[href^="#pricing"], a[href^="#careers"], a[href^="#blog"], a[href^="#privacy"], a[href^="#terms"], a[href^="#cookies"]');
    
    deadLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Esta funcionalidade estará disponível em breve!');
        });
    });
}

function setupCustomCursor() {
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: 'forwards' });
    });

    document.querySelectorAll('a, button, .model-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorOutline.style.backgroundColor = 'rgba(var(--text-color), 0.1)';
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorOutline.style.backgroundColor = 'transparent';
        });
    });
}

function setupScrollProgress() {
    const progressBar = document.querySelector('.scroll-progress');
    
    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (scrollTop / scrollHeight) * 100;
        progressBar.style.width = `${scrolled}%`;
    });
}

function setup3DTilt() {
    const cards = document.querySelectorAll('.model-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
}

function setupMobileMenu() {
    const btn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav-links');
    
    btn.addEventListener('click', () => {
        nav.classList.toggle('active');
    });

    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
        });
    });
}

function setupScrollAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    // Hero Animations
    gsap.from('.gsap-hero', {
        duration: 1,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out'
    });

    // Section Titles
    gsap.utils.toArray('section h2').forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 80%',
            },
            y: 30,
            opacity: 0,
            duration: 0.8
        });
    });

    // Timeline Items
    gsap.utils.toArray('.timeline-item').forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
            },
            y: 50,
            opacity: 0,
            delay: i * 0.2,
            duration: 0.8
        });
    });
}

function setupThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && prefersDark)) {
        document.body.setAttribute('data-theme', 'dark');
        toggleBtn.textContent = '☀';
    }

    toggleBtn.addEventListener('click', () => {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.body.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            toggleBtn.textContent = '☾';
        } else {
            document.body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            toggleBtn.textContent = '☀';
        }
    });
}

async function loadModels() {
    const grid = document.getElementById('gallery-grid');
    try {
        const res = await fetch('/api/models');
        const models = await res.json();

        grid.innerHTML = '';

        if (models.length === 0) {
            grid.innerHTML = '<p>Nenhuma modelo disponível no momento.</p>';
            return;
        }

        models.forEach(model => {
            const card = document.createElement('div');
            card.className = 'model-card';
            card.setAttribute('data-model', JSON.stringify(model)); // Store data for modal
            card.innerHTML = `
                <img src="${model.imageUrl}" alt="${model.name}" class="model-image">
                <div class="model-info">
                    <span class="model-category">${model.category}</span>
                    <h3 class="model-name">${model.name}</h3>
                    <p>${model.bio}</p>
                    <div class="model-stats">
                        <div class="stat-item">
                            <span>Seguidores</span>
                            <strong>${model.stats.followers}</strong>
                        </div>
                        <div class="stat-item">
                            <span>Engajamento</span>
                            <strong>${model.stats.engagement}</strong>
                        </div>
                    </div>
                </div>
            `;
            card.addEventListener('click', () => openModal(model));
            grid.appendChild(card);
        });
        
        setup3DTilt(); // Re-init tilt for new cards
    } catch (err) {
        console.error('Erro ao carregar modelos:', err);
        grid.innerHTML = '<p>Erro ao carregar galeria.</p>';
    }
}

function setupContactForm() {
    const form = document.getElementById('lead-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = 'Enviando...';
        btn.disabled = true;

        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        try {
            const res = await fetch('/api/leads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (res.ok) {
                alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
                form.reset();
            } else {
                throw new Error('Erro no envio');
            }
        } catch (err) {
            alert('Ocorreu um erro ao enviar sua mensagem. Tente novamente.');
        } finally {
            btn.textContent = originalText;
            btn.disabled = false;
        }
    });
}

function setupCalculator() {
    const slider = document.getElementById('reach-slider');
    const output = document.getElementById('reach-value');
    const typeSelect = document.getElementById('content-type');
    const resultDisplay = document.getElementById('price-result');

    function formatReach(value) {
        if (value >= 1000000) {
            return (value / 1000000).toFixed(1).replace('.0', '') + 'M';
        }
        if (value >= 1000) {
            return (value / 1000).toFixed(0) + 'k';
        }
        return value;
    }

    function calculate() {
        const reach = parseInt(slider.value);
        const multiplier = parseFloat(typeSelect.value);
        
        // Pricing Model (Adjusted - More Affordable):
        // CPM (Custo por Mil) = R$ 30,00 (0.03 por view)
        // Base Production Fee = R$ 500,00
        const cpm = 0.03;
        const baseFee = 500;
        
        const mediaCost = reach * cpm;
        const total = (mediaCost + baseFee) * multiplier;

        output.textContent = formatReach(reach);
        resultDisplay.textContent = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    if(slider && typeSelect) {
        slider.addEventListener('input', calculate);
        typeSelect.addEventListener('change', calculate);
        calculate(); // Initial run
    }
}

function setupModal() {
    const modal = document.getElementById('model-modal');
    const closeBtn = document.querySelector('.close-modal');

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

function openModal(model) {
    const modal = document.getElementById('model-modal');
    const body = modal.querySelector('.modal-body');

    body.innerHTML = `
        <img src="${model.imageUrl}" alt="${model.name}" class="modal-img">
        <div class="modal-info">
            <span class="model-category" style="color: var(--accent-color); font-weight: bold;">${model.category}</span>
            <h2 style="font-size: 3rem; margin: 10px 0;">${model.name}</h2>
            <p style="font-size: 1.2rem; margin-bottom: 30px;">${model.bio}</p>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 40px;">
                <div>
                    <strong>Seguidores</strong>
                    <p style="font-size: 1.5rem;">${model.stats.followers}</p>
                </div>
                <div>
                    <strong>Engajamento</strong>
                    <p style="font-size: 1.5rem;">${model.stats.engagement}</p>
                </div>
            </div>

            <a href="#contact" class="btn" onclick="document.getElementById('model-modal').style.display='none'">Contratar ${model.name}</a>
        </div>
    `;

    modal.style.display = 'flex';
}
