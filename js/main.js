import { Game } from "./Game.js";

const canvas = document.getElementById("game");

const ui = {
    scoreEl: document.getElementById("score"),
    levelEl: document.getElementById("level"),
    bestEl: document.getElementById("best"),
    jumpsEl: document.getElementById("jumps"),
    hintEl: document.getElementById("hint"),
    levelInfo: document.getElementById("levelInfo"),
    btnStart: document.getElementById("btnStart"),
    btnPause: document.getElementById("btnPause"),
    btnRestart: document.getElementById("btnRestart"),
    btnNext: document.getElementById("btnNext"),
};

const game = new Game(canvas, ui);

ui.btnStart.addEventListener("click", () => game.start());
ui.btnPause.addEventListener("click", () => game.pauseToggle());
ui.btnRestart.addEventListener("click", () => game.restart());
ui.btnNext.addEventListener("click", () => game.nextLevel());

window.addEventListener("keydown", (e) => {
    if (e.key === "r" || e.key === "R") game.restart();
    if (e.key === "Escape") game.pauseToggle();
    if (e.key === "n" || e.key === "N") game.nextLevel();
});

ui.hintEl.textContent = "Двойной прыжок доступен! Space на земле + Space в воздухе!";
ui.bestEl.textContent = localStorage.getItem("galaxy_best") || "0";