document.addEventListener('DOMContentLoaded', () => {
    const bionicToggle = document.getElementById('bionicToggle');
    const shieldToggle = document.getElementById('shieldToggle');
    const statusMessage = document.getElementById('statusMessage');
    const rulerToggle = document.getElementById('rulerToggle');
    const speechStart = document.getElementById('speechStart');
    const speechStop = document.getElementById('speechStop');
    const fontToggle = document.getElementById('fontToggle');
    

    // 1. Load saved settings from memory when popup opens
    chrome.storage.local.get(['bionicEnabled', 'shieldEnabled'], (data) => {
        if (bionicToggle) bionicToggle.checked = data.bionicEnabled || false;
        if (shieldToggle) shieldToggle.checked = data.shieldEnabled || false;
         if (fontToggle) fontToggle.checked = data.fontEnabled || false;
    });

    // 2. Focus Ruler Listener
    if (rulerToggle) {
        rulerToggle.addEventListener('change', () => {
            const isEnabled = rulerToggle.checked;
            sendMessageToContentScript({ action: 'toggleRuler', value: isEnabled });
        });
    }

    // 3. Speech Listeners
    if (speechStart) {
        speechStart.addEventListener('click', () => {
            sendMessageToContentScript({ action: 'startSpeech' });
            updateStatus("Reading Aloud...");
        });
    }

    if (speechStop) {
        speechStop.addEventListener('click', () => {
            sendMessageToContentScript({ action: 'stopSpeech' });
            updateStatus("Speech Stopped");
        });
    }

    // 4. Listen for Bionic Toggle Click
    if (bionicToggle) {
        bionicToggle.addEventListener('change', () => {
            const isEnabled = bionicToggle.checked;

            // Save to memory
            chrome.storage.local.set({ bionicEnabled: isEnabled });

            // Send command to the active tab
            sendMessageToContentScript({ action: 'toggleBionic', value: isEnabled });
            updateStatus(isEnabled ? "Bionic Mode On" : "Bionic Mode Off");
        });
    }

    // 5. Listen for Sensory Shield Toggle Click
    if (shieldToggle) {
        shieldToggle.addEventListener('change', () => {
            const isEnabled = shieldToggle.checked;

            // Save to memory
            chrome.storage.local.set({ shieldEnabled: isEnabled });

            // Send command to the active tab
            sendMessageToContentScript({ action: 'toggleShield', value: isEnabled });
            updateStatus(isEnabled ? "Shield Active" : "Shield Deactivated");
        });
    }
if (fontToggle) {
    fontToggle.addEventListener('change', () => {
        const isEnabled = fontToggle.checked;
        
        // Save
        chrome.storage.local.set({ fontEnabled: isEnabled });
        
        // Send
        sendMessageToContentScript({ action: 'toggleFont', value: isEnabled });
    });
}
    // Helper function to send messages to the active browser tab
    function sendMessageToContentScript(message) {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (tabs[0]) {
                chrome.tabs.sendMessage(tabs[0].id, message);
            }
        });
    }

    // Helper to show small status text
    function updateStatus(text) {
        if (statusMessage) {
            statusMessage.textContent = text;
            setTimeout(() => {
                statusMessage.textContent = "Extension Ready";
            }, 2000);
        }
    }
});