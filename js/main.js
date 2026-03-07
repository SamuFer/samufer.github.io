/* ==========================================================================
   SamDev Portfolio - Lógica Principal
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. MENÚ HAMBURGUESA ---
    const navbarToggle = document.querySelector('.navbar__toggle');
    const navbarNav = document.querySelector('.navbar__nav');
    const navLinks = document.querySelectorAll('.navbar__link');

    if (navbarToggle && navbarNav) {
        const toggleMenu = () => {
            navbarNav.classList.toggle('navbar__nav--active');
            navbarToggle.classList.toggle('navbar__toggle--active');
            
            // UX: Bloquear el scroll del body cuando el menú está abierto
            document.body.style.overflow = navbarNav.classList.contains('navbar__nav--active') 
                ? 'hidden' 
                : 'initial';
        };

        navbarToggle.addEventListener('click', toggleMenu);

        // Cerrar menú al clickear enlaces (Mejora UX en móviles)
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navbarNav.classList.remove('navbar__nav--active');
                navbarToggle.classList.remove('navbar__toggle--active');
                document.body.style.overflow = 'initial';
            });
        });
    }

    // --- 2. STICKY NAVBAR ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (navbar) {
            window.scrollY > 50 
                ? navbar.classList.add('navbar--scrolled') 
                : navbar.classList.remove('navbar--scrolled');
        }
    });

    // --- 3. FILTRADO DE PROYECTOS ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const noProjectsMsg = document.getElementById('no-projects-msg');

    const filterProjects = (filterValue) => {
        let visibleCount = 0;
        const LIMIT = 6; 

        projectCards.forEach(card => {
            if (filterValue === 'all') {
                if (card.classList.contains('featured')) {
                    card.classList.remove('hide');
                    card.classList.add('show');
                    visibleCount++;
                } else {
                    card.classList.add('hide');
                    card.classList.remove('show');
                }
            } else if (card.classList.contains(filterValue) && visibleCount < LIMIT) {
                card.classList.remove('hide');
                card.classList.add('show');
                visibleCount++;
            } else {
                card.classList.add('hide');
                card.classList.remove('show');
            }
        });

        if (noProjectsMsg) {
            noProjectsMsg.style.display = (visibleCount === 0) ? 'block' : 'none';
        }
    };

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            filterProjects(button.getAttribute('data-filter'));
        });
    });

    // Estado inicial: Cargar proyectos destacados
    filterProjects('all');

    // --- 4. SCROLL SUAVE (SMOOTH SCROLL) ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // --- 5. REVELADO AL HACER SCROLL (SCROLL REVEAL) ---
    const reveal = () => {
        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const revealTop = el.getBoundingClientRect().top;
            const revealPoint = 150;

            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('reveal--active');
            }
        });
    };

    window.addEventListener('scroll', reveal);
    reveal(); // Disparo inicial
});

/* ==========================================================================
   FUNCIONES GLOBALES (Fuera del DOMContentLoaded para llamadas inline)
   ========================================================================== */

// 6. LOADER (Se oculta al cargar la página completa)
window.addEventListener('load', () => {
    const loader = document.querySelector('.loader-wrapper');
    if (loader) {
        loader.classList.add('loader--hidden');
    }
});

// 7. PESTAÑAS (ABOUT ME)
function openTab(evt, tabName) {
    const panels = document.getElementsByClassName("tab-panel");
    const btns = document.getElementsByClassName("tab-btn");

    for (let panel of panels) {
        panel.style.display = "none";
        panel.classList.remove("active");
    }
    for (let btn of btns) {
        btn.classList.remove("active");
    }

    const currentTab = document.getElementById(tabName);
    if (currentTab) {
        currentTab.style.display = "block";
        currentTab.classList.add("active");
        evt.currentTarget.classList.add("active");
    }
}

// 8. COPIAR EMAIL AL PORTAPAPELES
function copyEmail() {
    const email = document.getElementById('email-text').innerText;
    navigator.clipboard.writeText(email).then(() => {
        const btn = document.querySelector('.btn--copy');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = "¡Copiado!";
        btn.style.background = "#4ade80"; // Color verde éxito
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = ""; 
        }, 2000);
    });
}


// --- LÓGICA DE SECCIÓN ACTIVA (SCROLL SPY) ---
const navItems = document.querySelectorAll('.navbar__link');
const sections = document.querySelectorAll('section[id], main[id], footer[id]');

const scrollObserver = new IntersectionObserver((entries) => {
    // Buscamos solo la entrada que está cruzando y es visible
    const visibleEntry = entries.find(entry => entry.isIntersecting);

    if (visibleEntry) {
        navItems.forEach(item => {
            const isActive = item.getAttribute('href') === `#${visibleEntry.target.id}`;
            item.classList.toggle('active', isActive);
        });
    }
}, {
    // Margen más equilibrado: detecta la sección que ocupa la parte superior/media
    rootMargin: "-20% 0px -70% 0px", 
    threshold: 0
});


sections.forEach(section => scrollObserver.observe(section));
