// Firebase setup
const app =
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
// =======================
// 🔐 ROLE PROTECTION
// =======================
const role = localStorage.getItem("role");

if (!role || role !== "student") {
    alert("Please login as student");
    window.location.href = "login.html";
}

// =======================
// 📚 DEFAULT QUESTIONS
// =======================
const allQuizData = {
    math: [
        { question: "2 + 2 = ?", options: ["3","4","5","6"], answer: "4" },
        { question: "5 × 3 = ?", options: ["15","10","20","8"], answer: "15" }
    ],
    english: [
        { question: "Opposite of hot", options: ["cold","warm","heat","fire"], answer: "cold" }
    ],
    physics: [
        { question: "Unit of force", options: ["Newton","Joule","Watt","Volt"], answer: "Newton" }
    ],
    biology: [
        { question: "Basic unit of life", options: ["Cell","Tissue","Organ","System"], answer: "Cell" }
    ]
};

// =======================
// 🎯 GET SUBJECT SAFELY
// =======================
const urlParams = new URLSearchParams(window.location.search);
const subject = (urlParams.get("subject") || "math").toLowerCase();

// =======================
// 💾 LOAD STORED QUESTIONS
// =======================
let stored = JSON.parse(localStorage.getItem("quizData"));

if (!stored || typeof stored !== "object") {
    stored = {};
}

// =======================
// 🧠 FINAL QUIZ DATA (SAFE)
// =======================
const quizData =
    stored[subject] && stored[subject].length > 0
        ? stored[subject]
        : allQuizData[subject] || allQuizData["math"];

// DEBUG (REMOVE LATER)
console.log("Subject:", subject);
console.log("QuizData:", quizData);

// =======================
// 🧩 VARIABLES
// =======================
let currentQuestion = 0;
let answers = [];
let flagged = [];
let timeLeft = 600;
let timer;

// =======================
// 👤 STUDENT INFO
// =======================
const studentName = localStorage.getItem("studentName") || "Unknown";
const examNo = localStorage.getItem("examNo") || "N/A";

document.getElementById("studentInfo").innerText =
    "Name: " + studentName + " | Exam No: " + examNo;

// =======================
// ⏱ TIMER
// =======================
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;

        document.getElementById("timer").innerText =
            "Time: " + timeLeft + "s";

        document.getElementById("progressBar").style.width =
            (timeLeft / 600) * 100 + "%";

        if (timeLeft <= 0) {
            clearInterval(timer);
            submitExam();
        }
    }, 1000);
}

// =======================
// 📖 LOAD QUESTION
// =======================
let quizData = [];
async function loadQuestionsFromFirebase() {
    const snapshot = await
    }

function loadQuestion() {
    if (!quizData || quizData.length === 0) {
        document.getElementById("question").innerText =
            "No questions available.";
        return;
    }

    const q = quizData[currentQuestion];

    document.getElementById("question").innerText = q.question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach(option => {
        const div = document.createElement("div");
        div.innerText = option;
        div.className = "option";

        if (answers[currentQuestion] === option) {
            div.classList.add("selected");
        }

        div.onclick = () => {
            answers[currentQuestion] = option;
            localStorage.setItem("answers", JSON.stringify(answers));
            loadQuestion();
        };

        optionsDiv.appendChild(div);
    });

    updateNav();
}

// =======================
// 🔢 NAVIGATION GRID
// =======================
function createNav() {
    const nav = document.getElementById("navGrid");
    nav.innerHTML = "";

    quizData.forEach((_, index) => {
        const div = document.createElement("div");
        div.innerText = index + 1;
        div.className = "nav-item";

        div.onclick = () => {
            currentQuestion = index;
            loadQuestion();
        };

        nav.appendChild(div);
    });
}

// =======================
// 🔄 UPDATE NAV
// =======================
function updateNav() {
    const navItems = document.getElementById("navGrid").children;

    for (let i = 0; i < navItems.length; i++) {
        navItems[i].className = "nav-item";

        if (i === currentQuestion) {
            navItems[i].classList.add("current");
        }

        if (answers[i]) {
            navItems[i].classList.add("answered");
        }

        if (flagged[i]) {
            navItems[i].classList.add("flagged");
        }
    }
}

// =======================
// ⏭ NEXT / PREV
// =======================
function nextQuestion() {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuestion();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

// =======================
// 🚩 FLAG
// =======================
function toggleFlag() {
    flagged[currentQuestion] = !flagged[currentQuestion];
    updateNav();
}

// =======================
// 📊 SUBMIT
// =======================
function submitExam() {
    if (!confirm("Submit exam?")) return;

    clearInterval(timer);

    let score = 0;
    let resultHTML = "";

    quizData.forEach((q, i) => {
        const userAns = answers[i];
        const correct = q.answer;

        if (userAns === correct) score++;

        resultHTML += `
        <div style="margin-bottom:10px;">
            <b>Q${i + 1}: ${q.question}</b><br>
            Your: ${userAns || "Not answered"}<br>
            Correct: ${correct}
        </div>`;
    });

    const percent = Math.round((score / quizData.length) * 100);

    document.body.innerHTML = `
        <h1>Result</h1>
        <h2>${studentName}</h2>
        <h2>${score}/${quizData.length} (${percent}%)</h2>
        ${resultHTML}
        <button onclick="logout()">Exit</button>
    `;
}

// =======================
// 🚪 LOGOUT
// =======================
function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}

// =======================
// ▶ START APP
// =======================
createNav();
loadQuestion();
startTimer();
