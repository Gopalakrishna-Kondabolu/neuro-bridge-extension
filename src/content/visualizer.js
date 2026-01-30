// src/content/visualizer.js

// 1. Initialize Mermaid with a cleaner look
if (typeof mermaid !== 'undefined') {
    mermaid.initialize({ 
        startOnLoad: false, 
        theme: 'base', // 'base' theme is often cleaner than 'neutral' for complex graphs
        themeVariables: {
            primaryColor: '#fdfaf6', // Match our sensory shield background
            edgeLabelBackground:'#ffffff',
            tertiaryColor: '#f4f4f4'
        },
        securityLevel: 'loose',
        flowchart: { 
            curve: 'basis', // Smooth curved lines
            padding: 15     // More breathing room between boxes
        } 
    });
}

// 2. Main Trigger Function
async function createVisualExplanation(selectedText) {
    console.log("Neuro-Bridge: Visualizing...", selectedText.substring(0, 20) + "...");

    // Show loading modal with a new message
    showModal("Neuro-Bridge is thinking...", "Analyzing structure and removing clutter...");

    // Generate the diagram code using the new ADVANCED generator
    const mermaidCode = await generateAdvancedFlowchart(selectedText);

    // Render it
    updateModalWithDiagram(mermaidCode);
}

// 3. THE ADVANCED GENERATOR (Polished for long text)
async function generateAdvancedFlowchart(text) {
    await new Promise(r => setTimeout(r, 1000)); // Fake delay for effect

    // A. ADVANCED CLEANING (The key to better diagrams)
    let cleanText = text.trim();
    // Remove citations like [1], [23]
    cleanText = cleanText.replace(/\s*\[\d+(,\s*\d+)*\]/g, ''); 
    // Remove parenthetical examples like (e.g., Siri and Alexa) or (AI)
    // This drastically simplifies long paragraphs.
    cleanText = cleanText.replace(/\s*\(.*?\)/g, '');


    // B. Smart Splitting Strategy
    // Split by strong sentence breaks or major transitions
    let chunks = cleanText.split(/[.;!?]|\band then\b|\bnext\b|\bhowever\b/i);

    // C. Filter and Limit
    chunks = chunks
        .map(c => c.trim())
        .filter(c => c.length > 15) // Only keep substantial ideas (longer filter)
        .slice(0, 12); // Increased limit to 12 for "long long paragraphs"

    // D. Fallback for short text
    if (chunks.length === 0) {
        let fallbackLabel = cleanLabel(cleanText.substring(0, 60));
        return `graph TD\n A["${fallbackLabel}..."]`;
    }

    // E. Build the Flowchart
    // We use "graph TB" (Top to Bottom) which handles long lists better than TD
    let diagram = 'graph TB\n';
    
    chunks.forEach((chunk, index) => {
        // Use the new cleaner label function
        let label = cleanLabel(chunk);

        const nodeId = `Step${index}`;
        diagram += `  ${nodeId}["${label}"]\n`;

        // Connect to previous step
        if (index > 0) {
            diagram += `  Step${index - 1} --> ${nodeId}\n`;
        }
    });

    return diagram;
}

// 4. Helper: Creates clean, readable labels
function cleanLabel(text) {
    // Take first 7 words for slightly more context
    let words = text.split(/\s+/).slice(0, 7);
    let label = words.join(' ');
    
    if (text.split(/\s+/).length > 7) label += "...";
    
    // Remove trailing punctuation like commas or colons that look weird at end of box
    label = label.replace(/[.,;:]\s*\.\.\.$/, '...'); // clean "word, ..." to "word..."
    label = label.replace(/[.,;:]$/, ''); // clean "word," to "word"

    // Escape special mermaid characters
    return label.replace(/["()[\]{}<>$%]/g, '').replace(/'/g, "");
}

// 5. UI Helper: Show Modal (Unchanged)
function showModal(title, message) {
    const existing = document.getElementById('neuro-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'neuro-modal';
    modal.style.cssText = `
        position: fixed; top: 10%; left: 50%; transform: translateX(-50%);
        width: 600px; max-height: 85vh; overflow-y: auto; /* Wider and taller for long diagrams */
        background: white; padding: 30px; z-index: 2147483647;
        box-shadow: 0 25px 60px rgba(0,0,0,0.35); border-radius: 16px;
        font-family: 'Segoe UI', Roboto, sans-serif; border: 1px solid #eee;
    `;

    modal.innerHTML = `
        <h3 style="margin:0 0 15px 0; color:#2c3e50; font-size: 24px;">${title}</h3>
        <p id="neuro-loading-text" style="color:#7f8c8d; font-size:16px; margin-bottom: 20px;">${message}</p>
        <div id="neuro-diagram-container" style="min-height:200px; display:flex; justify-content:center; align-items:center; background: #fdfaf6; border-radius: 8px; padding: 20px;">
             <div style="width:40px; height:40px; border:4px solid #e0e0e0; border-top:4px solid #3498db; border-radius:50%; animation:spin 1s linear infinite;"></div>
        </div>
        <button id="neuro-close" style="margin-top:25px; width:100%; padding:12px; background:#e74c3c; color:white; border:none; border-radius:8px; cursor:pointer; font-weight:bold; font-size: 16px; transition: background 0.2s;">Close Visualization</button>
        <style>
            @keyframes spin {0% {transform: rotate(0deg);} 100% {transform: rotate(360deg);}}
            #neuro-close:hover { background-color: #c0392b; }
        </style>
    `;

    document.body.appendChild(modal);
    document.getElementById('neuro-close').onclick = () => modal.remove();
}

// 6. RENDERER (Using the safe render method)
async function updateModalWithDiagram(mermaidCode) {
    const container = document.getElementById('neuro-diagram-container');
    const loadingText = document.getElementById('neuro-loading-text');
    
    if(!container) return;

    try {
        // Clear loader
        container.innerHTML = '';
        const id = `graph-${Date.now()}`;
        
        // Render safely
        const { svg } = await mermaid.render(id, mermaidCode);
        
        // Inject SVG
        container.innerHTML = svg;
        loadingText.textContent = "Simplified Structure:";
        
    } catch (e) {
        console.error("Visualizer Error:", e);
        container.innerHTML = `<p style="color:#e74c3c; text-align:center;">This text is too abstract to visualize simply.<br>Try highlighting a section with clearer steps or lists.</p>`;
        loadingText.textContent = "Visualization Failed";
    }
}