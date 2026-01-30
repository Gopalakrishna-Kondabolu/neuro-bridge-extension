// Variable to store the original state of the page so we can revert it
let originalContentMap = new Map();
let isBionicActive = false;

// The main function to turn IT ON
function enableBionicReading() {
    if (isBionicActive) return; // Don't run twice
    isBionicActive = true;

    // We target common text containers: p, li, blockquote, and span
    const textElements = document.querySelectorAll('p, li, blockquote, span');

    textElements.forEach((element, index) => {
        // 1. Filter out tiny text, UI elements, or empty tags
        if (element.innerText.trim().length < 5) return;
        if (element.children.length > 2) return; // Skip complex containers with many child tags to avoid breaking layout

        // 2. Generate a unique ID for this element to track it
        const uniqueId = `bionic-${index}`;
        element.setAttribute('data-bionic-id', uniqueId);

        // 3. Save the original HTML so we can restore it later
        if (!originalContentMap.has(uniqueId)) {
            originalContentMap.set(uniqueId, element.innerHTML);
        }

        // 4. Apply the Bionic Algorithm
        const originalText = element.innerText;
        element.innerHTML = processText(originalText);
    });

    console.log("Neuro-Bridge: Bionic Reading Enabled.");
}

// The main function to turn IT OFF
function disableBionicReading() {
    if (!isBionicActive) return;
    isBionicActive = false;

    // Restore all elements to their original HTML
    const modifiedElements = document.querySelectorAll('[data-bionic-id]');
    
    modifiedElements.forEach(element => {
        const id = element.getAttribute('data-bionic-id');
        if (originalContentMap.has(id)) {
            element.innerHTML = originalContentMap.get(id);
        }
    });

    console.log("Neuro-Bridge: Bionic Reading Disabled.");
}

// The Core Algorithm: Splits text and bolds the first half of words
function processText(text) {
    return text.split(' ').map(word => {
        // Skip empty spaces
        if (word.length === 0) return '';
        
        // Calculate how many letters to bold (roughly 40-50%)
        let boldCount = 1;
        if (word.length > 3) boldCount = 2;
        if (word.length > 5) boldCount = 3;
        if (word.length > 9) boldCount = 4;

        // Separate the word into "bold" and "normal" parts
        const boldPart = word.substring(0, boldCount);
        const normalPart = word.substring(boldCount);

        // Return the HTML string
        return `<b>${boldPart}</b>${normalPart}`;
    }).join(' ');
}