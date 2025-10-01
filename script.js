class FruitCatcherGame {
    constructor() {
        this.canvas = document.getElementById('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.loadingScreen = document.getElementById('loading-screen');
        this.gamePopup = document.getElementById('game-popup');
        
        // Game state
        this.gameRunning = false;
        this.score = 0;
        this.lives = 3;
        this.level = 1;
        this.gameSpeed = 1;
        
        // Game objects
        this.basket = {
            x: this.canvas.width / 2 - 40,
            y: this.canvas.height - 80,
            width: 80,
            height: 60,
            speed: 5
        };
        
        this.fruits = [];
        this.fruitTypes = ['apple', 'orange', 'banana', 'grape', 'strawberry', 'kiwi'];
        this.fruitImages = {};
        this.basketImage = null;
        this.backgroundElements = [];
        
        // Input handling
        this.keys = {};
        
        // Game timing
        this.lastTime = 0;
        this.fruitSpawnTimer = 0;
        this.fruitSpawnInterval = 2000; // milliseconds
        
        this.init();
    }
    
    async init() {
        await this.loadAssets();
        this.setupEventListeners();
        this.hideLoadingScreen();
        this.createBackgroundElements();
        this.gameLoop();
    }
    
    async loadAssets() {
        const totalAssets = this.fruitTypes.length + 1; // fruits + basket
        let loadedAssets = 0;
        
        const updateProgress = () => {
            loadedAssets++;
            const progress = (loadedAssets / totalAssets) * 100;
            document.getElementById('loadingprogress').style.width = progress + '%';
            document.getElementById('loadingtext').textContent = 
                `Loading Images... ${Math.round(progress)}%`;
        };
        
        // Load fruit images
        for (let fruit of this.fruitTypes) {
            this.fruitImages[fruit] = await this.loadImage(`images/${fruit}.webp`);
            updateProgress();
        }
        
        // Load basket image
        this.basketImage = await this.loadImage('images/basket.jpeg');
        updateProgress();
    }
    
    loadImage(src) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = () => {
                // Fallback: create colored rectangle if image fails to load
                const canvas = document.createElement('canvas');
                canvas.width = 40;
                canvas.height = 40;
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = this.getRandomColor();
                ctx.fillRect(0, 0, 40, 40);
                ctx.fillStyle = 'white';
                ctx.font = '12px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(src.split('/')[1].split('.')[0], 20, 25);
                resolve(canvas);
            };
            img.src = src;
        });
    }
    
    getRandomColor() {
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dda0dd'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    setupEventListeners() {
        document.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
            if (e.code === 'Space') {
                e.preventDefault();
                if (!this.gameRunning) {
                    this.startGame();
                }
            }
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });
        
        // Mobile touch controls
        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            const rect = this.canvas.getBoundingClientRect();
            const touchX = touch.clientX - rect.left;
            
            if (touchX < this.canvas.width / 2) {
                this.keys['ArrowLeft'] = true;
            } else {
                this.keys['ArrowRight'] = true;
            }
        });
        
        this.canvas.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.keys['ArrowLeft'] = false;
            this.keys['ArrowRight'] = false;
        });
    }
    
    hideLoadingScreen() {
        this.loadingScreen.style.display = 'none';
    }
    
    createBackgroundElements() {
        // Create floating background elements
        for (let i = 0; i < 5; i++) {
            this.backgroundElements.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 20 + 10,
                speed: Math.random() * 0.5 + 0.1,
                opacity: Math.random() * 0.3 + 0.1
            });
        }
    }
    
    startGame() {
        this.gameRunning = true;
        this.score = 0;
        this.lives = 3;
        this.level = 1;
        this.gameSpeed = 1;
        this.fruits = [];
        this.fruitSpawnTimer = 0;
        this.basket.x = this.canvas.width / 2 - 40;
        this.gamePopup.style.display = 'none';
        this.updateUI();
    }
    
    spawnFruit() {
        const fruitType = this.fruitTypes[Math.floor(Math.random() * this.fruitTypes.length)];
        const fruit = {
            type: fruitType,
            x: Math.random() * (this.canvas.width - 40),
            y: -40,
            width: 40,
            height: 40,
            speed: (Math.random() * 2 + 1) * this.gameSpeed,
            caught: false,
            points: this.getFruitPoints(fruitType)
        };
        this.fruits.push(fruit);
    }
    
    getFruitPoints(fruitType) {
        const points = {
            'apple': 10,
            'orange': 15,
            'banana': 5,
            'grape': 20,
            'strawberry': 25,
            'kiwi': 30
        };
        return points[fruitType] || 10;
    }
    
    update(deltaTime) {
        if (!this.gameRunning) return;
        
        // Update basket position
        if (this.keys['ArrowLeft'] && this.basket.x > 0) {
            this.basket.x -= this.basket.speed;
        }
        if (this.keys['ArrowRight'] && this.basket.x < this.canvas.width - this.basket.width) {
            this.basket.x += this.basket.speed;
        }
        
        // Spawn fruits
        this.fruitSpawnTimer += deltaTime;
        if (this.fruitSpawnTimer >= this.fruitSpawnInterval) {
            this.spawnFruit();
            this.fruitSpawnTimer = 0;
        }
        
        // Update fruits
        for (let i = this.fruits.length - 1; i >= 0; i--) {
            const fruit = this.fruits[i];
            fruit.y += fruit.speed;
            
            // Check collision with basket
            if (this.checkCollision(fruit, this.basket) && !fruit.caught) {
                fruit.caught = true;
                this.score += fruit.points;
                this.fruits.splice(i, 1);
                continue;
            }
            
            // Remove fruits that hit the ground
            if (fruit.y > this.canvas.height) {
                this.fruits.splice(i, 1);
                if (!fruit.caught) {
                    this.lives--;
                    if (this.lives <= 0) {
                        this.gameOver();
                    }
                }
            }
        }
        
        // Update background elements
        this.backgroundElements.forEach(element => {
            element.y += element.speed;
            if (element.y > this.canvas.height) {
                element.y = -element.size;
                element.x = Math.random() * this.canvas.width;
            }
        });
        
        // Level progression
        if (this.score > 0 && this.score % 200 === 0 && this.score !== this.lastLevelScore) {
            this.level++;
            this.gameSpeed += 0.2;
            this.fruitSpawnInterval = Math.max(1000, this.fruitSpawnInterval - 200);
            this.lastLevelScore = this.score;
        }
        
        this.updateUI();
    }
    
    checkCollision(fruit, basket) {
        return fruit.x < basket.x + basket.width &&
               fruit.x + fruit.width > basket.x &&
               fruit.y < basket.y + basket.height &&
               fruit.y + fruit.height > basket.y;
    }
    
    render() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw background gradient
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(1, '#98FB98');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw background elements
        this.backgroundElements.forEach(element => {
            this.ctx.save();
            this.ctx.globalAlpha = element.opacity;
            this.ctx.fillStyle = 'white';
            this.ctx.beginPath();
            this.ctx.arc(element.x, element.y, element.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        });
        
        if (!this.gameRunning) {
            this.drawStartScreen();
            return;
        }
        
        // Draw fruits
        this.fruits.forEach(fruit => {
            if (this.fruitImages[fruit.type]) {
                this.ctx.drawImage(
                    this.fruitImages[fruit.type],
                    fruit.x, fruit.y, fruit.width, fruit.height
                );
            } else {
                // Fallback drawing
                this.ctx.fillStyle = this.getRandomColor();
                this.ctx.fillRect(fruit.x, fruit.y, fruit.width, fruit.height);
            }
        });
        
        // Draw basket
        if (this.basketImage) {
            this.ctx.drawImage(
                this.basketImage,
                this.basket.x, this.basket.y, this.basket.width, this.basket.height
            );
        } else {
            // Fallback basket
            this.ctx.fillStyle = '#8B4513';
            this.ctx.fillRect(this.basket.x, this.basket.y, this.basket.width, this.basket.height);
        }
    }
    
    drawStartScreen() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.fillStyle = 'white';
        this.ctx.font = 'bold 24px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('Press SPACE to Start', this.canvas.width / 2, this.canvas.height / 2);
        
        this.ctx.font = '16px Arial';
        this.ctx.fillText('Use Arrow Keys to Move', this.canvas.width / 2, this.canvas.height / 2 + 40);
    }
    
    gameOver() {
        this.gameRunning = false;
        document.getElementById('finalScoreNumber').textContent = this.score;
        this.gamePopup.style.display = 'flex';
    }
    
    updateUI() {
        document.getElementById('scoreNumber').textContent = this.score;
        document.getElementById('livesNumber').textContent = this.lives;
        document.getElementById('levelNumber').textContent = this.level;
    }
    
    gameLoop(currentTime = 0) {
        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;
        
        this.update(deltaTime);
        this.render();
        
        requestAnimationFrame((time) => this.gameLoop(time));
    }
}

// Global function for restart button
function startnewgame() {
    if (window.game) {
        window.game.startGame();
    }
}

// Initialize game when page loads
window.addEventListener('load', () => {
    window.game = new FruitCatcherGame();
});
