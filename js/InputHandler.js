export class InputHandler {
    constructor() {
        this.keys = new Set();
        
        this.handleKeyDown = (e) => {
            const key = e.key.toLowerCase();
            if (["arrowleft", "arrowright", "arrowup", "a", "d", "w", " "].includes(key)) {
                e.preventDefault();
            }
            this.keys.add(key === " " ? "space" : key);
        };
        
        this.handleKeyUp = (e) => {
            const key = e.key.toLowerCase();
            this.keys.delete(key === " " ? "space" : key);
        };
        
        window.addEventListener("keydown", this.handleKeyDown, { passive: false });
        window.addEventListener("keyup", this.handleKeyUp);
    }

    isDown(key) {
        return this.keys.has(key);
    }

    destroy() {
        window.removeEventListener("keydown", this.handleKeyDown);
        window.removeEventListener("keyup", this.handleKeyUp);
    }
}