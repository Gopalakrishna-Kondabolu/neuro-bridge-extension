# 🧠 Neuro-Bridge: The Accessibility Engine

> **A next-generation Chrome Extension that rebuilds the web for neurodiverse minds.** > *Built with Vanilla JavaScript, Mermaid.js, and the Web Speech API.*

[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-yellow)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Manifest V3](https://img.shields.io/badge/Chrome-Manifest_V3-blue)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![Accessibility](https://img.shields.io/badge/Project-Accessibility-green)]()

## 📖 Overview

The modern web is a minefield for users with ADHD, Dyslexia, or visual impairments. "Walls of text," flashing ads, and complex sentence structures create high cognitive load.

**Neuro-Bridge** is a full-stack browser extension that intercepts web content in real-time and transforms it into a format that is easier to process. It features a custom **Text-to-Diagram engine**, an **Aggressive Sensory Shield**, and **Neural Text-to-Speech**.

## 🚀 Key Features

### 1. 🧠 Structural Visualizer (Text-to-Flowchart)
Highlight any complex paragraph, right-click, and select **Visualize**.
* **The Tech:** Uses a custom RegEx algorithm to clean text (removing citations `[1]`, parentheticals `(e.g.)`) and splits logic into a structural node graph.
* **The Engine:** Renders instantly using **Mermaid.js** into a pop-up modal.
* **Use Case:** Turns abstract concepts into visual steps for non-linear thinkers.

### 2. 🛡️ Sensory Shield (Ad-Nuker)
A focus mode that aggressively removes distractions.
* **The Tech:** Unlike basic ad-blockers that hide elements with CSS, this uses a **`MutationObserver`** to watch the DOM. If an ad script tries to inject an `iframe` or tracker, the Shield detects the node addition and removes it from the DOM tree before render.
* **Result:** A clean, cream-colored reading environment with zero sidebars.

### 3. 🗣️ Neuro-Speech (Article Reader)
Turns any webpage into an audiobook.
* **The Tech:** Leverages the native **Web Speech API**. It uses a smart selector algorithm (`article > p`, `main`, `#content`) to skip navigation menus and footers, reading only the core content using the OS's native Neural Voices.

### 4. 📏 Focus Suite
* **Bionic Reading:** Algorithmic modification of text nodes to bold the first 50% of words, guiding eye fixation.
* **Focus Ruler:** A mouse-following dimming bar to prevent line-skipping.
* **OpenDyslexic Font:** Force-injects the OpenDyslexic typeface via CDN for better readability.

---

## 🛠️ Installation (Developer Mode)

Since this is a portfolio project, it is currently available via "Load Unpacked" mode.

1.  **Clone the Repository**
    ```bash
    git clone [https://github.com/Gopalakrishna-Kondabolu/neuro-bridge-extension.git](https://github.com/yourusername/neuro-bridge.git)
    ```
2.  Open Chrome and navigate to `chrome://extensions`.
3.  Toggle **Developer Mode** (top right corner).
4.  Click **Load Unpacked**.
5.  Select the folder where you cloned this repository.
6.  **Success!** The Neuro-Bridge puzzle icon should appear in your toolbar.

---

## 💻 Technical Highlights (Under the Hood)

### The Visualization Algorithm
The biggest challenge was converting natural language into a flowchart without an expensive AI API.
```javascript
// Simplified Logic
const chunks = text.split(/[.;:!?]|\band then\b/); // Split by logic flow
const cleanChunks = chunks.map(c => c.replace(/citations/g, '')); // Regex cleaning
const diagram = `graph TD\n` + cleanChunks.map((c, i) => `${i}["${c}"]`).join('\n');
await mermaid.render('id', diagram); // Render SVG
