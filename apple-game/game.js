// 게임 설정
const CONFIG = {
  canvasWidth: 560,
  canvasHeight: 500,
  basketWidth: 60,
  basketHeight: 50,
  appleRadius: 18,
  appleSpeed: 3,
  spawnInterval: 1500,
  maxLives: 3,
  pointsPerApple: 10,
};

// 게임 상태
let gameState = {
  isPlaying: false,
  score: 0,
  lives: CONFIG.maxLives,
  basketX: 0,
  apples: [],
  lastSpawn: 0,
  keys: {},
};

// DOM 요소
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const basket = document.getElementById('basket');
const scoreEl = document.getElementById('score');
const livesEl = document.getElementById('lives');
const startScreen = document.getElementById('startScreen');
const gameOverScreen = document.getElementById('gameOverScreen');
const finalScoreEl = document.getElementById('finalScore');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');

// 캔버스 크기 설정
function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
  CONFIG.canvasWidth = rect.width;
  CONFIG.canvasHeight = rect.height;
}

// 사과 그리기
function drawApple(x, y, radius) {
  ctx.save();
  
  // 사과 몸통 (빨간 원)
  const gradient = ctx.createRadialGradient(
    x - radius * 0.3, y - radius * 0.3, 0,
    x, y, radius
  );
  gradient.addColorStop(0, '#ff6b6b');
  gradient.addColorStop(0.5, '#e74c3c');
  gradient.addColorStop(1, '#c0392b');
  
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = gradient;
  ctx.fill();
  ctx.strokeStyle = '#922b21';
  ctx.lineWidth = 1;
  ctx.stroke();
  
  // 줄기
  ctx.strokeStyle = '#5d4037';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + radius * 0.3, y - radius);
  ctx.lineTo(x + radius * 0.5, y - radius - 8);
  ctx.stroke();
  
  // 잎
  ctx.fillStyle = '#27ae60';
  ctx.beginPath();
  ctx.ellipse(x + radius * 0.6, y - radius - 4, 6, 3, 0.5, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.restore();
}

// 바구니 위치 업데이트
function updateBasketPosition() {
  const basketRect = basket.getBoundingClientRect();
  const gameRect = canvas.getBoundingClientRect();
  const minX = basketRect.width / 2;
  const maxX = gameRect.width - basketRect.width / 2;
  basket.style.left = `${Math.max(minX, Math.min(gameState.basketX, maxX))}px`;
}

// 충돌 감지
function checkCollision(apple) {
  const basketRect = basket.getBoundingClientRect();
  const gameRect = canvas.getBoundingClientRect();
  
  const basketLeft = basketRect.left - gameRect.left;
  const basketRight = basketRect.right - gameRect.left;
  const basketTop = basketRect.top - gameRect.top;
  const basketBottom = basketRect.bottom - gameRect.top;
  
  const appleBottom = apple.y + CONFIG.appleRadius;
  const inHorizontal = apple.x > basketLeft - CONFIG.appleRadius && apple.x < basketRight + CONFIG.appleRadius;
  const inVertical = appleBottom >= basketTop - 5 && appleBottom <= basketBottom + CONFIG.appleRadius;
  
  return inHorizontal && inVertical;
}

// 게임 루프
function gameLoop(timestamp) {
  if (!gameState.isPlaying) return;
  
  ctx.clearRect(0, 0, CONFIG.canvasWidth, CONFIG.canvasHeight);
  
  // 사과 스폰
  if (timestamp - gameState.lastSpawn > CONFIG.spawnInterval) {
    gameState.apples.push({
      x: Math.random() * (CONFIG.canvasWidth - CONFIG.appleRadius * 2) + CONFIG.appleRadius,
      y: -CONFIG.appleRadius,
      radius: CONFIG.appleRadius,
    });
    gameState.lastSpawn = timestamp;
  }
  
  // 키보드로 바구니 이동
  if (gameState.keys['ArrowLeft']) {
    gameState.basketX -= 12;
  }
  if (gameState.keys['ArrowRight']) {
    gameState.basketX += 12;
  }
  
  const gameRect = canvas.getBoundingClientRect();
  const basketWidth = basket.getBoundingClientRect().width;
  const maxBasketX = gameRect.width - basketWidth / 2;
  const minBasketX = basketWidth / 2;
  gameState.basketX = Math.max(minBasketX, Math.min(gameState.basketX, maxBasketX));
  updateBasketPosition();
  
  // 사과 업데이트 및 그리기
  gameState.apples = gameState.apples.filter(apple => {
    apple.y += CONFIG.appleSpeed;
    drawApple(apple.x, apple.y, apple.radius);
    
    // 바닥에 닿으면 (놓침) - 생명 감소
    if (apple.y - apple.radius > CONFIG.canvasHeight) {
      gameState.lives--;
      livesEl.textContent = '❤️'.repeat(gameState.lives);
      if (gameState.lives <= 0) {
        endGame();
      }
      return false;
    }
    
    // 바구니에 닿으면 - 점수 획득
    if (checkCollision(apple)) {
      gameState.score += CONFIG.pointsPerApple;
      scoreEl.textContent = gameState.score;
      return false;
    }
    
    return true;
  });
  
  requestAnimationFrame(gameLoop);
}

// 게임 시작
function startGame() {
  gameState = {
    isPlaying: true,
    score: 0,
    lives: CONFIG.maxLives,
    basketX: (CONFIG.canvasWidth - basket.getBoundingClientRect().width) / 2,
    apples: [],
    lastSpawn: 0,
    keys: {},
  };
  
  scoreEl.textContent = '0';
  livesEl.textContent = '❤️'.repeat(CONFIG.maxLives);
  startScreen.classList.add('hidden');
  gameOverScreen.classList.add('hidden');
  
  const gameRect = canvas.getBoundingClientRect();
  const basketWidth = basket.getBoundingClientRect().width;
  gameState.basketX = Math.max(0, (gameRect.width - basketWidth) / 2);
  updateBasketPosition();
  
  requestAnimationFrame(gameLoop);
}

// 게임 종료
function endGame() {
  gameState.isPlaying = false;
  finalScoreEl.textContent = gameState.score;
  gameOverScreen.classList.remove('hidden');
}

// 이벤트 리스너
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);

document.addEventListener('keydown', (e) => {
  if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault();
    gameState.keys[e.key] = true;
  }
});

document.addEventListener('keyup', (e) => {
  if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    gameState.keys[e.key] = false;
  }
});

canvas.addEventListener('mousemove', (e) => {
  if (!gameState.isPlaying) return;
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const basketWidth = basket.getBoundingClientRect().width;
  gameState.basketX = x - basketWidth / 2;
});

window.addEventListener('resize', () => {
  resizeCanvas();
  if (gameState.isPlaying) {
    updateBasketPosition();
  }
});

// 초기화
resizeCanvas();
