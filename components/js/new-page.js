document.addEventListener('DOMContentLoaded', function() {
    // Gestionnaire de la sidebar
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const appContainer = document.querySelector('.app-container');
    const mainContent = document.querySelector('.main-content');
    
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            appContainer.classList.toggle('sidebar-collapsed');
            mainContent.classList.toggle('expanded');
        });
    }

    // Génération du calendrier
    function generateCalendar() {
        const calendarDays = document.querySelector('.calendar-days');
        if (!calendarDays) return;

        const date = new Date();
        const year = date.getFullYear();
        const month = date.getMonth();
        
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const firstDayIndex = firstDay.getDay();

        let days = '';
        
        // Jours du mois précédent
        for (let x = firstDayIndex; x > 0; x--) {
            days += `<div class="calendar-day prev-month"></div>`;
        }

        // Jours du mois actuel
        for (let i = 1; i <= daysInMonth; i++) {
            if (i === date.getDate()) {
                days += `<div class="calendar-day current-day">${i}</div>`;
            } else {
                days += `<div class="calendar-day">${i}</div>`;
            }
        }

        calendarDays.innerHTML = days;
    }

    // Initialiser le calendrier
    generateCalendar();

    // Gestion du menu profil
    const profileButton = document.querySelector('.user-profile-button');
    const profileDropdown = document.querySelector('#profileDropdown');
    const profileContainer = document.querySelector('#profileContainer');

    if (profileButton && profileDropdown) {
        profileButton.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            profileDropdown.classList.toggle('show');
        });

        // Empêcher la fermeture lors du clic dans le dropdown
        profileDropdown.addEventListener('click', function(e) {
            e.stopPropagation();
        });

        // Fermer le menu quand on clique en dehors
        document.addEventListener('click', function(e) {
            if (!profileContainer.contains(e.target)) {
                profileDropdown.classList.remove('show');
            }
        });

        // Gestion des liens du menu
        const dropdownLinks = profileDropdown.querySelectorAll('a');
        dropdownLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                // Ajouter ici la logique pour chaque action
                profileDropdown.classList.remove('show');
            });
        });
    }

    // Gestion de la recherche
    const searchInput = document.querySelector('.search-input');
    const searchClear = document.querySelector('.search-clear');
    
    if (searchInput && searchClear) {
        searchInput.addEventListener('input', function() {
            searchClear.style.opacity = this.value ? '1' : '0';
        });

        searchClear.addEventListener('click', function() {
            searchInput.value = '';
            searchInput.focus();
            this.style.opacity = '0';
        });
    }
});

 // Graphique circulaire
        const pieCtx = document.getElementById('pieChart').getContext('2d');
        new Chart(pieCtx, {
            type: 'pie',
            data: {
                labels: ['RH', 'Juridique', 'Admin'],
                datasets: [{
                    data: [60, 25, 15],
                    backgroundColor: ['#0d6efd', '#ffc107', '#198754'],
                }]
            },
            options: {
                plugins: { legend: { display: false } },
                responsive: false,
            }
        });

        // Graphique courbe
        const lineCtx = document.getElementById('lineChart').getContext('2d');
        new Chart(lineCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août'],
                datasets: [{
                    label: 'Recrutements',
                    data: [2, 3, 4, 2, 5, 6, 3, 4],
                    borderColor: '#0d6efd',
                    backgroundColor: 'rgba(13,110,253,0.1)',
                    fill: true,
                    tension: 0.3
                }]
            },
            options: {
                plugins: { legend: { display: false } },
                responsive: false,
                scales: { y: { beginAtZero: true } }
            }
        });

        // Diagramme en barres
        const barCtx = document.getElementById('barChart').getContext('2d');
        new Chart(barCtx, {
            type: 'bar',
            data: {
                labels: ['RH', 'Juridique', 'Admin'],
                datasets: [{
                    label: 'Effectif',
                    data: [60, 25, 15],
                    backgroundColor: ['#0d6efd', '#ffc107', '#198754'],
                }]
            },
            options: {
                plugins: { legend: { display: false } },
                responsive: false,
                scales: { y: { beginAtZero: true } }
            }
        });
/*Chargement dynamique des éléments dans le dynamique content*/
window.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.sidebar-main .nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const url = link.getAttribute('href');
            fetch(url)
                .then(response => response.text())
                .then(html => {
                    // Crée un conteneur temporaire pour parser le HTML
                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = html;
                    // Récupère le contenu principal à afficher
                    const newContent = tempDiv.querySelector('.content-cont');
                    if (newContent) {
                        document.querySelector('.content-cont').innerHTML = newContent.innerHTML;
                    } else {
                        document.querySelector('.content-cont').innerHTML = '<div style="padding:2em;text-align:center;">Contenu non disponible</div>';
                    }
                })
                .catch(() => {
                    document.querySelector('.content-cont').innerHTML = '<div style="padding:2em;text-align:center;">Erreur de chargement</div>';
                });
        });
    });
});
