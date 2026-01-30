// src/content/dyslexia_font.js

const DYSLEXIA_STYLE_ID = 'neuro-dyslexia-font';

function enableDyslexiaFont() {
    if (document.getElementById(DYSLEXIA_STYLE_ID)) return;

    const style = document.createElement('style');
    style.id = DYSLEXIA_STYLE_ID;
    
    // We load the font from a free CDN and force apply it to EVERYTHING
    style.textContent = `
        @font-face {
            font-family: 'OpenDyslexic';
            src: url('https://cdn.jsdelivr.net/npm/opendyslexic@2.1.0-beta1/resources/OpenDyslexic-Regular.woff2') format('woff2');
            font-weight: normal;
            font-style: normal;
        }

        /* Force Apply to All Elements */
        *:not(i):not([class*="icon"]) {
            font-family: 'OpenDyslexic', sans-serif !important;
            letter-spacing: 0.5px !important;
            word-spacing: 2px !important;
            line-height: 1.6 !important;
        }
    `;

    document.head.appendChild(style);
    console.log("Neuro-Bridge: OpenDyslexic Font Enabled");
}

function disableDyslexiaFont() {
    const style = document.getElementById(DYSLEXIA_STYLE_ID);
    if (style) {
        style.remove();
        console.log("Neuro-Bridge: OpenDyslexic Font Disabled");
    }
}