export class Platform {
    constructor(x, y, w, h, type = "normal", options = {}) {
        this.x = x;
        this.y = y;
        this.width = w;
        this.height = h;
        this.type = type;
        this.options = options;
        
        this.originalX = x;
        this.time = Math.random() * Math.PI * 2;
    }

    get rect() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }

    update(dt) {
        if (this.type === "moving" && this.options.speed) {
            this.time += dt;
            const offset = Math.sin(this.time) * this.options.range;
            this.x = this.originalX + offset;
        }
    }

    draw(ctx) {
        ctx.save();
        
        // Цвет платформы в зависимости от типа
        let color;
        switch(this.type) {
            case "ground":
                color = "#2d3748";
                break;
            case "ice":
                color = "rgba(0, 243, 255, 0.4)";
                break;
            case "jump":
                color = "rgba(255, 215, 0, 0.5)"; // Золотистый для платформ с прыжком
                break;
            case "moving":
                color = "rgba(255, 100, 100, 0.5)"; // Красноватый для движущихся
                break;
            default:
                color = "rgba(157, 78, 221, 0.4)";
        }
        
        ctx.fillStyle = color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        // Обводка
        ctx.strokeStyle = this.type === "ground" ? "#4a5568" : "rgba(255, 255, 255, 0.6)";
        ctx.lineWidth = 2;
        ctx.strokeRect(this.x, this.y, this.width, this.height);
        
        // Особые эффекты для разных типов платформ
        if (this.type === "ice") {
            ctx.strokeStyle = "rgba(0, 243, 255, 0.8)";
            ctx.setLineDash([5, 5]);
            ctx.strokeRect(this.x, this.y, this.width, this.height);
            ctx.setLineDash([]);
        }
        
        if (this.type === "jump") {
            // Эффект для платформ, помогающих с прыжками
            ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
            for (let i = 5; i < this.width; i += 15) {
                ctx.fillRect(this.x + i, this.y + 3, 8, 2);
            }
        }
        
        if (this.type === "moving") {
            // Стрелка направления для движущихся платформ
            ctx.fillStyle = "#ffff00";
            ctx.beginPath();
            ctx.moveTo(this.x + this.width/2, this.y - 8);
            ctx.lineTo(this.x + this.width/2 - 5, this.y);
            ctx.lineTo(this.x + this.width/2 + 5, this.y);
            ctx.closePath();
            ctx.fill();
        }
        
        ctx.restore();
    }
}