// src/content/focus_ruler.js

let rulerActive = false;
let rulerElement = null;

function enableFocusRuler() {
    if (rulerActive) return;
    rulerActive = true;

    // Create the ruler element
    rulerElement = document.createElement('div');
    rulerElement.id = 'neuro-focus-ruler';
    
    // Style it: A highlight bar with dimmed background effect
    // We actually use a massive border to simulate dimming everything ELSE
    rulerElement.style.cssText = `
        position: fixed;
        left: 0;
        top: 0;
        width: 100vw;
        height: 60px; /* Height of the reading line */
        pointer-events: none; /* Let clicks pass through */
        z-index: 2147483640;
        box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.5); /* Dims the rest of screen */
        border: 2px solid rgba(255, 255, 200, 0.3);
        background: rgba(255, 255, 255, 0.05);
        transition: top 0.1s ease-out;
    `;

    document.body.appendChild(rulerElement);

    // Add Mouse Listener
    document.addEventListener('mousemove', moveRuler);
    console.log("Neuro-Bridge: Focus Ruler Enabled");
}

function disableFocusRuler() {
    if (!rulerActive) return;
    rulerActive = false;

    if (rulerElement) {
        rulerElement.remove();
        rulerElement = null;
    }

    document.removeEventListener('mousemove', moveRuler);
    console.log("Neuro-Bridge: Focus Ruler Disabled");
}

function moveRuler(e) {
    if (rulerElement) {
        // Center the ruler on the mouse cursor
        rulerElement.style.top = (e.clientY - 30) + 'px';
    }
}