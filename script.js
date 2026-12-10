const fortunes = {
    eight: [
        "It is certain.",
        "Without a doubt.",
        "Absolutely!",
        "The future looks bright.",
        "Signs point to yes.",
        "You may rely on it.",
        "Most likely.",
        "Ask again later.",
        "The answer is unclear.",
        "Try again tomorrow.",
        "Don't count on it.",
        "Very doubtful.",
        "The universe says no.",
        "Not looking good.",
        "Your destiny awaits."
    ],

    meatball: [
        "Mamma mia! YES!",
        "The sauce says yes.",
        "A delicious future awaits.",
        "You have good taste in destiny.",
        "The meatball has spoken!",
        "Probably... with extra cheese.",
        "Not today, paisano.",
        "The answer is al dente.",
        "Ask after dinner.",
        "A spicy surprise is coming.",
        "The meatball is confused.",
        "Absolutely. That's amore!",
        "Nope. Try the spaghetti.",
        "Your luck is cooking!",
        "The future needs more sauce."
    ],

    conch: [
        "The ocean says yes.",
        "The tides are in your favor.",
        "A wave of good luck is coming.",
        "Follow the sea stars.",
        "The answer is hidden below.",
        "Not even the ocean knows.",
        "Swim toward your dreams.",
        "The currents say no.",
        "Ask the sea again.",
        "A surprise is drifting your way.",
        "Your treasure is closer than you think.",
        "The deep sea approves.",
        "Wait for the next wave.",
        "The shell has spoken!",
        "Today is your day to shine."
    ]
};

const randomQuestions = [
    "Will I have good luck today?",
    "Will I become famous?",
    "Will I discover something amazing?",
    "Is a surprise coming?",
    "Will my next adventure be exciting?",
    "Should I trust my instincts?",
    "Will tomorrow be better?"
];

const oracleType = document.body.dataset.oracle;
const questionInput = document.getElementById("question");
const askButton = document.getElementById("askButton");
const oracle = document.getElementById("oracle");
const counter = document.getElementById("counter");
const answerText = document.getElementById("answer");
const message = document.getElementById("message");
const historyList = document.getElementById("historyList");

const historyKey = "fateHistory_" + oracleType;
const countKey = "fateCount_" + oracleType;

let predictionCount = Number(localStorage.getItem(countKey)) || 0;
let history = JSON.parse(localStorage.getItem(historyKey) || "[]");
let soundOn = false;

counter.textContent = predictionCount;

function playSound() {
    if (!soundOn) return;

    try {
        const audio = new AudioContext();
        const oscillator = audio.createOscillator();
        const volume = audio.createGain();

        oscillator.connect(volume);
        volume.connect(audio.destination);

        oscillator.frequency.value = 440;
        volume.gain.setValueAtTime(0.12, audio.currentTime);
        volume.gain.exponentialRampToValueAtTime(
            0.001,
            audio.currentTime + 0.35
        );

        oscillator.start();
        oscillator.stop(audio.currentTime + 0.35);
    } catch (error) {
        console.log("Sound is unavailable.");
    }
}

function saveData() {
    localStorage.setItem(historyKey, JSON.stringify(history));
    localStorage.setItem(countKey, predictionCount);
}

function displayHistory() {
    historyList.innerHTML = "";

    if (history.length === 0) {
        historyList.innerHTML =
            '<li class="empty-history">Your predictions will appear here.</li>';
        return;
    }

    history.forEach(item => {
        const li = document.createElement("li");
        const question = document.createElement("div");
        const answer = document.createElement("strong");

        question.textContent = "Q: " + item.question;

        answer.textContent = "✦ " + item.answer;

        li.appendChild(question);
        li.appendChild(answer);
        historyList.appendChild(li);
    });
}

function askOracle() {
    const question = questionInput.value.trim();

    if (!question) {
        message.textContent = "You need to ask a question first!";
        questionInput.focus();
        return;
    }

    if (!question.endsWith("?")) {
        message.textContent = "Try ending your question with a question mark (?)";
        return;
    }

    const answers = fortunes[oracleType];
    const prediction = answers[Math.floor(Math.random() * answers.length)];

    message.textContent = "The answer has been revealed!";
    answerText.textContent = prediction;

    if (oracleType !== "eight") {
        oracle.classList.remove("shake");
        void oracle.offsetWidth;
        oracle.classList.add("shake");
    } else {
        oracle.classList.remove("shake");
        void oracle.offsetWidth;
        oracle.classList.add("shake");
    }

    predictionCount++;
    counter.textContent = predictionCount;

    history.unshift({
        question: question,
        answer: prediction
    });

    history = history.slice(0, 5);

    saveData();
    displayHistory();
    playSound();
}

askButton.addEventListener("click", askOracle);

questionInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        askOracle();
    }
});

document.querySelectorAll(".suggestion").forEach(button => {
    button.addEventListener("click", () => {
        questionInput.value = button.textContent;
        questionInput.focus();
    });
});

document.getElementById("randomButton").addEventListener("click", () => {
    questionInput.value =
        randomQuestions[Math.floor(Math.random() * randomQuestions.length)];

    questionInput.focus();
});

document.getElementById("clearHistory").addEventListener("click", () => {
    history = [];
    predictionCount = 0;

    counter.textContent = 0;
    answerText.textContent = oracleType === "eight" ? "ASK ME" : "";

    message.textContent = "Your fortune history has been cleared.";

    saveData();
    displayHistory();
});

document.getElementById("soundButton").addEventListener("click", event => {
    soundOn = !soundOn;

    event.currentTarget.textContent =
        soundOn ? "♫ Sound: On" : "♫ Sound: Off";

    if (soundOn) {
        playSound();
    }
});

displayHistory();