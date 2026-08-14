let score = 0;
let hits = 0;
let timeLeft = 30;
let gameActive = false;
let gameTimer = null;
let targetSpawnTimer = null;

const gameArea = document.getElementById('gameArea');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const hitsDisplay = document.getElementById('hits');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const gameOverScreen = document.getElementById('gameOver');
const finalScoreDisplay = document.getElementById('finalScore');
const finalHitsDisplay = document.getElementById('finalHits');

// Iniciar o jogo
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);

function startGame() {
    score = 0;
    hits = 0;
    timeLeft = 30;
    gameActive = true;
    
    // Resetar UI
    gameArea.innerHTML = '';
    gameOverScreen.style.display = 'none';
    startBtn.style.display = 'none';
    restartBtn.style.display = 'none';
    
    updateDisplay();
    
    // Iniciar contador de tempo
    gameTimer = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
    
    // Spawnar alvos
    spawnTarget();
    targetSpawnTimer = setInterval(spawnTarget, 800);
}

function spawnTarget() {
    if (!gameActive) return;
    
    const target = document.createElement('div');
    target.className = 'target';
    target.textContent = '+10';
    
    // Posição aleatória
    const maxX = gameArea.offsetWidth - 50;
    const maxY = gameArea.offsetHeight - 50;
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    target.style.left = randomX + 'px';
    target.style.top = randomY + 'px';
    
    // Remover alvo após 2 segundos se não for clicado
    const timeoutId = setTimeout(() => {
        if (target.parentNode === gameArea) {
            target.remove();
        }
    }, 2000);
    
    target.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!gameActive) return;
        
        clearTimeout(timeoutId);
        score += 10;
        hits++;
        updateDisplay();
        
        // Efeito de acerto
        target.classList.add('hit-effect');
        setTimeout(() => target.remove(), 500);
    });
    
    gameArea.appendChild(target);
}

function updateDisplay() {
    scoreDisplay.textContent = score;
    hitsDisplay.textContent = hits;
}

function endGame() {
    gameActive = false;
    clearInterval(gameTimer);
    clearInterval(targetSpawnTimer);
    
    // Remover todos os alvos
    gameArea.innerHTML = '';
    
    // Mostrar tela de fim de jogo
    finalScoreDisplay.textContent = score;
    finalHitsDisplay.textContent = hits;
    gameOverScreen.style.display = 'block';
    restartBtn.style.display = 'inline-block';
}

// Efeito de clique na área do jogo (feedback visual)
gameArea.addEventListener('click', (e) => {
    if (!gameActive) return;
    
    // Se clicou no vazio (não no alvo)
    const target = e.target;
    if (target === gameArea) {
        // Adicionar efeito visual de erro
        const click = document.createElement('div');
        click.style.position = 'absolute';
        click.style.left = (e.offsetX - 10) + 'px';
        click.style.top = (e.offsetY - 10) + 'px';
        click.style.width = '20px';
        click.style.height = '20px';
        click.style.border = '2px solid #999';
        click.style.borderRadius = '50%';
        click.style.animation = 'hit 0.5s ease-out';
        click.style.pointerEvents = 'none';
        
        gameArea.appendChild(click);
        setTimeout(() => click.remove(), 500);
    }
}); 