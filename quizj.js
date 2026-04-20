const quizData = [{
        question: "How do you spend your free time?",
        options: [
            { text: "Reading books", type: "introvert" },
            { text: "Hanging out with friends", type: "extrovert" },
            { text: "Trying new things", type: "adventurous" }
        ]
    },
    {
        question: "What describes you best?",
        options: [
            { text: "Calm and thoughtful", type: "introvert" },
            { text: "Energetic and social", type: "extrovert" },
            { text: "Curious and bold", type: "adventurous" }
        ]
    },
    {
        question: "Your ideal weekend?",
        options: [
            { text: "Stay at home", type: "introvert" },
            { text: "Party or events", type: "extrovert" },
            { text: "Travel or explore", type: "adventurous" }
        ]
    }
];

let currentQuestion = 0;
let scores = {
    introvert: 0,
    extrovert: 0,
    adventurous: 0
};

const quiz = document.getElementById("quiz");
const nextBtn = document.getElementById("nextBtn");
const result = document.getElementById("result");

let selectedType = null;

function loadQuestion() {
    selectedType = null;
    quiz.innerHTML = "";

    const q = quizData[currentQuestion];

    const questionEl = document.createElement("h3");
    questionEl.textContent = q.question;
    quiz.appendChild(questionEl);

    q.options.forEach(option => {
        const div = document.createElement("div");
        div.classList.add("option");
        div.textContent = option.text;

        div.addEventListener("click", () => {
            document.querySelectorAll(".option").forEach(o => o.classList.remove("selected"));
            div.classList.add("selected");
            selectedType = option.type;
        });

        quiz.appendChild(div);
    });
}

nextBtn.addEventListener("click", () => {
    if (!selectedType) {
        alert("Please select an option");
        return;
    }

    scores[selectedType]++;

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quiz.classList.add("hidden");
    nextBtn.classList.add("hidden");
    result.classList.remove("hidden");

    let maxType = Object.keys(scores).reduce((a, b) =>
        scores[a] > scores[b] ? a : b
    );

    let message = "";

    if (maxType === "introvert") {
        message = "You are thoughtful and enjoy peaceful environments.";
    } else if (maxType === "extrovert") {
        message = "You are outgoing and love social interactions.";
    } else {
        message = "You are adventurous and love exploring new things!";
    }

    result.innerHTML = `<h3>Your Personality: ${maxType}</h3><p>${message}</p>`;
}

loadQuestion();