const quizData = [
    {
        question: "Who invented the Rubik's Cube?",
        options: ["Ernő Rubik", "Bobby Fischer", "Alan Turing", "Kenji Kasai"],
        correct: 0
    },
    {
        question: "In which year was the Rubik's Cube invented?",
        options: ["1965", "1974", "1982", "1990"],
        correct: 1
    },
    {
        question: "What was the original name for the cube?",
        options: ["Magic Cube", "The Block", "Pixel Cube", "Color Sphere"],
        correct: 0
    },
    {
        question: "Which of these is a pyramid-shaped cube?",
        options: ["2x2", "4x4", "Pyraminx", "Megaminx"],
        correct: 2
    }
];

let currentQuestionIndex = 0;
let score = 0;

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const resultArea = document.getElementById('result-area');
const scoreText = document.getElementById('score-text');

function loadQuestion() {
    if (currentQuestionIndex < quizData.length) {
        const currentQuiz = quizData[currentQuestionIndex];
        questionText.innerText = currentQuiz.question;
        optionsContainer.innerHTML = '';

        currentQuiz.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.innerText = option;
            button.classList.add('option-btn');
            button.onclick = () => handleAnswer(index);
            optionsContainer.appendChild(button);
        });
    } else {
        showResults();
    }
}

function handleAnswer(selectedIndex) {
    const correctIndex = quizData[currentQuestionIndex].correct;
    if (selectedIndex === correctIndex) {
        score++;
    }
    currentQuestionIndex++;
    loadQuestion();
}

function showResults() {
    questionText.style.display = 'none';
    optionsContainer.style.display = 'none';
    resultArea.classList.remove('hidden');
    scoreText.innerText = `You scored ${score} out of ${quizData.length}!`;
}

function resetQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionText.style.display = 'block';
    optionsContainer.style.display = 'flex';
    resultArea.classList.add('hidden');
    loadQuestion();
}

// Initial load
document.addEventListener('DOMContentLoaded', loadQuestion);
