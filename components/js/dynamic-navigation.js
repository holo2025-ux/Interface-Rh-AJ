class DynamicNavigationHandler {
    constructor() {
        // Sélection des éléments principaux
        this.mainContent = document.querySelector('.content-container');
        this.pageTitle = document.querySelector('.page-title h1');
        this.breadcrumb = document.querySelector('.page-title nav');
        this.sidebarLinks = document.querySelectorAll('.sidebar .nav-link');
        this.init();
    }

    init() {
        // Intercepter les clics sur les liens de la sidebar
        document.querySelectorAll('.sidebar .nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                const pageName = link.textContent.trim();
                this.loadPage(href, pageName);
                
                // Mettre à jour la classe active
                document.querySelectorAll('.sidebar .nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });
    }

    async loadPage(url, pageName) {
        if (!this.mainContent) {
            console.error('Conteneur principal non trouvé');
            return;
        }

        try {
            // Ajouter une classe pour l'animation de transition
            this.mainContent.classList.add('content-loading');

            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const html = await response.text();
            
            // Extraire le contenu de la nouvelle page
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            const newContentContainer = doc.querySelector('.content-container');
            
            if (!newContentContainer) {
                throw new Error('Conteneur de contenu non trouvé dans la page cible');
            }

            const newContent = newContentContainer.innerHTML;

            // Mettre à jour le contenu avec animation
            setTimeout(() => {
                // Mettre à jour le titre et le fil d'Ariane
                this.updatePageTitle(pageName);
                
                // Mettre à jour le contenu
                this.mainContent.innerHTML = newContent;
                
                // Mettre à jour l'URL sans recharger la page
                history.pushState({}, pageName, url);
                
                // Retirer la classe de chargement
                this.mainContent.classList.remove('content-loading');
            }, 300);

        } catch (error) {
            console.error('Erreur lors du chargement de la page:', error);
            this.mainContent.classList.remove('content-loading');
        }
    }

    updatePageTitle(pageName) {
        if (!pageName) {
            console.warn('Nom de page non fourni pour la mise à jour du titre');
            return;
        }

        // Mettre à jour le titre
        if (this.pageTitle) {
            this.pageTitle.textContent = pageName;
            console.log('Titre mis à jour:', pageName);
        } else {
            console.warn('Élément de titre non trouvé dans le DOM');
        }
        
        // Mettre à jour le fil d'Ariane
        if (this.breadcrumb) {
            this.breadcrumb.innerHTML = `
                <ol class="breadcrumb">
                    <li class="breadcrumb-item"><a href="dashboard.html">Accueil</a></li>
                    <li class="breadcrumb-item active" aria-current="page">${pageName}</li>
                </ol>
            `;
            console.log('Fil d\'ariane mis à jour');
        } else {
            console.warn('Élément de fil d\'ariane non trouvé dans le DOM');
        }
    }
}

// Initialiser la navigation dynamique quand le DOM est chargé
document.addEventListener('DOMContentLoaded', () => {
    new DynamicNavigationHandler();
});
