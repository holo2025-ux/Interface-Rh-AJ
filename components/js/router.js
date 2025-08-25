class Router {
    constructor(containerId) {
        this.dynamicContent = new DynamicContent(containerId);
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Gérer les clics sur les liens de navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleNavigation(e.target);
            });
        });
    }

    handleNavigation(clickedLink) {
        // Mettre à jour la navigation active
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        clickedLink.classList.add('active');

        // Mettre à jour dynamiquement le bloc .page-title
        const pageName = clickedLink.textContent.trim();
        const pageTitleBlock = document.querySelector('.page-title');
        if (pageTitleBlock) {
            // Mettre à jour le titre
            const h1 = pageTitleBlock.querySelector('h1');
            if (h1) h1.textContent = pageName;

            // Mettre à jour le fil d'Ariane
            const nav = pageTitleBlock.querySelector('nav[aria-label="breadcrumb"]');
            if (nav) {
                nav.innerHTML = `
                    <ol class="breadcrumb">
                        <li class="breadcrumb-item"><a href="#">Accueil</a></li>
                        <li class="breadcrumb-item active" aria-current="page">${pageName}</li>
                    </ol>
                `;
            }
            console.log('Bloc .page-title mis à jour:', pageName);
        } else {
            console.warn('Bloc .page-title non trouvé');
        }

        // Router vers la bonne page
        switch(pageTitle) {
            case 'Gestion du Personnel':
                this.loadEmployeeManagement();
                break;
            case 'Dashboard':
                this.loadDashboard();
                break;
            default:
                this.loadPlaceholder(pageTitle);
        }
    }

    loadEmployeeManagement() {
        this.dynamicContent.loadContent('employee-management.html');
    }

    loadDashboard() {
        this.dynamicContent.updateContent(`
            <div class="dashboard-welcome">
                <h2>Bienvenue sur votre tableau de bord</h2>
                <p>Sélectionnez une option dans le menu pour commencer.</p>
            </div>
        `);
    }

    loadPlaceholder(pageTitle) {
        this.dynamicContent.updateContent(`
            <div class="page-placeholder">
                <h2>${pageTitle}</h2>
                <p>Cette section est en cours de développement.</p>
            </div>
        `);
    }

    // Initialiser avec le contenu par défaut
    init() {
        this.loadDashboard();
    }
}
