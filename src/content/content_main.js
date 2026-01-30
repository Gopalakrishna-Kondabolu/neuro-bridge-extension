console.log("Neuro-Bridge: Content Manager Loaded");

// 1. Listen for messages from the Popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

    // Handle Bionic Reading Command
    if (request.action === "toggleBionic") {
        if (request.value) {
            console.log("Neuro-Bridge: Enabling Bionic Reading...");
            // Check if the function exists (it will be in bionic_reader.js)
            if (typeof enableBionicReading === 'function') {
                enableBionicReading();
            } else {
                console.error("Error: enableBionicReading function not found.");
            }
        } else {
            console.log("Neuro-Bridge: Disabling Bionic Reading...");
            if (typeof disableBionicReading === 'function') {
                disableBionicReading();
            }
        }
    }

    // Handle Visualizer Command
    if (request.action === "triggerVisualization") {
        console.log("Neuro-Bridge: Visualizer Triggered");
        if (typeof createVisualExplanation === 'function') {
            createVisualExplanation(request.selection);
        }
    }
    // Handle Focus Ruler
    if (request.action === "toggleRuler") {
        if (request.value) enableFocusRuler();
        else disableFocusRuler();
    }

    // Handle Speech
    if (request.action === "startSpeech") {
        startNeuroSpeech();
    }
    if (request.action === "stopSpeech") {
        stopNeuroSpeech();
    }

    // Handle Dyslexia Font
    if (request.action === "toggleFont") {
        if (request.value) enableDyslexiaFont();
        else disableDyslexiaFont();
    }
    // Handle Sensory Shield Command
    if (request.action === "toggleShield") {
        if (request.value) {
            console.log("Neuro-Bridge: Enabling Sensory Shield...");
            if (typeof enableSensoryShield === 'function') {
                enableSensoryShield();
            }
        } else {
            console.log("Neuro-Bridge: Disabling Sensory Shield...");
            if (typeof disableSensoryShield === 'function') {
                disableSensoryShield();
            }
        }
    }
});

// 2. Auto-Load Settings on Page Refresh
// If you enabled Bionic Reading yesterday, it should still be on when you refresh today.
chrome.storage.local.get(['bionicEnabled', 'shieldEnabled'], (data) => {
    if (data.bionicEnabled) {
        // Slight delay to ensure page DOM is ready
        setTimeout(() => {
            if (typeof enableBionicReading === 'function') enableBionicReading();
        }, 500);
    }
    if (data.shieldEnabled) {
        setTimeout(() => {
            if (typeof enableSensoryShield === 'function') enableSensoryShield();
        }, 500);
    }
    
    if (data.fontEnabled) {
        setTimeout(() => {
            if (typeof enableDyslexiaFont === 'function') enableDyslexiaFont();
        }, 500);
    }
});
