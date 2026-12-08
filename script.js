
const questions = [
    {
        question: "You receive an email saying your account will be blocked unless you verify your details immediately. What should you do?",
        options: [
            "Click the link immediately",
            "Reply with your password",
            "Check through the official website",
            "Forward it to friends"
        ],
        answer: 2,
        explanation: "Always visit the official website yourself instead of trusting unexpected links."
    },
    {
        question: "Which is a common warning sign of phishing?",
        options: [
            "Unexpected urgency",
            "A familiar sender you verified",
            "A normal school announcement",
            "A saved contact number"
        ],
        answer: 0,
        explanation: "Scammers often create urgency to pressure people into acting without checking."
    },
    {
        question: "A stranger asks for your OTP over a message. What should you do?",
        options: [
            "Share it quickly",
            "Never share it",
            "Post it online",
            "Send it to a friend"
        ],
        answer: 1,
        explanation: "Never share an OTP. Legitimate support staff should not ask you to disclose it."
    },
    {
        question: "What should you do with an unexpected attachment from an unknown sender?",
        options: [
            "Open it immediately",
            "Download it on every device",
            "Verify the sender first",
            "Forward it"
        ],
        answer: 2,
        explanation: "Unexpected attachments may be unsafe. Verify the sender before opening them."
    },
    {
        question: "Which practice helps protect online accounts?",
        options: [
            "Using the same password everywhere",
            "Sharing passwords with friends",
            "Using unique passwords and MFA",
            "Writing passwords in public"
        ],
        answer: 2,
        explanation: "Unique passwords and multi-factor authentication improve account security."
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("nextBtn");
const progressElement = document.getElementById("progress");
const progressBar = document.getElementById("progressBar");

function loadQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;
    progressElement.textContent =
        `${currentQuestion + 1} / ${questions.length}`;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    optionsElement.innerHTML = "";
    feedbackElement.textContent = "";
    nextButton.disabled = true;

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.textContent = option;
        button.className = "option";

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        optionsElement.appendChild(button);
    });
}

function checkAnswer(selected, selectedButton) {
    if (answered) return;

    answered = true;

    const q = questions[currentQuestion];
    const allOptions = document.querySelectorAll(".option");

    allOptions.forEach(button => {
        button.disabled = true;
    });

    if (selected === q.answer) {
        score++;
        selectedButton.classList.add("correct");
        feedbackElement.textContent =
            "Correct! " + q.explanation;
    } else {
        selectedButton.classList.add("wrong");
        allOptions[q.answer].classList.add("correct");

        feedbackElement.textContent =
            "Not quite. " + q.explanation;
    }

    nextButton.disabled = false;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    questionElement.hidden = true;
    optionsElement.hidden = true;
    feedbackElement.hidden = true;
    nextButton.hidden = true;

    document.getElementById("result").hidden = false;

    document.getElementById("finalScore").textContent =
        `Your score: ${score} / ${questions.length}`;

    let message;

    if (score === 5) {
        message = "Excellent! You understand these phishing warning signs.";
    } else if (score >= 3) {
        message = "Good effort! Keep learning about online safety.";
    } else {
        message = "Keep practising. Learn to recognize suspicious messages.";
    }

    document.getElementById("finalMessage").textContent = message;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    questionElement.hidden = false;
    optionsElement.hidden = false;
    feedbackElement.hidden = false;
    nextButton.hidden = false;

    document.getElementById("result").hidden = true;

    loadQuestion();
}

nextButton.addEventListener("click", nextQuestion);

loadQuestion();
