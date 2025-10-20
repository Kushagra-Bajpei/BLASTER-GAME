// Game variables
// const canvas = document.getElementById('gameCanvas');
// const ctx = canvas.getContext('2d');
// const scoreDisplay = document.getElementById('scoreDisplay');
// const levelDisplay = document.getElementById('levelDisplay');
// const gameOverDisplay = document.getElementById('gameOver');
// const finalScoreDisplay = document.getElementById('finalScore');
// const finalLevelDisplay = document.getElementById('finalLevel');
// const startScreen = document.getElementById('startScreen');
// const startButton = document.getElementById('startButton');

// // Mobile controls
// const mobileControls = document.getElementById('mobileControls');
// const upButton = document.getElementById('upButton');
// const downButton = document.getElementById('downButton');
// const leftButton = document.getElementById('leftButton');
// const rightButton = document.getElementById('rightButton');
// const fireButton = document.getElementById('fireButton');

// // Set canvas size based on container
// function resizeCanvas() {
//     const container = document.getElementById('gameContainer');
//     canvas.width = container.clientWidth;
//     canvas.height = container.clientHeight;
// }

// window.addEventListener('resize', resizeCanvas);
// resizeCanvas();

// // Game state
// let gameRunning = false;
// let score = 0;
// let lives = 3;
// let level = 1;
// let animationId;
// let lastTime = 0;
// let deltaTime = 0;

// // Difficulty progression - SLOWER PROGRESSION
// let asteroidSpeed = 2;
// let asteroidSpawnRate = 80;
// let maxAsteroids = 3;
// let asteroidSpawnCounter = 0;

// // Level progression requirements
// let levelUpScore = 10; // Level 1: 10 points to reach level 2
// let scoreForNextLevel = 10; // Points needed for next level

// // Create moon image
// const moonImage = new Image();
// moonImage.onload = function() {
//     if (gameRunning) render();
// };
// moonImage.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48Y2lyY2xlIGN4PSIxMDAiIGN5PSIxMDAiIHI9IjkwIiBmaWxsPSIjZWVlZWVlIi8+PGNpcmNsZSBjeD0iMTMwIiBjeT0iODAiIHI9IjcwIiBmaWxsPSIjMDA0ZTkyIi8+PGNpcmNsZSBjeD0iMTUwIiBjeT0iMTIwIiByPSIyMCIgZmlsbD0iI2RkZGRkZCIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iODAiIGN5PSI2MCIgcj0iMTAiIGZpbGw9IiNkZGRkZGQiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjYwIiBjeT0iMTQwIiByPSIxNSIgZmlsbD0iI2RkZGRkZCIgb3BhY2l0eT0iMC43Ii8+PC9zdmc+';

// // Player ship
// const ship = {
//     x: canvas.width / 2,
//     y: canvas.height - 80,
//     width: 60,
//     height: 60,
//     speed: 6,
//     engineOn: false,
//     lastShot: 0,
//     shotDelay: 300,
//     engineParticles: []
// };

// // Bullets
// const bullets = [];
// const bulletSpeed = 9;
// const bulletSize = 8;

// // Asteroids
// const asteroids = [];

// // Stars for background
// const stars = [];
// for (let i = 0; i < 200; i++) {
//     stars.push({
//         x: Math.random() * canvas.width,
//         y: Math.random() * canvas.height,
//         size: Math.random() * 2 + 1,
//         brightness: Math.random() * 0.5 + 0.5,
//         speed: Math.random() * 0.5 + 0.2,
//         twinkleSpeed: Math.random() * 0.05 + 0.01,
//         twinklePhase: Math.random() * Math.PI * 2
//     });
// }

// // Controls
// const keys = {
//     ArrowLeft: false,
//     ArrowRight: false,
//     ArrowUp: false,
//     ArrowDown: false,
//     ' ': false
// };

// // Touch controls state
// const touchState = {
//     up: false,
//     down: false,
//     left: false,
//     right: false,
//     fire: false
// };

// // Event listeners for keyboard
// document.addEventListener('keydown', (e) => {
//     if (keys.hasOwnProperty(e.key)) {
//         keys[e.key] = true;
//         e.preventDefault();
//     }
// });

// document.addEventListener('keyup', (e) => {
//     if (keys.hasOwnProperty(e.key)) {
//         keys[e.key] = false;
//         e.preventDefault();
//     }
// });

// // Event listeners for mobile controls
// function setupMobileControls() {
//     // Movement buttons
//     const movementButtons = [
//         { element: upButton, key: 'up' },
//         { element: downButton, key: 'down' },
//         { element: leftButton, key: 'left' },
//         { element: rightButton, key: 'right' }
//     ];
    
//     movementButtons.forEach(button => {
//         button.element.addEventListener('touchstart', (e) => {
//             touchState[button.key] = true;
//             e.preventDefault();
//         });
        
//         button.element.addEventListener('touchend', (e) => {
//             touchState[button.key] = false;
//             e.preventDefault();
//         });
        
//         // For mouse support on touch devices
//         button.element.addEventListener('mousedown', (e) => {
//             touchState[button.key] = true;
//             e.preventDefault();
//         });
        
//         button.element.addEventListener('mouseup', (e) => {
//             touchState[button.key] = false;
//             e.preventDefault();
//         });
        
//         button.element.addEventListener('mouseleave', (e) => {
//             touchState[button.key] = false;
//         });
//     });
    
//     // Fire button
//     fireButton.addEventListener('touchstart', (e) => {
//         touchState.fire = true;
//         e.preventDefault();
//     });
    
//     fireButton.addEventListener('touchend', (e) => {
//         touchState.fire = false;
//         e.preventDefault();
//     });
    
//     fireButton.addEventListener('mousedown', (e) => {
//         touchState.fire = true;
//         e.preventDefault();
//     });
    
//     fireButton.addEventListener('mouseup', (e) => {
//         touchState.fire = false;
//         e.preventDefault();
//     });
// }

// startButton.addEventListener('click', startGame);

// // Initialize mobile controls
// setupMobileControls();

// // Game functions
// function startGame() {
//     gameRunning = true;
//     score = 0;
//     lives = 3;
//     level = 1;
//     bullets.length = 0;
//     asteroids.length = 0;
//     ship.engineParticles = [];
    
//     // Reset difficulty
//     asteroidSpeed = 2;
//     asteroidSpawnRate = 80;
//     maxAsteroids = 3;
//     levelUpScore = 10;
//     scoreForNextLevel = 10;
    
//     // Reset ship position
//     ship.x = canvas.width / 2;
//     ship.y = canvas.height - 80;
    
//     startScreen.style.display = 'none';
//     gameOverDisplay.style.display = 'none';
//     updateScore();
//     updateLevel();
//     lastTime = performance.now();
//     animationId = requestAnimationFrame(gameLoop);
// }

// function gameLoop(currentTime) {
//     if (!gameRunning) return;

//     deltaTime = currentTime - lastTime;
//     lastTime = currentTime;
    
//     update(currentTime);
//     render();

//     animationId = requestAnimationFrame(gameLoop);
// }

// function update(timestamp) {
//     // Move ship based on keyboard or touch controls
//     ship.engineOn = false;
    
//     // Check keyboard controls
//     if ((keys.ArrowLeft || touchState.left) && ship.x > 0) {
//         ship.x -= ship.speed * (deltaTime / 16);
//         ship.engineOn = true;
//     }
//     if ((keys.ArrowRight || touchState.right) && ship.x < canvas.width - ship.width) {
//         ship.x += ship.speed * (deltaTime / 16);
//         ship.engineOn = true;
//     }
//     if ((keys.ArrowUp || touchState.up) && ship.y > 0) {
//         ship.y -= ship.speed * (deltaTime / 16);
//         ship.engineOn = true;
//     }
//     if ((keys.ArrowDown || touchState.down) && ship.y < canvas.height - ship.height) {
//         ship.y += ship.speed * (deltaTime / 16);
//         ship.engineOn = true;
//     }

//     // Fire bullet
//     if ((keys[' '] || touchState.fire) && timestamp - ship.lastShot > ship.shotDelay) {
//         if (bullets.length < 8) {
//             bullets.push({
//                 x: ship.x + ship.width / 2 - bulletSize / 2,
//                 y: ship.y,
//                 width: bulletSize,
//                 height: bulletSize * 3,
//                 speed: bulletSpeed
//             });
//             ship.lastShot = timestamp;
//         }
//     }

//     // Move bullets
//     for (let i = bullets.length - 1; i >= 0; i--) {
//         bullets[i].y -= bullets[i].speed * (deltaTime / 16);
//         if (bullets[i].y < 0) {
//             bullets.splice(i, 1);
//         }
//     }

//     // Spawn asteroids
//     asteroidSpawnCounter++;
//     if (asteroidSpawnCounter >= asteroidSpawnRate && asteroids.length < maxAsteroids) {
//         spawnAsteroid();
//         asteroidSpawnCounter = 0;
//     }

//     // Move asteroids
//     for (let i = asteroids.length - 1; i >= 0; i--) {
//         asteroids[i].y += asteroids[i].speed * (deltaTime / 16);
//         asteroids[i].rotation += asteroids[i].rotationSpeed * (deltaTime / 16);
        
//         // Check if asteroid is out of screen
//         if (asteroids[i].y > canvas.height + asteroids[i].size) {
//             asteroids.splice(i, 1);
//         }
//     }

//     // Update stars twinkling
//     stars.forEach(star => {
//         star.twinklePhase += star.twinkleSpeed * (deltaTime / 16);
//         star.brightness = 0.5 + Math.sin(star.twinklePhase) * 0.3;
//     });
    
//     // Update engine particles
//     if (ship.engineOn) {
//         // Add new particles
//         for (let i = 0; i < 2; i++) {
//             ship.engineParticles.push({
//                 x: ship.x + ship.width / 2 + (Math.random() - 0.5) * 10,
//                 y: ship.y + ship.height,
//                 size: Math.random() * 3 + 1,
//                 speed: Math.random() * 3 + 2,
//                 life: 20 + Math.random() * 10,
//                 color: `hsl(${Math.random() * 20 + 20}, 100%, 50%)`
//             });
//         }
//     }
    
//     // Update particles
//     for (let i = ship.engineParticles.length - 1; i >= 0; i--) {
//         ship.engineParticles[i].y += ship.engineParticles[i].speed * (deltaTime / 16);
//         ship.engineParticles[i].life--;
        
//         if (ship.engineParticles[i].life <= 0) {
//             ship.engineParticles.splice(i, 1);
//         }
//     }

//     // Check collisions
//     checkCollisions();
    
//     // Check for level up
//     checkLevelUp();
// }

// function spawnAsteroid() {
//     const size = Math.random() * 40 + 20;
//     const x = Math.random() * (canvas.width - size);
//     // SLOWER SPEED INCREASE: only +0.1 per level instead of +0.2
//     const speed = Math.random() * 1.5 + asteroidSpeed + (level * 0.1);

//     // Create asteroid with different shapes
//     const type = Math.floor(Math.random() * 3);
//     asteroids.push({
//         x: x,
//         y: -size,
//         size: size,
//         speed: speed,
//         rotation: 0,
//         rotationSpeed: (Math.random() - 0.5) * 0.05,
//         vertices: createAsteroidVertices(size, type),
//         color: getAsteroidColor(type)
//     });
// }

// function createAsteroidVertices(size, type) {
//     const vertices = [];
//     const numPoints = 8 + Math.floor(Math.random() * 5);
    
//     for (let i = 0; i < numPoints; i++) {
//         const angle = (i / numPoints) * Math.PI * 2;
//         let radius;
        
//         if (type === 0) { // Rocky
//             radius = size * (0.7 + Math.random() * 0.3);
//         } else if (type === 1) { // Metallic
//             radius = size * (0.8 + Math.random() * 0.2);
//         } else { // Icy
//             radius = size * (0.6 + Math.random() * 0.4);
//         }
        
//         vertices.push({
//             x: Math.cos(angle) * radius,
//             y: Math.sin(angle) * radius
//         });
//     }
    
//     return vertices;
// }

// function getAsteroidColor(type) {
//     const colors = [
//         ['#996633', '#774422', '#552211'], // Rocky
//         ['#888888', '#aaaaaa', '#666666'], // Metallic
//         ['#88ccff', '#aaddff', '#66bbff']  // Icy
//     ];
//     return colors[type][Math.floor(Math.random() * colors[type].length)];
// }

// function checkCollisions() {
//     // Bullet-asteroid collisions - FIXED COLLISION DETECTION
//     for (let i = bullets.length - 1; i >= 0; i--) {
//         for (let j = asteroids.length - 1; j >= 0; j--) {
//             if (checkBulletAsteroidCollision(bullets[i], asteroids[j])) {
//                 // Create explosion
//                 createExplosion(
//                     asteroids[j].x + asteroids[j].size / 2,
//                     asteroids[j].y + asteroids[j].size / 2,
//                     asteroids[j].size / 2
//                 );
                
//                 // Remove both bullet and asteroid
//                 bullets.splice(i, 1);
//                 asteroids.splice(j, 1);
//                 // SLOWER SCORING: Only 1 point per asteroid
//                 score += 1;
//                 updateScore();
//                 break;
//             }
//         }
//     }

//     // Ship-asteroid collisions
//     for (let i = asteroids.length - 1; i >= 0; i--) {
//         if (checkCollision(ship, asteroids[i])) {
//             // Create explosion
//             createExplosion(
//                 asteroids[i].x + asteroids[i].size / 2,
//                 asteroids[i].y + asteroids[i].size / 2,
//                 asteroids[i].size / 2
//             );
            
//             asteroids.splice(i, 1);
//             lives--;
//             updateScore();
            
//             // Flash screen red on hit
//             ctx.fillStyle = 'rgba(255, 0, 0, 0.3)';
//             ctx.fillRect(0, 0, canvas.width, canvas.height);
            
//             if (lives <= 0) {
//                 gameOver();
//             }
//         }
//     }
// }

// // Fixed collision detection for bullet-asteroid
// function checkBulletAsteroidCollision(bullet, asteroid) {
//     // Get asteroid center and radius
//     const asteroidCenterX = asteroid.x + asteroid.size / 2;
//     const asteroidCenterY = asteroid.y + asteroid.size / 2;
//     const asteroidRadius = asteroid.size / 2;
    
//     // Get bullet center
//     const bulletCenterX = bullet.x + bullet.width / 2;
//     const bulletCenterY = bullet.y + bullet.height / 2;
    
//     // Calculate distance between centers
//     const dx = asteroidCenterX - bulletCenterX;
//     const dy = asteroidCenterY - bulletCenterY;
//     const distance = Math.sqrt(dx * dx + dy * dy);
    
//     // Check if distance is less than asteroid radius + bullet radius
//     return distance < (asteroidRadius + bullet.width / 2);
// }

// // Original collision detection for ship-asteroid
// function checkCollision(obj1, obj2) {
//     // Simple circle collision detection
//     const dx = (obj1.x + obj1.width / 2) - (obj2.x + obj2.size / 2);
//     const dy = (obj1.y + obj1.height / 2) - (obj2.y + obj2.size / 2);
//     const distance = Math.sqrt(dx * dx + dy * dy);
    
//     return distance < (obj1.width / 2 + obj2.size / 2);
// }

// function createExplosion(x, y, radius) {
//     // Create particles for explosion
//     const particles = [];
//     const numParticles = 15 + Math.floor(Math.random() * 10);
    
//     for (let i = 0; i < numParticles; i++) {
//         particles.push({
//             x: x,
//             y: y,
//             size: Math.random() * 3 + 2,
//             speedX: (Math.random() - 0.5) * 5,
//             speedY: (Math.random() - 0.5) * 5,
//             color: `hsl(${Math.random() * 30 + 10}, 100%, 50%)`,
//             life: 30 + Math.random() * 20
//         });
//     }
    
//     // Draw explosion immediately
//     ctx.save();
//     ctx.globalCompositeOperation = 'lighter';
    
//     particles.forEach(p => {
//         ctx.fillStyle = p.color;
//         ctx.beginPath();
//         ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
//         ctx.fill();
//     });
    
//     ctx.restore();
// }

// function checkLevelUp() {
//     if (score >= levelUpScore) {
//         level++;
//         updateLevel();
        
//         // GRADUAL DIFFICULTY INCREASE
//         // Speed increases slowly
//         asteroidSpeed += 0.3;
        
//         // Spawn rate decreases gradually (asteroids appear more frequently)
//         asteroidSpawnRate = Math.max(20, 80 - level * 4);
        
//         // Maximum asteroids increases slowly
//         maxAsteroids = Math.min(12, 3 + Math.floor(level / 2));
        
//         // Calculate points needed for next level: 10, 20, 30, 40, etc.
//         scoreForNextLevel = level * 10;
//         levelUpScore += scoreForNextLevel;
        
//         // Show level up message
//         showLevelUpMessage();
//     }
// }

// function showLevelUpMessage() {
//     // Create a temporary level up message
//     const message = document.createElement('div');
//     message.textContent = `LEVEL ${level}!`;
//     message.style.position = 'absolute';
//     message.style.top = '50%';
//     message.style.left = '50%';
//     message.style.transform = 'translate(-50%, -50%)';
//     message.style.fontSize = 'clamp(24px, 8vw, 48px)';
//     message.style.color = '#ffcc00';
//     message.style.textShadow = '0 0 10px #ff9900';
//     message.style.zIndex = '15';
//     message.style.background = 'rgba(0, 0, 0, 0.7)';
//     message.style.padding = '20px';
//     message.style.borderRadius = '15px';
//     message.style.animation = 'fadeInOut 2s forwards';
    
//     document.getElementById('gameContainer').appendChild(message);
    
//     // Remove message after animation
//     setTimeout(() => {
//         message.remove();
//     }, 2000);
// }

// function updateScore() {
//     const hearts = '❤️'.repeat(lives) + '♡'.repeat(3 - lives);
//     scoreDisplay.innerHTML = `Score: <span style="color: #00ffff">${score}</span> | Shields: <span style="color: #ff3366">${hearts}</span>`;
// }

// function updateLevel() {
//     levelDisplay.innerHTML = `Level: <span style="color: #ff9900">${level}</span> | Next: ${levelUpScore} pts`;
// }

// function gameOver() {
//     gameRunning = false;
//     finalScoreDisplay.textContent = score;
//     finalLevelDisplay.textContent = level;
//     gameOverDisplay.style.display = 'block';
//     startScreen.style.display = 'flex';
//     cancelAnimationFrame(animationId);
// }

// function render() {
//     // Clear canvas with gradient
//     const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
//     gradient.addColorStop(0, '#000428');
//     gradient.addColorStop(1, '#004e92');
//     ctx.fillStyle = gradient;
//     ctx.fillRect(0, 0, canvas.width, canvas.height);

//     // Draw moon
//     const moonSize = Math.min(100, canvas.width * 0.15);
//     ctx.drawImage(moonImage, canvas.width - moonSize - 20, 20, moonSize, moonSize);

//     // Draw stars
//     ctx.save();
//     stars.forEach(star => {
//         const alpha = star.brightness;
//         ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
//         ctx.beginPath();
//         ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
//         ctx.fill();
        
//         // Move stars for parallax effect
//         star.y += star.speed * (deltaTime / 16);
//         if (star.y > canvas.height) {
//             star.y = 0;
//             star.x = Math.random() * canvas.width;
//         }
//     });
//     ctx.restore();

//     // Draw bullets
//     bullets.forEach(bullet => {
//         // Bullet glow
//         const gradient = ctx.createRadialGradient(
//             bullet.x + bullet.width / 2,
//             bullet.y + bullet.height / 2,
//             0,
//             bullet.x + bullet.width / 2,
//             bullet.y + bullet.height / 2,
//             bullet.width * 2
//         );
//         gradient.addColorStop(0, 'rgba(255, 255, 0, 0.8)');
//         gradient.addColorStop(0.5, 'rgba(255, 200, 0, 0.3)');
//         gradient.addColorStop(1, 'rgba(255, 100, 0, 0)');
        
//         ctx.fillStyle = gradient;
//         ctx.fillRect(
//             bullet.x - bullet.width,
//             bullet.y - bullet.height,
//             bullet.width * 3,
//             bullet.height * 3
//         );
        
//         // Bullet core
//         ctx.fillStyle = '#ffff00';
//         ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
//     });

//     // Draw asteroids
//     asteroids.forEach(asteroid => {
//         ctx.save();
//         ctx.translate(asteroid.x + asteroid.size / 2, asteroid.y + asteroid.size / 2);
//         ctx.rotate(asteroid.rotation);
        
//         // Asteroid glow
//         const gradient = ctx.createRadialGradient(
//             0, 0, 0,
//             0, 0, asteroid.size
//         );
//         gradient.addColorStop(0, asteroid.color);
//         gradient.addColorStop(1, 'rgba(0,0,0,0)');
        
//         ctx.fillStyle = gradient;
//         ctx.beginPath();
//         ctx.arc(0, 0, asteroid.size, 0, Math.PI * 2);
//         ctx.fill();
        
//         // Draw asteroid shape
//         ctx.fillStyle = asteroid.color;
//         ctx.beginPath();
//         ctx.moveTo(asteroid.vertices[0].x, asteroid.vertices[0].y);
//         for (let i = 1; i < asteroid.vertices.length; i++) {
//             ctx.lineTo(asteroid.vertices[i].x, asteroid.vertices[i].y);
//         }
//         ctx.closePath();
//         ctx.fill();
        
//         // Add some highlights
//         ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
//         ctx.lineWidth = 2;
//         ctx.stroke();
        
//         ctx.restore();
//     });

//     // Draw ship - improved design
//     ctx.save();
//     ctx.translate(ship.x + ship.width / 2, ship.y + ship.height / 2);
    
//     // Ship body - sleeker design
//     ctx.fillStyle = '#00aaff';
//     ctx.beginPath();
    
//     // Main body
//     ctx.moveTo(0, -ship.height / 2);
//     ctx.lineTo(ship.width / 3, ship.height / 4);
//     ctx.lineTo(ship.width / 2.5, ship.height / 2);
//     ctx.lineTo(-ship.width / 2.5, ship.height / 2);
//     ctx.lineTo(-ship.width / 3, ship.height / 4);
//     ctx.closePath();
//     ctx.fill();
    
//     // Wings
//     ctx.fillStyle = '#0088cc';
//     ctx.beginPath();
//     ctx.moveTo(ship.width / 3, ship.height / 4);
//     ctx.lineTo(ship.width / 2, 0);
//     ctx.lineTo(ship.width / 3, ship.height / 2);
//     ctx.closePath();
//     ctx.fill();
    
//     ctx.beginPath();
//     ctx.moveTo(-ship.width / 3, ship.height / 4);
//     ctx.lineTo(-ship.width / 2, 0);
//     ctx.lineTo(-ship.width / 3, ship.height / 2);
//     ctx.closePath();
//     ctx.fill();
    
//     // Ship details
//     ctx.strokeStyle = '#ffffff';
//     ctx.lineWidth = 2;
//     ctx.stroke();
    
//     // Cockpit
//     ctx.fillStyle = 'rgba(150, 220, 255, 0.8)';
//     ctx.beginPath();
//     ctx.arc(0, -ship.height / 6, ship.width / 6, 0, Math.PI * 2);
//     ctx.fill();
    
//     // Engine glow when moving
//     if (ship.engineOn) {
//         const gradient = ctx.createLinearGradient(
//             0, ship.height / 2,
//             0, ship.height / 2 + 30
//         );
//         gradient.addColorStop(0, 'rgba(255, 100, 0, 0.8)');
//         gradient.addColorStop(0.5, 'rgba(255, 200, 0, 0.5)');
//         gradient.addColorStop(1, 'rgba(255, 200, 0, 0)');
        
//         ctx.fillStyle = gradient;
//         ctx.beginPath();
//         ctx.moveTo(-ship.width / 4, ship.height / 2);
//         ctx.lineTo(0, ship.height / 2 + 30);
//         ctx.lineTo(ship.width / 4, ship.height / 2);
//         ctx.closePath();
//         ctx.fill();
//     }
    
//     ctx.restore();
    
//     // Draw engine particles
//     ctx.save();
//     ctx.globalCompositeOperation = 'lighter';
//     ship.engineParticles.forEach(p => {
//         ctx.fillStyle = p.color;
//         ctx.beginPath();
//         ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
//         ctx.fill();
//     });
//     ctx.restore();
// }























// Game variables
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('scoreDisplay');
const levelDisplay = document.getElementById('levelDisplay');
const gameOverDisplay = document.getElementById('gameOver');
const finalScoreDisplay = document.getElementById('finalScore');
const finalLevelDisplay = document.getElementById('finalLevel');
const startScreen = document.getElementById('startScreen');
const startButton = document.getElementById('startButton');

// Mobile controls
const mobileControls = document.getElementById('mobileControls');
const upButton = document.getElementById('upButton');
const downButton = document.getElementById('downButton');
const leftButton = document.getElementById('leftButton');
const rightButton = document.getElementById('rightButton');
const fireButton = document.getElementById('fireButton');

// Set canvas size based on container
function resizeCanvas() {
    const container = document.getElementById('gameContainer');
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Game state
let gameRunning = false;
let score = 0;
let lives = 3;
let level = 1;
let animationId;
let lastTime = 0;
let deltaTime = 0;

// Difficulty progression - BALANCED PROGRESSION
let asteroidSpeed = 2.5;
let asteroidSpawnRate = 70;
let maxAsteroids = 4;
let asteroidSpawnCounter = 0;

// Level progression requirements
let levelUpScore = 10; // Level 1: 10 points to reach level 2
let scoreForNextLevel = 10; // Points needed for next level

// Create moon image
const moonImage = new Image();
moonImage.onload = function() {
    if (gameRunning) render();
};
moonImage.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48Y2lyY2xlIGN4PSIxMDAiIGN5PSIxMDAiIHI9IjkwIiBmaWxsPSIjZWVlZWVlIi8+PGNpcmNsZSBjeD0iMTMwIiBjeT0iODAiIHI9IjcwIiBmaWxsPSIjMDA0ZTkyIi8+PGNpcmNsZSBjeD0iMTUwIiBjeT0iMTIwIiByPSIyMCIgZmlsbD0iI2RkZGRkZCIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iODAiIGN5PSI2MCIgcj0iMTAiIGZpbGw9IiNkZGRkZGQiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjYwIiBjeT0iMTQwIiByPSIxNSIgZmlsbD0iI2RkZGRkZCIgb3BhY2l0eT0iMC43Ii8+PC9zdmc+';

// Player ship
const ship = {
    x: canvas.width / 2,
    y: canvas.height - 80,
    width: 60,
    height: 60,
    speed: 6,
    engineOn: false,
    lastShot: 0,
    shotDelay: 300,
    engineParticles: []
};

// Bullets
const bullets = [];
const bulletSpeed = 9;
const bulletSize = 8;

// Asteroids
const asteroids = [];

// Stars for background
const stars = [];
for (let i = 0; i < 200; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 1,
        brightness: Math.random() * 0.5 + 0.5,
        speed: Math.random() * 0.5 + 0.2,
        twinkleSpeed: Math.random() * 0.05 + 0.01,
        twinklePhase: Math.random() * Math.PI * 2
    });
}

// Controls
const keys = {
    ArrowLeft: false,
    ArrowRight: false,
    ArrowUp: false,
    ArrowDown: false,
    ' ': false
};

// Touch controls state
const touchState = {
    up: false,
    down: false,
    left: false,
    right: false,
    fire: false
};

// Event listeners for keyboard
document.addEventListener('keydown', (e) => {
    if (keys.hasOwnProperty(e.key)) {
        keys[e.key] = true;
        e.preventDefault();
    }
});

document.addEventListener('keyup', (e) => {
    if (keys.hasOwnProperty(e.key)) {
        keys[e.key] = false;
        e.preventDefault();
    }
});

// Event listeners for mobile controls
function setupMobileControls() {
    // Movement buttons
    const movementButtons = [
        { element: upButton, key: 'up' },
        { element: downButton, key: 'down' },
        { element: leftButton, key: 'left' },
        { element: rightButton, key: 'right' }
    ];
    
    movementButtons.forEach(button => {
        button.element.addEventListener('touchstart', (e) => {
            touchState[button.key] = true;
            e.preventDefault();
        });
        
        button.element.addEventListener('touchend', (e) => {
            touchState[button.key] = false;
            e.preventDefault();
        });
        
        // For mouse support on touch devices
        button.element.addEventListener('mousedown', (e) => {
            touchState[button.key] = true;
            e.preventDefault();
        });
        
        button.element.addEventListener('mouseup', (e) => {
            touchState[button.key] = false;
            e.preventDefault();
        });
        
        button.element.addEventListener('mouseleave', (e) => {
            touchState[button.key] = false;
        });
    });
    
    // Fire button
    fireButton.addEventListener('touchstart', (e) => {
        touchState.fire = true;
        e.preventDefault();
    });
    
    fireButton.addEventListener('touchend', (e) => {
        touchState.fire = false;
        e.preventDefault();
    });
    
    fireButton.addEventListener('mousedown', (e) => {
        touchState.fire = true;
        e.preventDefault();
    });
    
    fireButton.addEventListener('mouseup', (e) => {
        touchState.fire = false;
        e.preventDefault();
    });
}

startButton.addEventListener('click', startGame);

// Initialize mobile controls
setupMobileControls();

// Game functions
function startGame() {
    gameRunning = true;
    score = 0;
    lives = 3;
    level = 1;
    bullets.length = 0;
    asteroids.length = 0;
    ship.engineParticles = [];
    
    // Reset difficulty
    asteroidSpeed = 2.5;
    asteroidSpawnRate = 70;
    maxAsteroids = 4;
    levelUpScore = 10;
    scoreForNextLevel = 10;
    
    // Reset ship position
    ship.x = canvas.width / 2;
    ship.y = canvas.height - 80;
    
    startScreen.style.display = 'none';
    gameOverDisplay.style.display = 'none';
    updateScore();
    updateLevel();
    lastTime = performance.now();
    animationId = requestAnimationFrame(gameLoop);
}

function gameLoop(currentTime) {
    if (!gameRunning) return;

    deltaTime = currentTime - lastTime;
    lastTime = currentTime;
    
    update(currentTime);
    render();

    animationId = requestAnimationFrame(gameLoop);
}

function update(timestamp) {
    // Move ship based on keyboard or touch controls
    ship.engineOn = false;
    
    // Check keyboard controls
    if ((keys.ArrowLeft || touchState.left) && ship.x > 0) {
        ship.x -= ship.speed * (deltaTime / 16);
        ship.engineOn = true;
    }
    if ((keys.ArrowRight || touchState.right) && ship.x < canvas.width - ship.width) {
        ship.x += ship.speed * (deltaTime / 16);
        ship.engineOn = true;
    }
    if ((keys.ArrowUp || touchState.up) && ship.y > 0) {
        ship.y -= ship.speed * (deltaTime / 16);
        ship.engineOn = true;
    }
    if ((keys.ArrowDown || touchState.down) && ship.y < canvas.height - ship.height) {
        ship.y += ship.speed * (deltaTime / 16);
        ship.engineOn = true;
    }

    // Fire bullet
    if ((keys[' '] || touchState.fire) && timestamp - ship.lastShot > ship.shotDelay) {
        if (bullets.length < 8) {
            bullets.push({
                x: ship.x + ship.width / 2 - bulletSize / 2,
                y: ship.y,
                width: bulletSize,
                height: bulletSize * 3,
                speed: bulletSpeed
            });
            ship.lastShot = timestamp;
        }
    }

    // Move bullets
    for (let i = bullets.length - 1; i >= 0; i--) {
        bullets[i].y -= bullets[i].speed * (deltaTime / 16);
        if (bullets[i].y < 0) {
            bullets.splice(i, 1);
        }
    }

    // Spawn asteroids
    asteroidSpawnCounter++;
    if (asteroidSpawnCounter >= asteroidSpawnRate && asteroids.length < maxAsteroids) {
        spawnAsteroid();
        asteroidSpawnCounter = 0;
    }

    // Move asteroids
    for (let i = asteroids.length - 1; i >= 0; i--) {
        asteroids[i].y += asteroids[i].speed * (deltaTime / 16);
        asteroids[i].rotation += asteroids[i].rotationSpeed * (deltaTime / 16);
        
        // Check if asteroid is out of screen
        if (asteroids[i].y > canvas.height + asteroids[i].size) {
            asteroids.splice(i, 1);
        }
    }

    // Update stars twinkling
    stars.forEach(star => {
        star.twinklePhase += star.twinkleSpeed * (deltaTime / 16);
        star.brightness = 0.5 + Math.sin(star.twinklePhase) * 0.3;
    });
    
    // Update engine particles
    if (ship.engineOn) {
        // Add new particles
        for (let i = 0; i < 2; i++) {
            ship.engineParticles.push({
                x: ship.x + ship.width / 2 + (Math.random() - 0.5) * 10,
                y: ship.y + ship.height,
                size: Math.random() * 3 + 1,
                speed: Math.random() * 3 + 2,
                life: 20 + Math.random() * 10,
                color: `hsl(${Math.random() * 20 + 20}, 100%, 50%)`
            });
        }
    }
    
    // Update particles
    for (let i = ship.engineParticles.length - 1; i >= 0; i--) {
        ship.engineParticles[i].y += ship.engineParticles[i].speed * (deltaTime / 16);
        ship.engineParticles[i].life--;
        
        if (ship.engineParticles[i].life <= 0) {
            ship.engineParticles.splice(i, 1);
        }
    }

    // Check collisions
    checkCollisions();
    
    // Check for level up
    checkLevelUp();
}

function spawnAsteroid() {
    const size = Math.random() * 40 + 20;
    const x = Math.random() * (canvas.width - size);
    // FASTER SPEED INCREASE: +0.5 per level for noticeable progression
    const speed = Math.random() * 2 + asteroidSpeed + (level * 0.5);

    // Create asteroid with different shapes
    const type = Math.floor(Math.random() * 3);
    asteroids.push({
        x: x,
        y: -size,
        size: size,
        speed: speed,
        rotation: 0,
        rotationSpeed: (Math.random() - 0.5) * 0.05,
        vertices: createAsteroidVertices(size, type),
        color: getAsteroidColor(type)
    });
}

function createAsteroidVertices(size, type) {
    const vertices = [];
    const numPoints = 8 + Math.floor(Math.random() * 5);
    
    for (let i = 0; i < numPoints; i++) {
        const angle = (i / numPoints) * Math.PI * 2;
        let radius;
        
        if (type === 0) { // Rocky
            radius = size * (0.7 + Math.random() * 0.3);
        } else if (type === 1) { // Metallic
            radius = size * (0.8 + Math.random() * 0.2);
        } else { // Icy
            radius = size * (0.6 + Math.random() * 0.4);
        }
        
        vertices.push({
            x: Math.cos(angle) * radius,
            y: Math.sin(angle) * radius
        });
    }
    
    return vertices;
}

function getAsteroidColor(type) {
    const colors = [
        ['#996633', '#774422', '#552211'], // Rocky
        ['#888888', '#aaaaaa', '#666666'], // Metallic
        ['#88ccff', '#aaddff', '#66bbff']  // Icy
    ];
    return colors[type][Math.floor(Math.random() * colors[type].length)];
}

function checkCollisions() {
    // Bullet-asteroid collisions - FIXED COLLISION DETECTION
    for (let i = bullets.length - 1; i >= 0; i--) {
        for (let j = asteroids.length - 1; j >= 0; j--) {
            if (checkBulletAsteroidCollision(bullets[i], asteroids[j])) {
                // Create explosion
                createExplosion(
                    asteroids[j].x + asteroids[j].size / 2,
                    asteroids[j].y + asteroids[j].size / 2,
                    asteroids[j].size / 2
                );
                
                // Remove both bullet and asteroid
                bullets.splice(i, 1);
                asteroids.splice(j, 1);
                // SLOWER SCORING: Only 1 point per asteroid
                score += 1;
                updateScore();
                break;
            }
        }
    }

    // Ship-asteroid collisions
    for (let i = asteroids.length - 1; i >= 0; i--) {
        if (checkCollision(ship, asteroids[i])) {
            // Create explosion
            createExplosion(
                asteroids[i].x + asteroids[i].size / 2,
                asteroids[i].y + asteroids[i].size / 2,
                asteroids[i].size / 2
            );
            
            asteroids.splice(i, 1);
            lives--;
            updateScore();
            
            // Flash screen red on hit
            ctx.fillStyle = 'rgba(255, 0, 0, 0.3)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            if (lives <= 0) {
                gameOver();
            }
        }
    }
}

// Fixed collision detection for bullet-asteroid
function checkBulletAsteroidCollision(bullet, asteroid) {
    // Get asteroid center and radius
    const asteroidCenterX = asteroid.x + asteroid.size / 2;
    const asteroidCenterY = asteroid.y + asteroid.size / 2;
    const asteroidRadius = asteroid.size / 2;
    
    // Get bullet center
    const bulletCenterX = bullet.x + bullet.width / 2;
    const bulletCenterY = bullet.y + bullet.height / 2;
    
    // Calculate distance between centers
    const dx = asteroidCenterX - bulletCenterX;
    const dy = asteroidCenterY - bulletCenterY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    // Check if distance is less than asteroid radius + bullet radius
    return distance < (asteroidRadius + bullet.width / 2);
}

// Original collision detection for ship-asteroid
function checkCollision(obj1, obj2) {
    // Simple circle collision detection
    const dx = (obj1.x + obj1.width / 2) - (obj2.x + obj2.size / 2);
    const dy = (obj1.y + obj1.height / 2) - (obj2.y + obj2.size / 2);
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    return distance < (obj1.width / 2 + obj2.size / 2);
}

function createExplosion(x, y, radius) {
    // Create particles for explosion
    const particles = [];
    const numParticles = 15 + Math.floor(Math.random() * 10);
    
    for (let i = 0; i < numParticles; i++) {
        particles.push({
            x: x,
            y: y,
            size: Math.random() * 3 + 2,
            speedX: (Math.random() - 0.5) * 5,
            speedY: (Math.random() - 0.5) * 5,
            color: `hsl(${Math.random() * 30 + 10}, 100%, 50%)`,
            life: 30 + Math.random() * 20
        });
    }
    
    // Draw explosion immediately
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    
    particles.forEach(p => {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    });
    
    ctx.restore();
}

function checkLevelUp() {
    if (score >= levelUpScore) {
        level++;
        updateLevel();
        
        // FASTER DIFFICULTY INCREASE
        // Speed increases faster - 0.8 per level for noticeable progression
        asteroidSpeed += 0.8;
        
        // Spawn rate decreases faster (asteroids appear more frequently)
        asteroidSpawnRate = Math.max(15, 70 - level * 6);
        
        // Maximum asteroids increases faster
        maxAsteroids = Math.min(15, 4 + Math.floor(level * 1.2));
        
        // Calculate points needed for next level: 10, 20, 30, 40, etc.
        scoreForNextLevel = level * 10;
        levelUpScore += scoreForNextLevel;
        
        // Show level up message
        showLevelUpMessage();
    }
}

function showLevelUpMessage() {
    // Create a temporary level up message
    const message = document.createElement('div');
    message.textContent = `LEVEL ${level}!`;
    message.style.position = 'absolute';
    message.style.top = '50%';
    message.style.left = '50%';
    message.style.transform = 'translate(-50%, -50%)';
    message.style.fontSize = 'clamp(24px, 8vw, 48px)';
    message.style.color = '#ffcc00';
    message.style.textShadow = '0 0 10px #ff9900';
    message.style.zIndex = '15';
    message.style.background = 'rgba(0, 0, 0, 0.7)';
    message.style.padding = '20px';
    message.style.borderRadius = '15px';
    message.style.animation = 'fadeInOut 2s forwards';
    
    document.getElementById('gameContainer').appendChild(message);
    
    // Remove message after animation
    setTimeout(() => {
        message.remove();
    }, 2000);
}

function updateScore() {
    const hearts = '❤️'.repeat(lives) + '♡'.repeat(3 - lives);
    scoreDisplay.innerHTML = `Score: <span style="color: #00ffff">${score}</span> | Shields: <span style="color: #ff3366">${hearts}</span>`;
}

function updateLevel() {
    levelDisplay.innerHTML = `Level: <span style="color: #ff9900">${level}</span> | Next: ${levelUpScore} pts`;
}

function gameOver() {
    gameRunning = false;
    finalScoreDisplay.textContent = score;
    finalLevelDisplay.textContent = level;
    gameOverDisplay.style.display = 'block';
    startScreen.style.display = 'flex';
    cancelAnimationFrame(animationId);
}

function render() {
    // Clear canvas with gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#000428');
    gradient.addColorStop(1, '#004e92');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw moon
    const moonSize = Math.min(100, canvas.width * 0.15);
    ctx.drawImage(moonImage, canvas.width - moonSize - 20, 20, moonSize, moonSize);

    // Draw stars
    ctx.save();
    stars.forEach(star => {
        const alpha = star.brightness;
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Move stars for parallax effect
        star.y += star.speed * (deltaTime / 16);
        if (star.y > canvas.height) {
            star.y = 0;
            star.x = Math.random() * canvas.width;
        }
    });
    ctx.restore();

    // Draw bullets
    bullets.forEach(bullet => {
        // Bullet glow
        const gradient = ctx.createRadialGradient(
            bullet.x + bullet.width / 2,
            bullet.y + bullet.height / 2,
            0,
            bullet.x + bullet.width / 2,
            bullet.y + bullet.height / 2,
            bullet.width * 2
        );
        gradient.addColorStop(0, 'rgba(255, 255, 0, 0.8)');
        gradient.addColorStop(0.5, 'rgba(255, 200, 0, 0.3)');
        gradient.addColorStop(1, 'rgba(255, 100, 0, 0)');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(
            bullet.x - bullet.width,
            bullet.y - bullet.height,
            bullet.width * 3,
            bullet.height * 3
        );
        
        // Bullet core
        ctx.fillStyle = '#ffff00';
        ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
    });

    // Draw asteroids
    asteroids.forEach(asteroid => {
        ctx.save();
        ctx.translate(asteroid.x + asteroid.size / 2, asteroid.y + asteroid.size / 2);
        ctx.rotate(asteroid.rotation);
        
        // Asteroid glow
        const gradient = ctx.createRadialGradient(
            0, 0, 0,
            0, 0, asteroid.size
        );
        gradient.addColorStop(0, asteroid.color);
        gradient.addColorStop(1, 'rgba(0,0,0,0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, asteroid.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw asteroid shape
        ctx.fillStyle = asteroid.color;
        ctx.beginPath();
        ctx.moveTo(asteroid.vertices[0].x, asteroid.vertices[0].y);
        for (let i = 1; i < asteroid.vertices.length; i++) {
            ctx.lineTo(asteroid.vertices[i].x, asteroid.vertices[i].y);
        }
        ctx.closePath();
        ctx.fill();
        
        // Add some highlights
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        ctx.restore();
    });

    // Draw ship - improved design
    ctx.save();
    ctx.translate(ship.x + ship.width / 2, ship.y + ship.height / 2);
    
    // Ship body - sleeker design
    ctx.fillStyle = '#00aaff';
    ctx.beginPath();
    
    // Main body
    ctx.moveTo(0, -ship.height / 2);
    ctx.lineTo(ship.width / 3, ship.height / 4);
    ctx.lineTo(ship.width / 2.5, ship.height / 2);
    ctx.lineTo(-ship.width / 2.5, ship.height / 2);
    ctx.lineTo(-ship.width / 3, ship.height / 4);
    ctx.closePath();
    ctx.fill();
    
    // Wings
    ctx.fillStyle = '#0088cc';
    ctx.beginPath();
    ctx.moveTo(ship.width / 3, ship.height / 4);
    ctx.lineTo(ship.width / 2, 0);
    ctx.lineTo(ship.width / 3, ship.height / 2);
    ctx.closePath();
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(-ship.width / 3, ship.height / 4);
    ctx.lineTo(-ship.width / 2, 0);
    ctx.lineTo(-ship.width / 3, ship.height / 2);
    ctx.closePath();
    ctx.fill();
    
    // Ship details
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Cockpit
    ctx.fillStyle = 'rgba(150, 220, 255, 0.8)';
    ctx.beginPath();
    ctx.arc(0, -ship.height / 6, ship.width / 6, 0, Math.PI * 2);
    ctx.fill();
    
    // Engine glow when moving
    if (ship.engineOn) {
        const gradient = ctx.createLinearGradient(
            0, ship.height / 2,
            0, ship.height / 2 + 30
        );
        gradient.addColorStop(0, 'rgba(255, 100, 0, 0.8)');
        gradient.addColorStop(0.5, 'rgba(255, 200, 0, 0.5)');
        gradient.addColorStop(1, 'rgba(255, 200, 0, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(-ship.width / 4, ship.height / 2);
        ctx.lineTo(0, ship.height / 2 + 30);
        ctx.lineTo(ship.width / 4, ship.height / 2);
        ctx.closePath();
        ctx.fill();
    }
    
    ctx.restore();
    
    // Draw engine particles
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ship.engineParticles.forEach(p => {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.restore();
}