// src/content/speech_engine.js

const synth = window.speechSynthesis;
let isSpeaking = false;

function startNeuroSpeech() {
    // 1. HARD RESET: Cancel anything currently trying to talk
    // This fixes the "Stuck Engine" bug
    synth.cancel();
    isSpeaking = false;

    // 2. Find Text (Improved Selector)
    // We prioritize the main article, then fall back to body
    const target = document.querySelector('article, [role="main"], .mw-parser-output, #content, main') || document.body;
    
    // Clean up the text: Remove extra spaces and newlines
    let textToRead = target.innerText.replace(/\s+/g, " ").trim();

    // Debugging: Log what we found
    console.log("Neuro-Bridge Debug: Found text length ->", textToRead.length);

    // Safety Check: If no text, say an error message
    if (!textToRead || textToRead.length < 5) {
        textToRead = "Neuro Bridge could not find any readable text on this page.";
    }

    // 3. Chunking Strategy (Crucial for Chrome)
    // Chrome stops reading after ~15 seconds if text is one giant block.
    // We limit it to the first 500 characters for this test to ensure it starts.
    const previewText = textToRead.substring(0, 500); 

    // 4. Create the Speaker Object
    const utterance = new SpeechSynthesisUtterance(previewText);
    
    // SETTINGS: Force standard defaults (No fancy voice selection)
    utterance.volume = 1.0; // Max volume
    utterance.rate = 1.0;   // Normal speed
    utterance.pitch = 1.0;  // Normal pitch
    // We DO NOT set utterance.voice here. We let the browser pick its default.

    // 5. Event Listeners (For Debugging)
    utterance.onstart = () => console.log("Neuro-Bridge Debug: Audio Started...");
    utterance.onend = () => console.log("Neuro-Bridge Debug: Audio Finished.");
    utterance.onerror = (e) => console.error("Neuro-Bridge Debug: Audio Error", e);

    // 6. Speak
    console.log("Neuro-Bridge Debug: Sending speak command for text:", previewText.substring(0, 20) + "...");
    synth.speak(utterance);
    isSpeaking = true;
}

function stopNeuroSpeech() {
    console.log("Neuro-Bridge: Stopping Speech...");
    synth.cancel();
    isSpeaking = false;
}