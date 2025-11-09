let score1El = document.getElementById("score1")
let score2El = document.getElementById("score2")
let blackDiv1 = document.getElementById("black1")
let blackDiv2 = document.getElementById("black2")
let score1 = 0
let score2 = 0

function add1home() {
    score1 += 1
    score1El.textContent = score1
    updateLeaderboard()
}

function add2home() {
    score1 += 2
    score1El.textContent = score1
    updateLeaderboard()
}

function add3home() {
    score1 += 3
    score1El.textContent = score1
    updateLeaderboard()
}

function add1guest() {
    score2 += 1
    score2El.textContent = score2
    updateLeaderboard()
}

function add2guest() {
    score2 += 2
    score2El.textContent = score2
    updateLeaderboard()
}

function add3guest() {
    score2 += 3
    score2El.textContent = score2
    updateLeaderboard()
}

function updateLeaderboard() {
    if (score1 > score2) {
        blackDiv1.classList.add("leader")
        blackDiv2.classList.remove("leader")
    } else if (score2 > score1) {
        blackDiv2.classList.add("leader")
        blackDiv1.classList.remove("leader")
    } else if (score2 === score1) {
        blackDiv2.classList.remove("leader")
        blackDiv1.classList.remove("leader")
    }
}

function reset() {
    score1 = 0
    score2 = 0
    score1El.textContent = 0
    score2El.textContent = 0
    blackDiv2.classList.remove("leader")
    blackDiv1.classList.remove("leader")
}