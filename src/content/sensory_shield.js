// src/content/sensory_shield.js

let shieldObserver = null;
const SHIELD_STYLE_ID = 'neuro-bridge-shield-style';

// 1. THE AGGRESSIVE CSS (The first line of defense)
// We use !important everywhere and push elements off-screen.
const AGGRESSIVE_CSS = `
    /* Generic Ad Patterns */
    .ad, .ads, .banner, [class*="ad-"], [id*="ad-"], [class*="banner"],
    [id*="google_ads"], [id*="div-gpt-ad"], [class*="sponsored"],
    
    /* Specific nasty targets (TOI etc) */
    iframe[title*="advertisement"], iframe[src*="doubleclick"],
    [data-ad-slot], .top-ad, .bottom-ad, .right-ad, #masthead-ad,
    
    /* Distractions */
    .social-share, .comment-section, aside, .sidebar, footer,
    .sticky, .fixed, .floating, .newsletter-signup, .popup, .overlay {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        height: 0 !important;
        width: 0 !important;
        pointer-events: none !important;
        position: absolute !important;
        left: -9999px !important;
        top: -9999px !important;
        z-index: -9999 !important;
    }

    /* Layout Fixes for readable content */
    body { background-color: #fdfaf6 !important; overflow-x: hidden !important; }
    main, article, .content, .post, #content, .main-container {
        max-width: 900px !important; margin: 0 auto !important; display: block !important;
    }
`;

// 2. THE JS NUKE (The second line of defense)
// This function actively hunts down ad elements and removes them from the DOM.
function nukeAds() {
    // A list of aggressive selectors to hunt for
    const adSelectors = [
        'iframe[src*="ads"]',
        'iframe[id*="google"]',
        'div[id*="div-gpt-ad"]',
        'div[class*="ad-container"]',
        '.ad-slot',
        // Add specific TOI containers if known, e.g., some specific wrapper IDs
    ];

    adSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            // Don't just hide it, remove it completely from the memory.
            el.remove(); 
        });
    });
    console.log("Neuro-Bridge: Nuked tracked ad elements.");
}

// Function to Turn ON the Shield
function enableSensoryShield() {
    if (document.getElementById(SHIELD_STYLE_ID)) return;

    // A. Inject CSS
    const style = document.createElement('style');
    style.id = SHIELD_STYLE_ID;
    style.textContent = AGGRESSIVE_CSS;
    document.head.appendChild(style);

    // B. Run initial Nuke
    nukeAds();

    // C. Start the Observer (Watch for re-injected ads)
    // This runs the nukeAds function every time the page changes.
    shieldObserver = new MutationObserver(() => {
        nukeAds();
    });
    shieldObserver.observe(document.body, { childList: true, subtree: true });

    console.log("Neuro-Bridge: Aggressive Shield Activated.");
}

// Function to Turn OFF the Shield
function disableSensoryShield() {
    // A. Remove CSS
    const style = document.getElementById(SHIELD_STYLE_ID);
    if (style) style.remove();

    // B. Stop Observer
    if (shieldObserver) {
        shieldObserver.disconnect();
        shieldObserver = null;
    }
    console.log("Neuro-Bridge: Shield Deactivated.");
}