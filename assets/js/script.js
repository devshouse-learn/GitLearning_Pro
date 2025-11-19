/* ============================================
   GITLEARNING PRO - SCRIPT PRINCIPAL
   ============================================ */

// Elementos del DOM
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.section');
const sectionTitle = document.getElementById('section-title');

// Mapeo de secciones
const sectionMap = {
    'dashboard': { id: 'dashboard-section', title: 'Dashboard' },
    'lessons': { id: 'lessons-section', title: '📚 Lecciones' },
    'quizzes': { id: 'quizzes-section', title: '🧠 Quizzes' },
    'videos': { id: 'videos-section', title: '🎬 Videos' },
    'glossary': { id: 'glossary-section', title: '📖 Glosario' },
    'profile': { id: 'profile-section', title: '👤 Mi Perfil' },
    'about': { id: 'about-section', title: 'ℹ️ Acerca de' }
};

// Función para navegar entre secciones
function navigateToSection(sectionKey) {
    // Ocultar todas las secciones
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Remover clase active de todos los items del nav
    navItems.forEach(item => {
        item.classList.remove('active');
    });

    // Mostrar la sección seleccionada
    const sectionData = sectionMap[sectionKey];
    if (sectionData) {
        const targetSection = document.getElementById(sectionData.id);
        if (targetSection) {
            targetSection.classList.add('active');
            sectionTitle.textContent = sectionData.title;
        }

        // Marcar el item del nav como activo
        const activeNavItem = document.querySelector(`[data-section="${sectionKey}"]`);
        if (activeNavItem) {
            activeNavItem.classList.add('active');
        }
    }

    // Scroll al inicio del contenido
    document.querySelector('.content-area').scrollTop = 0;
}

// Función global para navegación desde botones
function navigateTo(sectionKey) {
    navigateToSection(sectionKey);
}

// Event listeners para los items del nav
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionKey = item.getAttribute('data-section');
        navigateToSection(sectionKey);
    });
});

// Inicializar con la sección dashboard
document.addEventListener('DOMContentLoaded', () => {
    navigateToSection('dashboard');
});

/* ============================================
   FUNCIONALIDADES AVANZADAS
   ============================================ */

// Sistema de progreso simulado
class ProgressTracker {
    constructor() {
        this.progress = {
            lessons: 25,
            quizzes: 75,
            videos: 62.5,
            avgScore: 8.0
        };
    }

    updateProgress(type, value) {
        if (this.progress.hasOwnProperty(type)) {
            this.progress[type] = Math.min(value, 100);
            this.saveProgress();
            return true;
        }
        return false;
    }

    getProgress(type) {
        return this.progress[type] || 0;
    }

    saveProgress() {
        localStorage.setItem('gitlearning_progress', JSON.stringify(this.progress));
    }

    loadProgress() {
        const saved = localStorage.getItem('gitlearning_progress');
        if (saved) {
            this.progress = JSON.parse(saved);
        }
    }
}

// Instanciar el tracker
const tracker = new ProgressTracker();
tracker.loadProgress();

// Sistema de búsqueda (para futuras extensiones)
class SearchEngine {
    constructor() {
        this.content = [
            { title: 'Introducción a Git', type: 'lesson', keywords: ['git', 'introducción', 'basics'] },
            { title: 'Comandos Básicos', type: 'lesson', keywords: ['comandos', 'git', 'add', 'commit'] },
            { title: 'Ramas y Merges', type: 'lesson', keywords: ['ramas', 'branch', 'merge'] },
            { title: 'Quiz 1: Conceptos Básicos', type: 'quiz', keywords: ['quiz', 'conceptos', 'básicos'] },
            { title: 'Quiz 2: Comandos Git', type: 'quiz', keywords: ['quiz', 'comandos', 'git'] }
        ];
    }

    search(query) {
        const q = query.toLowerCase();
        return this.content.filter(item => 
            item.title.toLowerCase().includes(q) ||
            item.keywords.some(keyword => keyword.toLowerCase().includes(q))
        );
    }
}

const searchEngine = new SearchEngine();

/* ============================================
   ANIMACIONES Y EFECTOS
   ============================================ */

// Efecto de fade-in al cargar la página
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Smooth scroll para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && !href.includes('section')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

/* ============================================
   GESTIÓN DE TEMAS (Dark Mode)
   ============================================ */

class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem('gitlearning_theme') || 'light';
        this.applyTheme();
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        this.applyTheme();
        localStorage.setItem('gitlearning_theme', this.theme);
    }

    applyTheme() {
        if (this.theme === 'dark') {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
    }

    getTheme() {
        return this.theme;
    }
}

const themeManager = new ThemeManager();

/* ============================================
   NOTIFICACIONES Y ALERTAS
   ============================================ */

class Notification {
    static show(message, type = 'info', duration = 3000) {
        const notif = document.createElement('div');
        notif.className = `notification notification-${type}`;
        notif.textContent = message;
        notif.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#2563eb'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notif);
        
        setTimeout(() => {
            notif.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notif.remove(), 300);
        }, duration);
    }

    static success(message) {
        this.show(message, 'success');
    }

    static error(message) {
        this.show(message, 'error');
    }

    static info(message) {
        this.show(message, 'info');
    }
}

// Agregar animaciones de notificación
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

/* ============================================
   EVENTOS DE USUARIO
   ============================================ */

// Simular click en botones de Quiz
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        if (this.textContent.includes('Comenzar')) {
            Notification.success('¡Quiz iniciado! Buena suerte.');
        } else if (this.textContent.includes('Repetir')) {
            Notification.info('Reiniciando quiz...');
        }
    });
});

/* ============================================
   INICIALIZACIÓN
   ============================================ */

console.log('GitLearning Pro v1.0 - Cargado correctamente');

// Información de la aplicación
const appInfo = {
    name: 'GitLearning Pro',
    version: '1.0',
    author: 'GitLearning Team',
    description: 'Plataforma educativa para aprender Git desde cero',
    features: [
        'Lecciones interactivas',
        'Quizzes con seguimiento',
        'Videos tutoriales',
        'Glosario completo',
        'Sistema de progreso',
        'Logros desbloqueables'
    ]
};

console.log(`
╔════════════════════════════════════════╗
║  ${appInfo.name} v${appInfo.version}                    ║
║  ${appInfo.description}  ║
╚════════════════════════════════════════╝
`);
