export class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 36;
        this.height = 44;
        
        this.velX = 0;
        this.velY = 0;
        this.speed = 320;
        this.jumpPower = 600;
        this.gravity = 1800;
        this.maxFall = 900;
        
        this.onGround = false;
        this.jumping = false;
        this.facing = 1;
        
        // СИСТЕМА ДВОЙНОГО ПРЫЖКА
        this.jumpCount = 0;
        this.maxJumps = 2; // Максимум 2 прыжка (обычный + двойной)
        this.canJump = true;
        this.jumpCooldown = 0;
    }

    get rect() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }

    reset(x, y) {
        this.x = x;
        this.y = y;
        this.velX = 0;
        this.velY = 0;
        this.onGround = false;
        this.jumping = false;
        
        // Сброс двойного прыжка
        this.jumpCount = 0;
        this.canJump = true;
        this.jumpCooldown = 0;
    }

    update(dt, input, platforms) {
        // Обновление кулдауна прыжка
        if (this.jumpCooldown > 0) {
            this.jumpCooldown -= dt;
            if (this.jumpCooldown <= 0) {
                this.canJump = true;
            }
        }
        
        // Движение по горизонтали
        let dir = 0;
        if (input.isDown("a") || input.isDown("arrowleft")) dir -= 1;
        if (input.isDown("d") || input.isDown("arrowright")) dir += 1;
        
        this.velX = dir * this.speed;
        if (dir !== 0) this.facing = dir;
        
        // СИСТЕМА ДВОЙНОГО ПРЫЖКА
        const jumpPressed = input.isDown("w") || input.isDown("arrowup") || input.isDown("space");
        
        if (jumpPressed && this.canJump) {
            if (this.onGround) {
                // Первый прыжок с земли
                this.velY = -this.jumpPower;
                this.jumping = true;
                this.onGround = false;
                this.jumpCount = 1;
                this.canJump = false;
                this.jumpCooldown = 0.2;
                
                // Анимация эффекта прыжка
                this.createJumpEffect();
                
            } else if (this.jumpCount < this.maxJumps) {
                // Двойной прыжок в воздухе (на 10% слабее)
                this.velY = -this.jumpPower * 0.9;
                this.jumping = true;
                this.jumpCount++;
                this.canJump = false;
                this.jumpCooldown = 0.2;
                
                // Эффект двойного прыжка
                this.createDoubleJumpEffect();
            }
        }
        
        // Гравитация
        this.velY += this.gravity * dt;
        if (this.velY > this.maxFall) this.velY = this.maxFall;
        
        // Движение по X
        this.x += this.velX * dt;
        this.collideX(platforms);
        
        // Движение по Y
        this.y += this.velY * dt;
        this.onGround = false;
        this.collideY(platforms);
        
        // Сброс счетчика прыжков при приземлении
        if (this.onGround) {
            this.jumpCount = 0;
        }
    }

    collideX(platforms) {
        for (const platform of platforms) {
            if (this.checkCollision(platform)) {
                if (this.velX > 0) {
                    this.x = platform.rect.x - this.width;
                } else if (this.velX < 0) {
                    this.x = platform.rect.x + platform.rect.width;
                }
                this.velX = 0;
            }
        }
    }

    collideY(platforms) {
        for (const platform of platforms) {
            if (this.checkCollision(platform)) {
                if (this.velY > 0) {
                    this.y = platform.rect.y - this.height;
                    this.velY = 0;
                    this.onGround = true;
                    this.jumping = false;
                } else if (this.velY < 0) {
                    this.y = platform.rect.y + platform.rect.height;
                    this.velY = 0;
                }
            }
        }
    }

    checkCollision(platform) {
        return (
            this.x < platform.rect.x + platform.rect.width &&
            this.x + this.width > platform.rect.x &&
            this.y < platform.rect.y + platform.rect.height &&
            this.y + this.height > platform.rect.y
        );
    }

    createJumpEffect() {
        // Можно добавить частицы или эффект при прыжке
        console.log("Прыжок!");
    }

    createDoubleJumpEffect() {
        // Специальный эффект для двойного прыжка
        console.log("Двойной прыжок!");
    }

    draw(ctx) {
        // Градиент для игрока
        const gradient = ctx.createLinearGradient(
            this.x, this.y,
            this.x, this.y + this.height
        );
        
        // Цвет меняется в зависимости от доступных прыжков
        if (this.maxJumps - this.jumpCount > 0) {
            // Есть доступные прыжки - яркий цвет
            gradient.addColorStop(0, "#9d4edd");
            gradient.addColorStop(1, "#00f3ff");
        } else {
            // Нет доступных прыжков - тусклый цвет
            gradient.addColorStop(0, "#6b3d9d");
            gradient.addColorStop(1, "#008b8b");
        }
        
        ctx.save();
        
        // Тело игрока
        ctx.fillStyle = gradient;
        ctx.shadowColor = "#00f3ff";
        ctx.shadowBlur = 10;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        // Обводка
        ctx.shadowBlur = 0;
        ctx.strokeStyle = "rgba(255, 255, 255, 0.8)";
        ctx.lineWidth = 2;
        ctx.strokeRect(this.x, this.y, this.width, this.height);
        
        // Глаза
        ctx.fillStyle = "#ffffff";
        const eyeX = this.facing === 1 ? 
            this.x + this.width - 12 : 
            this.x + 8;
        ctx.beginPath();
        ctx.arc(eyeX, this.y + 14, 5, 0, Math.PI * 2);
        ctx.fill();
        
        // Зрачок
        ctx.fillStyle = "#000000";
        ctx.beginPath();
        const pupilOffset = this.velX === 0 ? 0 : (this.velX > 0 ? 2 : -2);
        ctx.arc(eyeX + pupilOffset, this.y + 14, 2, 0, Math.PI * 2);
        ctx.fill();
        
        // Индикатор прыжков на спине
        const jumpsLeft = this.maxJumps - this.jumpCount;
        if (jumpsLeft > 0) {
            ctx.fillStyle = jumpsLeft === 2 ? "#00ff00" : "#ffff00";
            ctx.font = "10px Arial";
            ctx.textAlign = "center";
            ctx.fillText(jumpsLeft === 2 ? "2X" : "1X", 
                this.x + this.width/2, 
                this.y + this.height - 8);
        }
        
        ctx.restore();
    }
}