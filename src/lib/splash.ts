// Shared state between the splash screen and the hero entrance animation.
// The module lives for the whole browser session, so the splash only plays
// on a full page load — not again when navigating back to the home page.
// sessionStorage also skips it when the page is reloaded in the same tab.

const EVENT = "splash:done";

const STORAGE_KEY = "splash-seen";

/** Inline script for the document: marks <html> so CSS hides the splash before the first paint */
export const splashSeenScript = `try{if(sessionStorage.getItem("${STORAGE_KEY}"))document.documentElement.dataset.splashSeen=""}catch{}`;

let played = false;

export function splashSeen() {
    return document.documentElement.dataset.splashSeen !== undefined;
}

export function hasSplashPlayed() {
    return played;
}

/** The visit started on another page: the splash should not play later */
export function skipSplash() {
    played = true;
}

export function markSplashDone() {
    played = true;
    try {
        sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
        // Storage can be blocked — the splash simply plays again next time
    }
    window.dispatchEvent(new Event(EVENT));
}

export function onSplashDone(callback: () => void) {
    if (played) {
        callback();
        return () => {};
    }

    window.addEventListener(EVENT, callback, { once: true });
    return () => window.removeEventListener(EVENT, callback);
}
