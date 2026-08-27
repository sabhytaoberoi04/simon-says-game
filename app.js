let red = document.querySelector("#red");
let yellow = document.querySelector("#yellow");
let green = document.querySelector("#green");
let blue = document.querySelector("#blue");

let h2 = document.querySelector("h2");

let gameSeq = [];
let userSeq = [];

let btns = ["red", "yellow", "green", "blue"];

let level = 0;
let started = false;

document.addEventListener("keydown", function() {
    if (started == false) {
        started = true;
        levelUp();
    }
});

function flash(btn) {
    btn.classList.add("flash");

    setTimeout(function() {
        btn.classList.remove("flash");
    }, 250);
}

function levelUp() {
    userSeq = [];
    level++;

    h2.innerText = "Level " + level;

    let randomIdx = Math.floor(Math.random() * 4);
    let randomColor = btns[randomIdx];

    gameSeq.push(randomColor);

    let randomBtn = document.querySelector("#" + randomColor);

    flash(randomBtn);
}

function checkAns(idx) {
    if (userSeq[idx] == gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 800);
        }
    } else {
        gameOver();
    }
}

function btnPress() {
    if (started == false) {
        return;
    }

    let btn = this;
    let userColor = btn.id;

    userSeq.push(userColor);

    flash(btn);

    let idx = userSeq.length - 1;

    checkAns(idx);
}

function gameOver() {
    h2.innerText = "Game Over! Press any key to restart";

    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}

red.addEventListener("click", btnPress);
yellow.addEventListener("click", btnPress);
green.addEventListener("click", btnPress);
blue.addEventListener("click", btnPress);