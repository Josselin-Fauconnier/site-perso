const trad = {
    fr: {
        'other-language': 'EN',
        'switch-language': 'Passer en anglais',
        'theme-dark': 'Sombre',
        'theme-light': 'Clair',
        'switch-to-dark': 'Passer en mode sombre',
        'switch-to-light': 'Passer en mode clair',
    },

    en: {
        'other-language': 'FR',
        'switch-language': 'Switch to French',
        'theme-dark': 'Dark',
        'theme-light': 'Light',
        'switch-to-dark': 'Switch to dark mode',
        'switch-to-light': 'Switch to light mode',
    }
};

/**
 * Retourne les textes dans la langue de la page, ou en français si elle n'est pas traduite.
 *
 * @returns {Object<string, string>} 
 */
function getTexts() {
    return trad[document.documentElement.lang] ?? trad.fr;
}
