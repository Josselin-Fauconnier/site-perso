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
    // Découpage manuel pour éviter que new Date('AAAA-MM-JJ') soit interprété en UTC.
    const [startYear, startMonth, startDay] = startDateStr.split('-').map(Number);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    /**
     * Retourne la date de départ décalée de n mois, ramenée au dernier jour
     * du mois si ce jour n'existe pas (ex. 30 février → 28 février).
     *
     * @param {number} n - Nombre de mois à ajouter à la date de départ.
     * @returns {Date} La date anniversaire correspondante.
     */
    function getAnniversary(n) {
        const lastDayOfMonth = new Date(startYear, startMonth - 1 + n + 1, 0).getDate();
        return new Date(startYear, startMonth - 1 + n, Math.min(startDay, lastDayOfMonth));
    }

    let months = (today.getFullYear() - startYear) * 12 + (today.getMonth() - (startMonth - 1));

    if (getAnniversary(months) > today) {
        months--;
    }

    const MS_PER_DAY = 24 * 60 * 60 * 1000;
    const days = Math.round((today - getAnniversary(months)) / MS_PER_DAY);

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



