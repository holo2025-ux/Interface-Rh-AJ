class DynamicContent {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.loadingTemplate = `
            <div class="dynamic-loading">
                <div class="spinner-border text-primary" role="status">
                    <span class="visually-hidden">Chargement...</span>
                </div>
            </div>
        `;
        this.errorTemplate = `
            <div class="dynamic-error">
                <i class="fas fa-exclamation-circle"></i>
                <p>Une erreur est survenue lors du chargement du contenu.</p>
                <button class="btn btn-primary btn-retry">Réessayer</button>
            </div>
        `;
    }

    // Afficher l'indicateur de chargement
    showLoading() {
        this.container.innerHTML = this.loadingTemplate;
    }

    // Afficher un message d'erreur
    showError(error) {
        this.container.innerHTML = this.errorTemplate;
        const retryButton = this.container.querySelector('.btn-retry');
        if (retryButton && this.lastLoadAttempt) {
            retryButton.addEventListener('click', () => this.loadContent(this.lastLoadAttempt));
        }
        console.error('Erreur de chargement:', error);
    }

    // Charger le contenu depuis une URL
    async loadContent(url, options = {}) {
        this.lastLoadAttempt = url;
        this.showLoading();

        try {
            const response = await fetch(url, options);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const content = await response.text();
            this.updateContent(content);
            return true;
        } catch (error) {
            this.showError(error);
            return false;
        }
    }

    // Mettre à jour le contenu avec une animation
    updateContent(content) {
        this.container.style.opacity = '0';
        setTimeout(() => {
            this.container.innerHTML = content;
            this.container.style.opacity = '1';
            // Déclencher un événement personnalisé
            this.container.dispatchEvent(new CustomEvent('contentLoaded'));
        }, 200);
    }

    // Charger du contenu avec des paramètres
    async loadContentWithParams(url, params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const fullUrl = `${url}${queryString ? '?' + queryString : ''}`;
        return this.loadContent(fullUrl);
    }

    // Mettre à jour une section spécifique
    updateSection(sectionId, content) {
        const section = this.container.querySelector(`#${sectionId}`);
        if (section) {
            section.style.opacity = '0';
            setTimeout(() => {
                section.innerHTML = content;
                section.style.opacity = '1';
                section.dispatchEvent(new CustomEvent('sectionUpdated'));
            }, 200);
            return true;
        }
        return false;
    }
}

// Créer des styles pour le composant
const style = document.createElement('style');
style.textContent = `
    .dynamic-loading {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 200px;
        background: rgba(255, 255, 255, 0.8);
    }

    .dynamic-error {
        text-align: center;
        padding: 2rem;
        color: #dc3545;
    }

    .dynamic-error i {
        font-size: 3rem;
        margin-bottom: 1rem;
    }

    .dynamic-error .btn-retry {
        margin-top: 1rem;
    }

    [data-dynamic-content] {
        transition: opacity 0.2s ease-in-out;
    }
`;
document.head.appendChild(style);

// Exemple d'utilisation:
/*
const dynamicContent = new DynamicContent('content-container');

// Charger du contenu
dynamicContent.loadContent('/api/content');

// Charger avec des paramètres
dynamicContent.loadContentWithParams('/api/content', {
    category: 'news',
    page: 1
});

// Mettre à jour une section
dynamicContent.updateSection('news-section', '<h2>Nouvelles actualisées</h2>');

// Écouter les événements
document.getElementById('content-container').addEventListener('contentLoaded', () => {
    console.log('Contenu chargé avec succès !');
});
*/
