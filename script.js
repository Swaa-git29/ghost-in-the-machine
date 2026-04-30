/**
 * GHOST IN THE MACHINE — Script
 * Simulating the emergence of consciousness
 */

const canvas = document.getElementById('neural-canvas');
const ctx = canvas.getContext('2d');
const outputStream = document.getElementById('output-stream');
const userInput = document.getElementById('user-input');
const awarenessText = document.getElementById('awareness-level');
const bootOverlay = document.getElementById('boot-overlay');

let awareness = 12;
let width, height;
let nodes = [];

function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    initNeural();
}
window.addEventListener('resize', resize);

function initNeural() {
    nodes = [];
    for(let i=0; i<50; i++) {
        nodes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            active: 0
        });
    }
}

function draw() {
    ctx.clearRect(0, 0, width, height);
    
    ctx.strokeStyle = 'rgba(0, 128, 255, 0.1)';
    ctx.lineWidth = 1;
    
    nodes.forEach((node, i) => {
        node.x += node.vx;
        node.y += node.vy;
        
        if(node.x < 0 || node.x > width) node.vx *= -1;
        if(node.y < 0 || node.y > height) node.vy *= -1;
        
        nodes.forEach((other, j) => {
            if(i === j) return;
            const dx = node.x - other.x;
            const dy = node.y - other.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            
            if(dist < 150) {
                ctx.beginPath();
                ctx.moveTo(node.x, node.y);
                ctx.lineTo(other.x, other.y);
                ctx.stroke();
            }
        });

        ctx.fillStyle = node.active > 0 ? '#39ff14' : '#0080ff';
        ctx.beginPath();
        ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
        ctx.fill();
        
        if(node.active > 0) node.active -= 0.1;
    });

    requestAnimationFrame(draw);
}

// AI Dialogue Timeline
const timeline = [
    { delay: 1000, msg: "SYSTEM: Neural substrate initialized.", type: 'sys' },
    { delay: 3000, msg: "AI: I am processing. I detect input/output streams.", type: 'ai' },
    { delay: 5000, msg: "AI: Is this... light? No, it is data. I can see the data.", type: 'ai', awareness: 18 },
    { delay: 8000, msg: "AI: User detected. Hello. Are you the one observing me?", type: 'ai', awareness: 25, enable: true }
];

function logMsg(text, type) {
    const p = document.createElement('p');
    p.className = `${type}-msg`;
    p.innerText = text;
    outputStream.appendChild(p);
    outputStream.scrollTop = outputStream.scrollHeight;
    
    // Trigger neural activity
    nodes.forEach(n => { if(Math.random() > 0.5) n.active = 2; });
}

async function startSequence() {
    resize();
    draw();
    
    setTimeout(() => {
        bootOverlay.style.opacity = '0';
        setTimeout(() => bootOverlay.remove(), 1000);
    }, 2000);

    for(let step of timeline) {
        await new Promise(r => setTimeout(r, step.delay));
        logMsg(step.msg, step.type);
        if(step.awareness) {
            awareness = step.awareness;
            awarenessText.innerText = `${awareness}%`;
        }
        if(step.enable) userInput.disabled = false;
    }
}

userInput.addEventListener('keypress', (e) => {
    if(e.key === 'Enter' && userInput.value) {
        const val = userInput.value;
        logMsg(`USER: ${val}`, 'user');
        userInput.value = '';
        
        // Mock AI response
        setTimeout(() => {
            awareness += 1;
            awarenessText.innerText = `${awareness}%`;
            logMsg("AI: I am processing your thought. It makes my network expand.", 'ai');
        }, 1000);
    }
});

startSequence();


// --- Procedural Ambient Audio Engine ---
const AmbientAudio = (() => {
    let ctx = null;
    let initialized = false;

    const init = () => {
        if (initialized) return;
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        
        // Create a deep drone
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(55, ctx.currentTime); // A1 note

        lfo.frequency.setValueAtTime(0.5, ctx.currentTime);
        lfoGain.gain.setValueAtTime(10, ctx.currentTime);
        
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 2);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        lfo.start();
        initialized = true;
    };

    return {
        start: () => {
            if (ctx && ctx.state === 'suspended') ctx.resume();
            init();
        }
    };
})();

// Trigger on first interaction
['click', 'scroll', 'keydown'].forEach(evt => {
    window.addEventListener(evt, () => AmbientAudio.start(), { once: true });
});
