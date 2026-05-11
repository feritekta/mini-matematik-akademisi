const problemPool = {

    toplama: [
        (a, b, name) => `${name}’nin ${a} kalemi vardı. Annesi ${b} kalem daha aldı. Toplam kaç kalemi oldu?`,
        (a, b, name) => `Bir sınıfta ${a} öğrenci vardı. ${b} öğrenci daha geldi. Şimdi kaç öğrenci oldu?`,
        (a, b, name) => `${name} ${a} elma topladı. Sonra ${b} elma daha buldu. Toplam kaç elma oldu?`,
        (a, b, name) => `Bir kutuda ${a} oyuncak vardı. Üzerine ${b} oyuncak eklendi. Kaç oyuncak oldu?`,
        (a, b, name) => `${name} marketten ${a} kalem aldı. Sonra ${b} kalem daha aldı. Toplam kaç kalem aldı?`,
        (a, b, name) => `Bir çiftlikte ${a} tavuk vardı. ${b} tavuk daha eklendi. Kaç tavuk oldu?`,
        (a, b, name) => `Bir kitaplıkta ${a} kitap vardı. ${b} kitap daha yerleştirildi. Toplam kaç kitap oldu?`
    ],

    cikarma: [
        (a, b, name) => `${name}’nin ${a} şekeri vardı. ${b} tanesini yedi. Kaç şekeri kaldı?`,
        (a, b, name) => `Otobüste ${a} kişi vardı. ${b} kişi indi. Kaç kişi kaldı?`,
        (a, b, name) => `Bir kutuda ${a} kalem vardı. ${b} tanesi kayboldu. Kaç kaldı?`,
        (a, b, name) => `${name} ${a} TL parası vardı. ${b} TL harcadı. Kaç parası kaldı?`,
        (a, b, name) => `Bir rafta ${a} kitap vardı. ${b} kitap alındı. Kaç kitap kaldı?`
    ],

    carpma: [
        (a, b, name) => `${a} kutu var. Her kutuda ${b} elma var. Toplam kaç elma var?`,
        (a, b, name) => `Bir çiftlikte ${a} kümes var. Her kümes ${b} tavuk içeriyor. Kaç tavuk var?`,
        (a, b, name) => `${a} sıra var. Her sırada ${b} öğrenci oturuyor. Toplam kaç öğrenci var?`,
        (a, b, name) => `${name} ${a} paket aldı. Her pakette ${b} çikolata var. Kaç çikolata var?`
    ],

    bolme: [
        (a, b, name) => `${a * b} şeker ${b} çocuğa eşit paylaştırılıyor. Her çocuk kaç şeker alır?`,
        (a, b, name) => `${a * b} elma ${b} sepete eşit bölünüyor. Her sepette kaç elma olur?`,
        (a, b, name) => `${a * b} TL para ${b} kişiye eşit dağıtılıyor. Kişi başı kaç TL düşer?`
    ]
};

const names = ["Ali", "Ayşe", "Mehmet", "Zeynep", "Can", "Elif", "Efe", "Mert", "Deniz", "Arda"];

let currentAnswer = 0;
let xp = 0;
let level = 1;
let correct = 0;
let wrong = 0;
let questionCount = 1;

let currentClass = 1;
let currentOperation = "toplama";
let currentMode = "normal";
let currentDifficulty = "kolay";
let timer = null;
let timeLeft = 20;
let streak = 0;
let badges = [];
let questionLocked = false;
let requiredXP = level * 50;

function startTimer() {

    clearInterval(timer);

    timeLeft = 20;

    const timerEl = document.getElementById("timer");
    if (!timerEl) return; // 🔥 safety

    timerEl.innerText = timeLeft;

    timer = setInterval(() => {

        timeLeft--;

        timerEl.innerText = timeLeft;

        if (timeLeft <= 0) {

            clearInterval(timer);

            wrong++;

            document.getElementById("message").innerHTML = "⏰ Süre doldu!";
            document.getElementById("message").className = "message wrong";

            updateUI();
            generateQuestion();
        }

    }, 1000);
}

// ---------------- TOPIC ----------------
function updateTopic() {

    let title = "";

    if (currentOperation === "toplama") title = "➕ Toplama İşlemleri";
    if (currentOperation === "cikarma") title = "➖ Çıkarma İşlemleri";
    if (currentOperation === "carpma") title = "✖️ Çarpma İşlemleri";
    if (currentOperation === "bolme") title = "➗ Bölme İşlemleri";

    document.getElementById("topicTitle").innerText = title;
}

// ---------------- QUESTION ----------------
function generateQuestion() {

    let max = 10;
    uestionLocked = false; // 🔓 yeni soru açıldı
    questionLocked = false;

    if (currentClass == 1) {
        if (currentDifficulty == "kolay") max = 10;
        if (currentDifficulty == "orta") max = 20;
        if (currentDifficulty == "zor") max = 50;
        if (currentDifficulty == "cokzor") max = 100;
    }

    if (currentClass == 2) {
        if (currentDifficulty == "kolay") max = 20;
        if (currentDifficulty == "orta") max = 50;
        if (currentDifficulty == "zor") max = 100;
        if (currentDifficulty == "cokzor") max = 250;
    }

    if (currentClass == 3) {
        if (currentDifficulty == "kolay") max = 50;
        if (currentDifficulty == "orta") max = 100;
        if (currentDifficulty == "zor") max = 250;
        if (currentDifficulty == "cokzor") max = 500;
    }

    if (currentClass == 4) {
        if (currentDifficulty == "kolay") max = 100;
        if (currentDifficulty == "orta") max = 250;
        if (currentDifficulty == "zor") max = 500;
        if (currentDifficulty == "cokzor") max = 1000;
    }

    if (currentClass == 5) {
        if (currentDifficulty == "kolay") max = 250;
        if (currentDifficulty == "orta") max = 500;
        if (currentDifficulty == "zor") max = 1000;
        if (currentDifficulty == "cokzor") max = 5000;
    }

    let num1 = Math.floor(Math.random() * max);
    let num2 = Math.floor(Math.random() * max);

    let name = names[Math.floor(Math.random() * names.length)];
    let questionText = "";

    // ---------------- PROBLEM MODE ----------------
    if (currentMode === "problem") {

        let pool = problemPool[currentOperation];
        let template = pool[Math.floor(Math.random() * pool.length)];

        questionText = template(num1, num2, name);

        if (currentOperation === "toplama") currentAnswer = num1 + num2;
        if (currentOperation === "cikarma") currentAnswer = num1 - num2;
        if (currentOperation === "carpma") currentAnswer = num1 * num2;
        if (currentOperation === "bolme") currentAnswer = num1;
    }


    // ---------------- NORMAL MODE ----------------
    else {

        if (currentOperation === "toplama") {
            questionText = `${num1} + ${num2}`;
            currentAnswer = num1 + num2;
        }

        if (currentOperation === "cikarma") {
            questionText = `${num1} - ${num2}`;
            currentAnswer = num1 - num2;
        }

        if (currentOperation === "carpma") {
            questionText = `${num1} × ${num2}`;
            currentAnswer = num1 * num2;
        }

        if (currentOperation === "bolme") {
            let total = num1 * num2;
            questionText = `${total} ÷ ${num2}`;
            currentAnswer = num1;
        }


    }


    document.getElementById("question").innerText = questionText;
    document.getElementById("answer").value = "";
    document.getElementById("message").innerHTML = "";



    if (currentMode === "timed") {
        startTimer();
    }
}



// ---------------- CHECK ----------------
function checkAnswer() {
    if (questionLocked) return;
    questionLocked = true;

    let userAnswer = Number(document.getElementById("answer").value);
    let message = document.getElementById("message");

    if (userAnswer === currentAnswer) {

        correct++;
        streak++;

        let bonus = 10;
        if (streak >= 3) bonus = 15;
        if (streak >= 5) bonus = 20;

        xp += bonus;

        message.innerHTML = "✅ Harika! Doğru cevap!";
        message.className = "message correct";

        playSound("correct");
        confetti();

        if (xp >= requiredXP) {
            xp -= requiredXP;
            level++;
        }

    } else {

        wrong++;
        streak = 0;

        message.innerHTML = `❌ Yanlış! Doğru cevap: ${currentAnswer}`;
        message.className = "message wrong";

        playSound("wrong");
    }

    // 🔥 ADAPTIVE SYSTEM (DOĞRU YER)
    if (wrong >= 3) {
        currentDifficulty = "kolay";

    }

    if (correct >= 10) {
        currentDifficulty = "zor";
    }

    // 🏅 BADGE SYSTEM
    if (correct === 10 && !badges.includes("ilk10")) {
        badges.push("ilk10");
        alert("🏅 İlk 10 doğru!");
    }

    if (streak === 5 && !badges.includes("streak5")) {
        badges.push("streak5");
        alert("🔥 5 seri doğru!");
    }

    questionCount++;
    document.getElementById("questionNumber").innerText = questionCount;

    questionLocked = true;

    updateUI();
}

// ---------------- UI ----------------
function updateUI() {

    document.getElementById("xp").innerText = xp;
    document.getElementById("level").innerText = level;
    document.getElementById("correctCount").innerText = correct;
    document.getElementById("wrongCount").innerText = wrong;

    let progress = (xp / (level * 50)) * 100;
    document.getElementById("progress").style.width = progress + "%";
}

// ---------------- SELECTIONS ----------------
function selectClass(level, event) {
    currentClass = level;
    document.querySelectorAll(".class-btn").forEach(b => b.classList.remove("active"));
    event.target.classList.add("active");
    resetGame();
    generateQuestion();
}

function selectOperation(op, event) {
    currentOperation = op;
    document.querySelectorAll(".operation-btn").forEach(b => b.classList.remove("active"));
    event.target.classList.add("active");
    updateTopic();
    resetGame();
    generateQuestion();
}

function selectMode(mode, event) {
    currentMode = mode;

    document.querySelectorAll(".mode-btn")
        .forEach(b => b.classList.remove("active"));

    event.target.classList.add("active");

    // 🔥 TIMER CONTROL BURAYA
    if (currentMode === "timed") {
        startTimer();
    } else {
        clearInterval(timer);
        document.getElementById("timer").innerText = "20";
    }

    resetGame()
    generateQuestion();
}

function selectDifficulty(diff, event) {
    currentDifficulty = diff;
    document.querySelectorAll(".difficulty-btn").forEach(b => b.classList.remove("active"));
    event.target.classList.add("active");
    resetGame();
    generateQuestion();
}
// ---------------- GÜNLÜK GİRİŞ ----------------
function dailyReward() {

    let last = localStorage.getItem("lastLogin");
    let today = new Date().toDateString();

    if (last !== today) {

        xp += 50;

        localStorage.setItem("lastLogin", today);

        alert("🎁 Günlük ödül: +50 XP!");
    }
}
// ---------------- SES SİSTEMİ ----------------
function playSound(type) {

    let audio = new Audio();

    if (type === "correct") {
        audio.src = "correct.mp3";
    }

    if (type === "wrong") {
        audio.src = "wrong.mp3";
    }

    audio.play();
}
// ---------------- KONFETİ ----------------
function confetti() {
    for (let i = 0; i < 30; i++) {
        let c = document.createElement("div");
        c.innerText = "🎉";
        c.style.position = "fixed";
        c.style.left = Math.random() * 100 + "vw";
        c.style.top = "0";
        document.body.appendChild(c);

        setTimeout(() => c.remove(), 1000);
    }
}
// ---------------- resetGame ----------------
function resetGame() {

    correct = 0;
    wrong = 0;
    xp = 0;
    level = 1;
    streak = 0;
    questionCount = 1;

    currentAnswer = 0;

    document.getElementById("questionNumber").innerText = questionCount;
    document.getElementById("correctCount").innerText = correct;
    document.getElementById("wrongCount").innerText = wrong;
    document.getElementById("xp").innerText = xp;
    document.getElementById("level").innerText = level;

    document.getElementById("progress").style.width = "0%";

    document.getElementById("message").innerHTML = "";
}
// ---------------- DARK MODE ----------------
function toggleTheme() {
    document.body.classList.toggle("dark");
}

function initGame() {

    dailyReward();
    updateTopic();
    generateQuestion();
}

initGame();

