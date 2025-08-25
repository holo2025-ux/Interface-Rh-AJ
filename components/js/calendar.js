document.addEventListener('DOMContentLoaded', function() {
    const calendarDays = document.querySelector('.calendar-days');
    const calendarTitle = document.querySelector('.calendar-title');
    const prevButton = document.querySelector('.calendar-nav.prev');
    const nextButton = document.querySelector('.calendar-nav.next');
    const todayButton = document.querySelector('.today-btn');
    const currentDateDisplay = document.querySelector('.current-date');

    let currentDate = new Date();
    let selectedDate = new Date();

    function updateCalendar(date) {
        const year = date.getFullYear();
        const month = date.getMonth();

        // Mise à jour du titre
        const monthNames = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 
                          'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
        calendarTitle.textContent = `${monthNames[month]} ${year}`;

        // Calcul des jours
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startDay = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;
        
        // Générer les jours
        let daysHTML = '';
        
        // Jours vides du début
        for(let i = 0; i < startDay; i++) {
            daysHTML += '<span></span>';
        }

        // Jours du mois
        for(let day = 1; day <= lastDay.getDate(); day++) {
            const currentDay = new Date(year, month, day);
            const isToday = isSameDay(currentDay, new Date());
            const isSelected = isSameDay(currentDay, selectedDate);
            
            daysHTML += `<span class="${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''}"
                              onclick="selectDate(${year}, ${month}, ${day})">${day}</span>`;
        }

        calendarDays.innerHTML = daysHTML;
    }

    function isSameDay(date1, date2) {
        return date1.getDate() === date2.getDate() &&
               date1.getMonth() === date2.getMonth() &&
               date1.getFullYear() === date2.getFullYear();
    }

    function formatDate(date) {
        const day = date.getDate();
        const monthNames = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 
                          'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
        const month = monthNames[date.getMonth()];
        const year = date.getFullYear();
        return `${day} ${month} ${year}`;
    }

    // Navigation dans le calendrier
    prevButton.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        updateCalendar(currentDate);
    });

    nextButton.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        updateCalendar(currentDate);
    });

    todayButton.addEventListener('click', () => {
        currentDate = new Date();
        selectedDate = new Date();
        updateCalendar(currentDate);
        currentDateDisplay.textContent = formatDate(currentDate);
    });

    // Fonction globale pour la sélection de date
    window.selectDate = function(year, month, day) {
        selectedDate = new Date(year, month, day);
        updateCalendar(currentDate);
        currentDateDisplay.textContent = formatDate(selectedDate);
    };

    // Initialisation
    updateCalendar(currentDate);
    currentDateDisplay.textContent = formatDate(currentDate);
});
