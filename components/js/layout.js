document.addEventListener('DOMContentLoaded', function() {
    // Chargement des composants
    loadComponent('sidebar-container', 'components/sidebar.html');
    loadComponent('header-container', 'components/header.html');

    // Fonction pour charger les composants
    function loadComponent(containerId, componentPath) {
        fetch(componentPath)
            .then(response => response.text())
            .then(html => {
                const container = document.getElementById(containerId);
                const tempDiv = document.createElement('div');
                tempDiv.innerHTML = html;
                
                // Extraire le contenu pertinent
                const content = tempDiv.querySelector(containerId === 'sidebar-container' ? '.sidebar' : '.main-header');
                if (content) {
                    container.appendChild(content);
                    container.classList.add('fade-in');
                }
            })
            .catch(error => console.error(`Erreur lors du chargement du composant ${componentPath}:`, error));
    }

    // Gestion du toggle de la sidebar
    document.addEventListener('click', function(e) {
        if (e.target.matches('.sidebar-toggle') || e.target.closest('.sidebar-toggle')) {
            document.getElementById('sidebar-container').classList.toggle('active');
        }
    });

    // Mise à jour du titre de la page
    function updatePageTitle(title) {
        const pageTitle = document.querySelector('.page-title h1');
        if (pageTitle) {
            pageTitle.textContent = title;
        }
    }

    // Fonction pour charger le contenu d'une page
    window.loadPage = function(pagePath, pageTitle) {
        fetch(pagePath)
            .then(response => response.text())
            .then(html => {
                document.getElementById('page-content').innerHTML = html;
                updatePageTitle(pageTitle);
            })
            .catch(error => console.error(`Erreur lors du chargement de la page ${pagePath}:`, error));
    }
});
