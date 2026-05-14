alert("JS is working");

let questions = [
    {
        question: "What is 2 + 2?",
        options: ["2", "3", "4", "5"],
        answer: "4"
    },
    {
        question: "What is 10 / 2?", 
        options: ["2", "5", "10", "8"],
        answer: "5"
    }
];
let current = 0;
let score = 0;
function loadQuestion() {
    let q = questions[current];

    document.getElementById("question").innerText = q.question;

    let optionsHTML = "";
    for (let i = 0; i <
        q.options.length; i++) {
            let option = q.options[i];
        optionsHTML += <div onclick="checkAnswer('$
        {option}')">${option}</div> 
    }
    document.getElementById("options").innerHTML = optionsHTML;
}
function checkAnswer(option) {
    if (option === questions[current].answer){
        score++;
    }
    nextQuestion();
}
function nextQuestion(){
    current++;
    if (current < question.length) {
        loadQuestion();
    } else {
        showScore();
    }
}
function showScore() {
    document.querySelector(".quiz").innerHTML = 
    <h2>Your Score : ${score}/$
    {questions.length}</h2>;
}
loadQuestion();
