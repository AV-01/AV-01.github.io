import { base } from '$app/paths';

let loading;

function configure(Nutshell) {
    if (Nutshell.__blogConfigured) return Nutshell;
    Nutshell.__blogConfigured = true;

    Nutshell.setOptions({
        startOnLoad: false,
        dontEmbedHeadings: true
    });

    // start() prepends Nutshell's stylesheet every time it runs.
    // Inject it once; theme overrides live in app.css.
    const addStyles = Nutshell.addStyles;
    Nutshell.addStyles = () => {
        Nutshell.addStyles = () => {};
        addStyles();
    };

    return Nutshell;
}

function loadNutshell() {
    if (window.Nutshell) return Promise.resolve(configure(window.Nutshell));

    if (!loading) {
        loading = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = `${base}/nutshell.js`;
            script.onload = () => {
                resolve(configure(window.Nutshell));
            };
            script.onerror = () => {
                loading = undefined;
                script.remove();
                reject(new Error('failed to load nutshell'));
            };
            document.head.appendChild(script);
        });
    }

    return loading;
}

function hideCloseAllButton() {
    const button = document.getElementById('nutshell-close-all');
    if (!button) return;
    button.setAttribute('show', 'no');
    button.style.display = 'none';
    button.remove();
}

export async function startNutshell(root, pathname) {
    if (!root) return;
    const Nutshell = await loadNutshell();
    if (pathname !== location.pathname) return;

    // Nutshell records its page URL once when the script evaluates; refresh it
    // so source labels and embed links follow client-side navigation.
    Nutshell.thisPageURL =
        location.protocol + '//' + location.host + location.pathname + location.search;

    // start() resets its open count but can leave the close-all button visible.
    hideCloseAllButton();
    Nutshell.start(root);
}

export function stopNutshell() {
    if (typeof window === 'undefined' || !window.Nutshell) return;
    if (window.Nutshell._nutshellsOpen) window.Nutshell.closeAllNutshells();
    window.Nutshell._nutshellsOpen = 0;
    hideCloseAllButton();
}
