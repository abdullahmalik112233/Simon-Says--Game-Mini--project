// --- Game State Variables ---
let gameseq = [];
let userseq = [];
let btns = ["yellow", "red", "green", "blue"];
let started = false;
let level = 0;

let h2 = document.querySelector("h2");
let allbtns = document.querySelectorAll(".box");

// --- Game Start Event (Keyboard + Screen Tap for Mobile) ---
document.addEventListener("keydown", startGame);
document.addEventListener("click", function (event) {
    // Modal clicks par game start na ho
    let isModalClick = event.target.closest("#rules-btn") || event.target.closest("#rules-modal");
    
    if (!started && !isModalClick) {
        startGame();
    }
});

function startGame() {
    if (document.activeElement) {
        document.activeElement.blur();
    }

    if (!started) {
        started = true;
        Levelup();
    }
}

// --- Flashing Animations ---
function gameflash(btn) {
    btn.classList.add("gameflash");
    setTimeout(function () {
        btn.classList.remove("gameflash");
    }, 250);
}

function userflash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);
}

// --- Level Up Logic ---
function Levelup() {
    userseq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randidx = Math.floor(Math.random() * 4);
    let randcolour = btns[randidx];
    let randbtn = document.querySelector(`.${randcolour}`);

    gameseq.push(randcolour);
    gameflash(randbtn);
}

// --- Answer Checking (SCORE FIX INCLUDED HERE) ---
function checkans(indx) {
    if (gameseq[indx] === userseq[indx]) {
        if (userseq.length === gameseq.length) {
            setTimeout(Levelup, 1000);
        }
    } else {
        // Red Flash Effect on Game Over
        document.body.style.backgroundColor = "red";
        setTimeout(function () {
            document.body.style.backgroundColor = "#FF9D9D";
        }, 150);

        // 🎯 Score Score Show karne ka exact Logic:
        // Current Level minus 1 = Total Completed Score
        let finalScore = level > 0 ? level - 1 : 0;
        h2.innerHTML = `Your score was <b>${finalScore}</b><br>Game Over! Press any key or tap screen to restart.`;

        // Screen message update hone ke BAAD reset karein
        reset();
    }
}

// --- Button Click Handler ---
function btnPress(event) {
    event.stopPropagation(); // Game trigger clicks keep clean

    if (!started) return; // Ignore clicks if game hasn't started

    let btn = this;
    userflash(btn);

    let usercolour = btn.getAttribute("id");
    userseq.push(usercolour);

    checkans(userseq.length - 1);
}

// Attach Event Listeners to Boxes
for (let btn of allbtns) {
    btn.addEventListener("click", btnPress);
}

// --- Reset Game ---
function reset() {
    started = false;
    userseq = [];
    gameseq = [];
    level = 0;
}

// --- Modal (How to Play Popup) Logic ---
document.addEventListener("DOMContentLoaded", function () {
    let modal = document.getElementById("rules-modal");
    let rulesBtn = document.getElementById("rules-btn");
    let closeBtn = document.querySelector(".close-btn");

    if (rulesBtn && modal && closeBtn) {
        rulesBtn.addEventListener("click", function (event) {
            event.stopPropagation();
            modal.style.display = "block";
        });

        closeBtn.addEventListener("click", function (event) {
            event.stopPropagation();
            modal.style.display = "none";
        });

        window.addEventListener("click", function (event) {
            if (event.target === modal) {
                modal.style.display = "none";
            }
        });
    }
});