let gokuVotes = 50;
let vegetaVotes = 50;

function vote(character) {
    if (character === 'goku') {
        gokuVotes += 1;
    } else {
        vegetaVotes += 1;
    }
    
    updateVoteDisplay();
    animatePowerLevel(character);
}

function updateVoteDisplay() {
    const total = gokuVotes + vegetaVotes;
    const gokuPercent = Math.round((gokuVotes / total) * 100);
    const vegetaPercent = Math.round((vegetaVotes / total) * 100);
    
    const gokuBar = document.getElementById('goku-votes');
    const vegetaBar = document.getElementById('vegeta-votes');
    const gokuPercentText = document.getElementById('goku-percent');
    const vegetaPercentText = document.getElementById('vegeta-percent');
    
    gokuBar.style.width = gokuPercent + '%';
    vegetaBar.style.width = vegetaPercent + '%';
    gokuPercentText.textContent = gokuPercent + '%';
    vegetaPercentText.textContent = vegetaPercent + '%';
}

function animatePowerLevel(character) {
    const powerElement = document.getElementById(character + '-power');
    const originalText = powerElement.textContent;
    
    let counter = 0;
    const interval = setInterval(() => {
        counter += Math.floor(Math.random() * 1000) + 500;
        powerElement.textContent = counter.toLocaleString();
        
        if (counter > 9000) {
            clearInterval(interval);
            setTimeout(() => {
                powerElement.textContent = originalText;
            }, 1000);
        }
    }, 50);
}

// Add some dynamic effects on page load
window.addEventListener('load', () => {
    const statFills = document.querySelectorAll('.stat-fill');
    statFills.forEach((fill, index) => {
        const width = fill.style.width;
        fill.style.width = '0%';
        setTimeout(() => {
            fill.style.width = width;
        }, 100 + (index * 100));
    });
});

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateSuperSaiyan();
    }
});

function activateSuperSaiyan() {
    document.body.style.animation = 'superSaiyan 0.5s ease-in-out 3';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes superSaiyan {
            0%, 100% { filter: brightness(1); }
            50% { filter: brightness(2) hue-rotate(60deg); }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        document.body.style.animation = '';
    }, 1500);
}
