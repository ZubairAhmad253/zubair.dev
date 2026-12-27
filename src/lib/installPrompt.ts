type InstallPromptEvent = Event & { prompt: () => Promise<unknown> };

declare global {
    interface Window {
        installPrompt?: InstallPromptEvent;
    }
}

/**
 * Inline script for the document: Chrome announces that the site can be installed only once, often before
 * React has loaded, so the event is kept until the visitor presses "Install App".
 */
export const installPromptScript = `addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.installPrompt=e})`;

/** Opens the browser's own install dialog. Returns false when the browser does not offer one (e.g. iPhone). */
export function openInstallPrompt() {
    const event = window.installPrompt;
    if (!event) return false;

    // Each event can be used only once
    window.installPrompt = undefined;
    void event.prompt();
    return true;
}

/** How to install by hand in this browser */
export function installSteps() {
    const agent = navigator.userAgent;
    // iPads report themselves as a Mac, but only they have a touch screen
    const isApple = /iPhone|iPad|iPod/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1);

    if (isApple) return "Tap the Share button in your browser, then “Add to Home Screen”.";
    if (/Android/.test(agent)) return "Open the browser menu (⋮), then tap “Install app” or “Add to Home screen”.";
    return "Open this site in Chrome or Edge and click the install icon in the address bar. On a phone, use “Add to Home Screen”.";
}
