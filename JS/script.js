/**
 * Applique le thème sauvegardé dans le localStorage dès le chargement du script,
 * et expose getSystemTheme sur window pour les autres scripts.
 */
(function() {

    /**
     * Détecte le thème de couleur préféré du système de l'utilisateur .
     *
     * @returns {'dark' | 'light'} 'dark' si le système est en mode sombre, sinon 'light'.
     */

    function getSystemTheme() {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    const savedTheme = localStorage.getItem('portfolio-theme');

    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    window.getSystemTheme = getSystemTheme;
})();

const ACTIVITY_START_DATE = '2025-06-30';

/**
 * Calcule le temps écoulé entre la date de la pratique regulière de la programmation et aujourd'hui.
 *
 * @param {string} startDateStr - Date de début au format 'AAAA-MM-JJ'.
 * @returns {{months: number, days: number}} Le nombre de mois complets et de jours restants.
 */

function getActivityDuration(startDateStr) {
    const start = new Date(startDateStr);
    const now = new Date();

    let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
    let days = now.getDate() - start.getDate();

    if (days < 0) {
        months--;
        const previousMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += previousMonth.getDate();
    }

    return { months, days };
}

/**
 * Formate une durée en texte lisible, en français ou en anglais.
 *
 * @param {number} months - Nombre de mois.
 * @param {number} days - Nombre de jours.
 * @param {string} [lang] - Code de langue : 'en' pour l'anglais, toute autre valeur donne du français.
 * @returns {string} La durée formatée, par exemple "4 mois et 1 jour" ou "4 months and 1 day".
 */

function formatActivityDuration(months, days, lang) {
    if (lang === 'en') {
        const monthLabel = months === 1 ? 'month' : 'months';
        const dayLabel = days === 1 ? 'day' : 'days';
        return `${months} ${monthLabel} and ${days} ${dayLabel}`;
    }
    const dayLabel = days === 1 ? 'jour' : 'jours';
    return `${months} mois et ${days} ${dayLabel}`;
}


document.addEventListener('DOMContentLoaded', () => {
    const activityDurationEl = document.getElementById('activity-duration');
    if (activityDurationEl) {
        const lang = document.documentElement.lang || 'fr';
        const { months, days } = getActivityDuration(ACTIVITY_START_DATE);
        activityDurationEl.textContent = formatActivityDuration(months, days, lang);
    }
});



