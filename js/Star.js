export class Star {
    constructor(x, y, radius = 12) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.collected = false;
        this.time = Math.random() * Math.PI * 2;
        this.scale = 1;
    }

    checkCollect(player) {
        if (this.collected) return false;
        
        const dx = this.x - (player.x + player.width/2);
        const dy = this.y - (player.y + player.height/2);
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < this.radius + Math.min(player.width, player.height)/2) {
            this.collected = true;
            return true;
        }
        return false;
    }

    draw(ctx) {
        if (this.collected) return;
        
        this.time += 0.05;
        const floatY = Math.sin(this.time * 2) * 5;
        this.scale = 1 + Math.sin(this.time * 3) * 0.2;
        
        ctx.save();
        ctx.translate(this.x, this.y + floatY);
        ctx.scale(this.scale, this.scale);
        
        // Градиент звезды
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.radius);
        gradient.addColorStop(0, "#ffffff");
        gradient.addColorStop(0.4, "#ffff00");
        gradient.addColorStop(1, "#ff9900");
        
        ctx.fillStyle = gradient;
        ctx.shadowColor = "#ffff00";
        ctx.shadowBlur = 20;
        
        // Рисуем звезду
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const angle = (i * Math.PI) / 5 - Math.PI / 2;
            const radius = i % 2 === 0 ? this.radius : this.radius * 0.4;
            
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
        
        ctx.restore();
    }
}