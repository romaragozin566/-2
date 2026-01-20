import { InputHandler } from "./InputHandler.js";
import { Player } from "./Player.js";
import { Platform } from "./Platform.js";
import { Star } from "./Star.js";

export class Game {
    constructor(canvas, ui) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.ui = ui;
        this.input = new InputHandler();
        
        this.player = new Player(60, 400);
        this.levelIndex = 0;
        this.levels = this.createLevels();
        
        this.platforms = [];
        this.stars = [];
        this.portal = { x: 850, y: 200, width: 40, height: 80 };
        
        this.score = 0;
        this.best = Number(localStorage.getItem("galaxy_best") || 0);
        
        this.state = "menu";
        this.lastTime = 0;
        this.gameRunning = false;
        
        this.loadLevel(0);
        this.updateUI();
    }

    createLevels() {
        return [
            {
                name: "Галактика Начал",
                hint: "Добро пожаловать! Двигайся (A/D), прыгай (Space), двойной прыжок в воздухе!",
                playerStart: { x: 60, y: 400 },
                portal: { x: 850, y: 200, width: 40, height: 80 },
                platforms: [
                    new Platform(0, 500, 960, 40, "ground"),
                    new Platform(120, 420, 180, 20, "normal"),
                    new Platform(320, 370, 160, 20, "normal"),
                    new Platform(520, 320, 160, 20, "normal"),
                    new Platform(700, 270, 140, 20, "normal"),
                    new Platform(200, 350, 80, 15, "jump"),
                    new Platform(450, 300, 80, 15, "jump")
                ],
                stars: [
                    new Star(200, 400),
                    new Star(400, 350),
                    new Star(600, 300),
                    new Star(770, 250)
                ]
            },
            {
                name: "Поля Астероидов",
                hint: "Прыгай через пропасти! Используй двойной прыжок для дальних дистанций.",
                playerStart: { x: 60, y: 450 },
                portal: { x: 900, y: 150, width: 40, height: 80 },
                platforms: [
                    new Platform(0, 500, 250, 40, "ground"),
                    new Platform(300, 500, 200, 40, "ground"),
                    new Platform(550, 500, 200, 40, "ground"),
                    new Platform(800, 500, 160, 40, "ground"),
                    new Platform(150, 380, 100, 20, "normal"),
                    new Platform(350, 320, 100, 20, "normal"),
                    new Platform(550, 260, 100, 20, "normal"),
                    new Platform(750, 200, 100, 20, "normal"),
                    new Platform(250, 440, 80, 15, "jump"),
                    new Platform(650, 380, 80, 15, "jump")
                ],
                stars: [
                    new Star(200, 350),
                    new Star(400, 290),
                    new Star(600, 230),
                    new Star(800, 170),
                    new Star(300, 410)
                ]
            },
            {
                name: "Лабиринт Кристаллов",
                hint: "Найди путь через лабиринт! Двойной прыжок поможет в трудных местах.",
                playerStart: { x: 60, y: 400 },
                portal: { x: 900, y: 70, width: 40, height: 80 },
                platforms: [
                    new Platform(0, 500, 960, 40, "ground"),
                    new Platform(0, 400, 200, 20, "normal"),
                    new Platform(250, 400, 200, 20, "ice"),
                    new Platform(500, 400, 200, 20, "normal"),
                    new Platform(750, 400, 200, 20, "ice"),
                    new Platform(100, 300, 200, 20, "normal"),
                    new Platform(400, 300, 200, 20, "ice"),
                    new Platform(700, 300, 200, 20, "normal"),
                    new Platform(200, 200, 200, 20, "ice"),
                    new Platform(600, 200, 200, 20, "normal"),
                    new Platform(0, 100, 300, 20, "ice"),
                    new Platform(400, 100, 300, 20, "normal")
                ],
                stars: [
                    new Star(150, 370),
                    new Star(350, 370),
                    new Star(600, 370),
                    new Star(850, 370),
                    new Star(200, 270),
                    new Star(500, 270),
                    new Star(800, 270),
                    new Star(300, 170)
                ]
            },
            {
                name: "Туманность Опасностей",
                hint: "Осторожно! Движущиеся платформы. Двойной прыжок спасёт в опасности.",
                playerStart: { x: 60, y: 450 },
                portal: { x: 900, y: 120, width: 40, height: 80 },
                platforms: [
                    new Platform(0, 500, 960, 40, "ground"),
                    new Platform(100, 440, 130, 20, "moving", { speed: 80, range: 150 }),
                    new Platform(320, 390, 130, 20, "normal"),
                    new Platform(540, 340, 130, 20, "ice"),
                    new Platform(760, 290, 130, 20, "normal"),
                    new Platform(200, 240, 130, 20, "moving", { speed: 100, range: 180 }),
                    new Platform(520, 190, 140, 20, "jump")
                ],
                stars: [
                    new Star(160, 410),
                    new Star(380, 360),
                    new Star(600, 310),
                    new Star(270, 210),
                    new Star(580, 160)
                ]
            },
            {
                name: "Финальная Галактика",
                hint: "Последний вызов! Используй все навыки, особенно двойной прыжок!",
                playerStart: { x: 60, y: 450 },
                portal: { x: 900, y: 80, width: 40, height: 80 },
                platforms: [
                    new Platform(0, 500, 960, 40, "ground"),
                    new Platform(100, 400, 120, 20, "moving", { speed: 120, range: 200 }),
                    new Platform(350, 400, 120, 20, "ice"),
                    new Platform(600, 400, 120, 20, "jump"),
                    new Platform(800, 400, 120, 20, "moving", { speed: 130, range: 150 }),
                    new Platform(200, 320, 120, 20, "normal"),
                    new Platform(450, 320, 120, 20, "moving", { speed: 90, range: 180 }),
                    new Platform(700, 320, 120, 20, "ice"),
                    new Platform(100, 240, 120, 20, "jump"),
                    new Platform(350, 240, 120, 20, "normal"),
                    new Platform(600, 240, 120, 20, "moving", { speed: 110, range: 160 }),
                    new Platform(800, 240, 120, 20, "normal"),
                    new Platform(250, 160, 120, 20, "ice"),
                    new Platform(500, 160, 120, 20, "moving", { speed: 130, range: 140 }),
                    new Platform(750, 160, 120, 20, "jump")
                ],
                stars: [
                    new Star(160, 380), new Star(410, 380), new Star(660, 380), new Star(860, 380),
                    new Star(260, 300), new Star(510, 300), new Star(760, 300),
                    new Star(160, 220), new Star(410, 220), new Star(660, 220), new Star(860, 220),
                    new Star(310, 140), new Star(560, 140), new Star(810, 140)
                ]
            }
        ];
    }

    loadLevel(levelIndex) {
        this.levelIndex = levelIndex;
        const level = this.levels[levelIndex];
        
        this.platforms = level.platforms;
        this.stars = level.stars;
        this.portal = level.portal;
        
        this.player.reset(level.playerStart.x, level.playerStart.y);
        
        this.ui.levelEl.textContent = levelIndex + 1;
        this.ui.levelInfo.textContent = `Уровень ${levelIndex + 1}: ${level.name} • Звёзд: ${level.stars.length}`;
        this.ui.hintEl.textContent = level.hint;
        this.ui.btnNext.style.display = "none";
        
        this.updateUI();
        this.render();
    }

    start() {
        if (this.state === "running") return;
        this.state = "running";
        this.gameRunning = true;
        this.ui.btnPause.disabled = false;
        this.ui.btnRestart.disabled = false;
        this.lastTime = performance.now();
        this.gameLoop(this.lastTime);
    }

    pauseToggle() {
        if (this.state === "running") {
            this.state = "paused";
            this.ui.hintEl.textContent = "Игра на паузе (ESC для продолжения)";
        } else if (this.state === "paused") {
            this.state = "running";
            this.lastTime = performance.now();
            this.gameLoop(this.lastTime);
        }
    }

    restart() {
        this.score = 0;
        this.loadLevel(0);
        this.state = "running";
        this.gameRunning = true;
        this.ui.hintEl.textContent = "Рестарт! Начни с первого уровня!";
        this.updateUI();
        this.lastTime = performance.now();
        this.gameLoop(this.lastTime);
    }

    nextLevel() {
        if (this.levelIndex < this.levels.length - 1) {
            this.loadLevel(this.levelIndex + 1);
            this.state = "running";
            this.gameRunning = true;
            this.lastTime = performance.now();
            this.gameLoop(this.lastTime);
        } else {
            this.state = "complete";
            this.gameRunning = false;
            this.ui.hintEl.textContent = "🎉 ПОБЕДА! Все 5 галактик покорены! 🏆 Нажми R для новой игры.";
            this.render();
        }
    }

    gameLoop(currentTime) {
        if (!this.gameRunning) return;
        
        const deltaTime = Math.min(0.033, (currentTime - this.lastTime) / 1000);
        this.lastTime = currentTime;
        
        if (this.state === "running") {
            this.update(deltaTime);
        }
        
        this.render();
        requestAnimationFrame((t) => this.gameLoop(t));
    }

    update(deltaTime) {
        // Обновление платформ
        this.platforms.forEach(platform => platform.update(deltaTime));
        
        // Обновление игрока с двойным прыжком
        this.player.update(deltaTime, this.input, this.platforms);
        
        // Границы экрана
        if (this.player.x < 0) this.player.x = 0;
        if (this.player.x > this.canvas.width - this.player.width) {
            this.player.x = this.canvas.width - this.player.width;
        }
        
        // Падение
        if (this.player.y > this.canvas.height + 200) {
            this.state = "lose";
            this.ui.hintEl.textContent = `Провал! Уровень ${this.levelIndex + 1} не пройден. Нажми Рестарт.`;
            this.gameRunning = false;
            return;
        }
        
        // Сбор звёзд
        let collectedAny = false;
        this.stars.forEach(star => {
            if (star.checkCollect(this.player)) {
                this.score += 10;
                collectedAny = true;
            }
        });
        if (collectedAny) this.updateUI();
        
        // Проверка победы на уровне
        const allCollected = this.stars.every(star => star.collected);
        if (allCollected && this.checkPortalCollision()) {
            if (this.levelIndex < this.levels.length - 1) {
                this.state = "levelComplete";
                this.gameRunning = false;
                this.ui.hintEl.textContent = `Уровень ${this.levelIndex + 1} пройден! Нажми "Далее" или N.`;
                this.ui.btnNext.style.display = "flex";
            } else {
                this.state = "complete";
                this.gameRunning = false;
                this.ui.hintEl.textContent = "🎉 ПОБЕДА! Все 5 галактик покорены! 🏆 Нажми R для новой игры.";
            }
        }
    }

    checkPortalCollision() {
        return (
            this.player.x < this.portal.x + this.portal.width &&
            this.player.x + this.player.width > this.portal.x &&
            this.player.y < this.portal.y + this.portal.height &&
            this.player.y + this.player.height > this.portal.y
        );
    }

    updateUI() {
        this.ui.scoreEl.textContent = this.score;
        this.ui.jumpsEl.textContent = this.player.maxJumps - this.player.jumpCount;
        
        if (this.score > this.best) {
            this.best = this.score;
            localStorage.setItem("galaxy_best", this.best);
            this.ui.bestEl.textContent = this.best;
        }
    }

    render() {
        const ctx = this.ctx;
        const { width, height } = this.canvas;
        
        // Очистка
        ctx.clearRect(0, 0, width, height);
        
        // Космический фон
        const gradient = ctx.createLinearGradient(0, 0, 0, height);
        gradient.addColorStop(0, "rgba(10, 16, 40, 0.9)");
        gradient.addColorStop(1, "rgba(5, 10, 25, 0.95)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
        
        // Портал
        ctx.save();
        ctx.fillStyle = "rgba(0, 243, 255, 0.3)";
        ctx.fillRect(this.portal.x, this.portal.y, this.portal.width, this.portal.height);
        ctx.strokeStyle = "rgba(157, 78, 221, 0.6)";
        ctx.lineWidth = 2;
        ctx.strokeRect(this.portal.x, this.portal.y, this.portal.width, this.portal.height);
        
        ctx.font = "12px Arial";
        ctx.fillStyle = "#00f3ff";
        ctx.textAlign = "center";
        ctx.fillText("ПОРТАЛ", this.portal.x + this.portal.width/2, this.portal.y + this.portal.height/2);
        ctx.restore();
        
        // Платформы
        this.platforms.forEach(platform => platform.draw(ctx));
        
        // Звёзды
        this.stars.forEach(star => star.draw(ctx));
        
        // Игрок
        this.player.draw(ctx);
        
        // Оставшиеся звёзды
        const left = this.stars.filter(star => !star.collected).length;
        ctx.save();
        ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
        ctx.font = "bold 16px Arial";
        ctx.fillText(`Звёзд осталось: ${left}`, 20, 30);
        
        // Индикатор двойного прыжка
        const jumpsLeft = this.player.maxJumps - this.player.jumpCount;
        ctx.fillText(`Прыжков: ${jumpsLeft}`, 20, 55);
        
        // Индикатор двойного прыжка над игроком
        if (jumpsLeft > 0 && !this.player.onGround) {
            ctx.fillStyle = "rgba(0, 255, 0, 0.8)";
            ctx.font = "bold 14px Arial";
            ctx.textAlign = "center";
            ctx.fillText(`${jumpsLeft}X`, 
                this.player.x + this.player.width/2, 
                this.player.y - 15);
        }
        ctx.restore();
        
        // Состояния игры
        if (this.state === "paused") {
            ctx.save();
            ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
            ctx.fillRect(0, 0, width, height);
            ctx.fillStyle = "#00f3ff";
            ctx.font = "bold 36px Arial";
            ctx.textAlign = "center";
            ctx.fillText("ПАУЗА", width/2, height/2);
            ctx.restore();
        }
        
        if (this.state === "levelComplete") {
            ctx.save();
            ctx.fillStyle = "rgba(0, 0, 0, 0.8)";
            ctx.fillRect(0, 0, width, height);
            ctx.fillStyle = "#00ff00";
            ctx.font = "bold 36px Arial";
            ctx.textAlign = "center";
            ctx.fillText("УРОВЕНЬ ПРОЙДЕН!", width/2, height/2 - 50);
            ctx.font = "24px Arial";
            ctx.fillStyle = "#ffff00";
            ctx.fillText(`Собрано звёзд: ${this.score}`, width/2, height/2);
            ctx.restore();
        }
        
        if (this.state === "complete") {
            ctx.save();
            ctx.fillStyle = "rgba(0, 0, 0, 0.9)";
            ctx.fillRect(0, 0, width, height);
            ctx.fillStyle = "#ffff00";
            ctx.font = "bold 48px Arial";
            ctx.textAlign = "center";
            ctx.fillText("🎉 ПОБЕДА! 🏆", width/2, height/2 - 80);
            ctx.font = "36px Arial";
            ctx.fillStyle = "#00f3ff";
            ctx.fillText("Все 5 галактик покорены!", width/2, height/2 - 20);
            ctx.font = "28px Arial";
            ctx.fillStyle = "#ff00ff";
            ctx.fillText(`Финальный счёт: ${this.score} звёзд`, width/2, height/2 + 40);
            ctx.restore();
        }
        
        if (this.state === "lose") {
            ctx.save();
            ctx.fillStyle = "rgba(0, 0, 0, 0.8)";
            ctx.fillRect(0, 0, width, height);
            ctx.fillStyle = "#ff4444";
            ctx.font = "bold 36px Arial";
            ctx.textAlign = "center";
            ctx.fillText("ПОРАЖЕНИЕ", width/2, height/2 - 50);
            ctx.font = "24px Arial";
            ctx.fillStyle = "#ffff00";
            ctx.fillText(`Собрано звёзд: ${this.score}`, width/2, height/2);
            ctx.restore();
        }
    }
}