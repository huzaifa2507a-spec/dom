const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");
const submitBtn = document.getElementById("submit");
const feedbackEl = document.getElementById("feedback");
const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");

let score = 0;
let timeLeft = 30;
let timer;

let currentQuestion = {};

function generateQuestion() {

    let num1 = Math.floor(Math.random() * 10) + 1;
    let num2 = Math.floor(Math.random() * 10) + 1;

    let operators = ["+", "-", "*", "/"];

    let operator = operators[Math.floor(Math.random() * operators.length)];

    let answer;

    if (operator == "+") {

        answer = num1 + num2;

    }

    else if (operator == "-") {

        answer = num1 - num2;

    }

    else if (operator == "*") {

        answer = num1 * num2;

    }

    else {

        answer = Math.floor(Math.random() * 10) + 1;

        num2 = Math.floor(Math.random() * 10) + 1;

        num1 = answer * num2;

    }

    return {

        question: `${num1} ${operator} ${num2}`,

        answer: answer

    };

}

function showQuestion() {

    currentQuestion = generateQuestion();

    questionEl.innerHTML = currentQuestion.question;

    answerEl.value = "";

}

function startTimer() {

    timer = setInterval(function () {

        timerEl.innerHTML = `Time Left : ${timeLeft}s`;

        timeLeft--;

        if (timeLeft < 0) {

            clearInterval(timer);

            questionEl.innerHTML = "⏰ Time Up";

            feedbackEl.innerHTML = `Game Over <br> Final Score : ${score}`;

            answerEl.disabled = true;

            submitBtn.disabled = true;

        }

    },1000);

}

submitBtn.addEventListener("click", function () {

    let userAnswer = Number(answerEl.value);

    if (userAnswer === currentQuestion.answer) {

        feedbackEl.innerHTML = "✅ Correct Answer";

        feedbackEl.style.color = "green";

        score++;

    }

    else {

        feedbackEl.innerHTML = `❌ Wrong Answer <br> Correct Answer : ${currentQuestion.answer}`;

        feedbackEl.style.color = "red";

    }

    scoreEl.innerHTML = `Score : ${score}`;

    submitBtn.disabled = true;

    answerEl.disabled = true;

    setTimeout(function(){

        submitBtn.disabled = false;

        answerEl.disabled = false;

        feedbackEl.innerHTML = "";

        showQuestion();

    },2000);

});

showQuestion();

startTimer();
