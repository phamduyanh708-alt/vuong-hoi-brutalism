// --- VƯỢNG HỢI BRUTALISM JS ---

// Vibrate helper for mobile (Oppo A60 friendly)
function vibrate(ms = 40) {
    if (navigator.vibrate) {
        navigator.vibrate(ms);
    }
}

// 1. Toggle Status
const btnToggle = document.getElementById('btn-toggle');
const statusText = document.getElementById('status-text');
const statuses = ["ĐANG QUẨY 🔥", "VƯỢNG HỢI ĐỈNH ⚡", "HACKING... 💻", "VÃI NỒI 🤯", "BÙ NỔ 💥"];
let statusIdx = 0;

btnToggle.addEventListener('click', () => {
    vibrate(60);
    statusIdx = (statusIdx + 1) % statuses.length;
    statusText.textContent = statuses[statusIdx];
});

// 2. Mining Coin
const btnMine = document.getElementById('btn-mine');
const coinCount = document.getElementById('coin-count');
let coins = 0;

btnMine.addEventListener('click', () => {
    vibrate(30);
    coins += Math.floor(Math.random() * 10) + 1;
    coinCount.textContent = coins;
    
    // Bounce effect
    coinCount.style.transform = 'scale(1.2)';
    setTimeout(() => {
        coinCount.style.transform = 'scale(1)';
    }, 100);
});

// 3. Soundboard Vibe
const soundBtns = document.querySelectorAll('.sound-btn');
soundBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        vibrate([50, 50, 50]);
        const soundType = btn.getAttribute('data-sound');
        
        // Visual feedback
        const originalText = btn.textContent;
        btn.textContent = "⚡ " + originalText;
        btn.style.background = "#ffde59";
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = "#fff";
        }, 200);
    });
});

// 4. Mini Game: Bắt Vượng Hợi
const gameTarget = document.getElementById('game-target');
const gameArea = document.getElementById('game-area');
const gameScore = document.getElementById('game-score');
const resetGameBtn = document.getElementById('reset-game');
let score = 0;

function moveTarget() {
    const maxX = gameArea.clientWidth - gameTarget.clientWidth;
    const maxY = gameArea.clientHeight - gameTarget.clientHeight;
    const randomX = Math.max(0, Math.floor(Math.random() * maxX));
    const randomY = Math.max(0, Math.floor(Math.random() * maxY));
    
    gameTarget.style.left = randomX + 'px';
    gameTarget.style.top = randomY + 'px';
}

gameTarget.addEventListener('click', () => {
    vibrate(80);
    score++;
    gameScore.textContent = score;
    moveTarget();
});

resetGameBtn.addEventListener('click', () => {
    vibrate(40);
    score = 0;
    gameScore.textContent = score;
    moveTarget();
});

// Initial position
window.addEventListener('load', () => {
    moveTarget();
});

// 5. Terminal Vượng Hợi
const terminalScreen = document.getElementById('terminal-screen');
const terminalInput = document.getElementById('terminal-input');
const terminalSend = document.getElementById('terminal-send');

function logTerminal(text) {
    const p = document.createElement('p');
    p.textContent = `> ${text}`;
    terminalScreen.appendChild(p);
    terminalScreen.scrollTop = terminalScreen.scrollHeight;
}

function handleCommand() {
    const cmd = terminalInput.value.trim().toLowerCase();
    if (!cmd) return;
    
    logTerminal(cmd);
    vibrate(40);
    
    if (cmd === 'help') {
        logTerminal('Lệnh có sẵn: help, hack, vuong, clear, ping');
    } else if (cmd === 'hack') {
        logTerminal('SUCCESS: Đã hack não thành công hệ thống Vượng Hợi! 🔥');
    } else if (cmd === 'vuong' || cmd === 'vượng') {
        logTerminal('Vượng Hợi là con... à nhầm, Vượng Hợi vô địch thiên hạ! 👑');
    } else if (cmd === 'clear') {
        terminalScreen.innerHTML = '';
    } else if (cmd === 'ping') {
        logTerminal('PONG! Oppo A60 response time: 0.1ms 🚀');
    } else {
        logTerminal(`Lệnh "${cmd}" ko hiểu bro ơi! Gõ "help" đi.`);
    }
    
    terminalInput.value = '';
}

terminalSend.addEventListener('click', handleCommand);
terminalInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleCommand();
    }
});
