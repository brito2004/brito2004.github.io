// Language switching. English is read from index.html; the other languages come from translations.js.
(() => {
    const STORAGE_KEY = 'lang';
    const CV_FILES = {
        pt: 'docs/MatheusBrito_Engenheiro_de_Dados_PT.pdf',
        en: 'docs/MatheusBrito_Data_Engineer_EN.pdf',
        es: 'docs/MatheusBrito_Data_Engineer_EN.pdf'
    };
    const HTML_LANG = { pt: 'pt-BR', en: 'en', es: 'es' };

    const elements = [...document.querySelectorAll('[data-key]')];
    const buttons = document.querySelectorAll('[data-lang]');

    // data-attr: translate that attribute instead of the element's text.
    const read = (el) => el.dataset.attr ? el.getAttribute(el.dataset.attr) : el.textContent;
    const write = (el, text) => {
        if (el.dataset.attr) el.setAttribute(el.dataset.attr, text);
        else el.textContent = text;
    };

    const english = Object.fromEntries(elements.map((el) => [el.dataset.key, read(el)]));
    const texts = { en: english, ...translations };

    const isSupported = (lang) => Object.hasOwn(CV_FILES, lang ?? '');

    // Storage can be blocked by the browser; the site must work without it.
    const loadChoice = () => {
        try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
    };
    const saveChoice = (lang) => {
        try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* ignore */ }
    };

    // Priority: ?lang= in the URL, previous choice, browser language, English.
    const detectLanguage = () => {
        const candidates = [
            new URLSearchParams(location.search).get('lang'),
            loadChoice(),
            (navigator.language || '').slice(0, 2).toLowerCase()
        ];
        return candidates.find(isSupported) || 'en';
    };

    const setLanguage = (lang) => {
        elements.forEach((el) => write(el, texts[lang][el.dataset.key] ?? english[el.dataset.key]));
        document.documentElement.lang = HTML_LANG[lang];
        document.getElementById('cv-link').href = CV_FILES[lang];
        buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
    };

    buttons.forEach((button) => button.addEventListener('click', () => {
        saveChoice(button.dataset.lang);
        setLanguage(button.dataset.lang);
    }));

    setLanguage(detectLanguage());
})();
