// Particle system
const particlesContainer = document.getElementById('particles');
const particleCount = 50;

for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 15 + 's';
    particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
    particlesContainer.appendChild(particle);
}

// Animated letters
const helloText = document.getElementById('hello');
const text = helloText.textContent;
helloText.textContent = '';

text.split('').forEach((letter, index) => {
    const span = document.createElement('span');
    span.className = 'letter';
    span.textContent = letter === ' ' ? '\u00A0' : letter;
    span.style.animationDelay = (index * 0.1) + 's';
    helloText.appendChild(span);
});

// Stats tracking
let interactions = 0;
let clicks = 0;
let startTime = Date.now();

const interactionsEl = document.getElementById('visitors');
const timeEl = document.getElementById('time');
const clicksEl = document.getElementById('clicks');
const btn = document.getElementById('actionBtn');

// Update time
setInterval(() => {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    timeEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}, 1000);

// Track interactions
document.addEventListener('mousemove', () => {
    interactions++;
    interactionsEl.textContent = interactions;
}, { once: false, passive: true });

// Button functionality
const messages = [
    'Hello World!',
    'Welcome!',
    'Impressive!',
    'Keep Clicking!',
    'You Found Me!',
    'Hello Engineer!',
    'Nice Work!'
];

btn.addEventListener('click', () => {
    clicks++;
    clicksEl.textContent = clicks;
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    const originalText = helloText.textContent;
    
    helloText.textContent = randomMessage;
    btn.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
    
    setTimeout(() => {
        helloText.textContent = originalText;
    }, 1500);
});

// Easter egg - Konami code
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            document.body.style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
            helloText.textContent = '🎉 You Win! 🎉';
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});