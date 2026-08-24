const quizData = [
    {
        question: "What is the basic unit of matter?",
        options: ["Molecule", "Atom", "Electron", "Nucleus"],
        correct: 1
    },
    {
        question: "Which subatomic particle is positively charged?",
        options: ["Electron", "Neutron", "Proton", "Photon"],
        correct: 2
    },
    {
        question: "What defines an element?",
        options: ["Number of electrons", "Number of neutrons", "Number of protons (Atomic Number)", "Mass of atoms"],
        correct: 2
    },
    {
        question: "What is an isotope?",
        options: ["An atom with different number of protons", "An atom with different number of neutrons", "A negatively charged ion", "A positively charged molecule"],
        correct: 1
    },
    {
        question: "Which type of bond involves the sharing of electrons between atoms?",
        options: ["Ionic Bond", "Covalent Bond", "Hydrogen Bond", "Metallic Bond"],
        correct: 1
    },
    {
        question: "In a polar covalent bond, electrons are:",
        options: ["Equally shared", "Unequally shared with partial charges", "Transferred completely", "Not shared"],
        correct: 1
    },
    {
        question: "What is a hydrogen bond?",
        options: ["A bond between two hydrogen atoms", "A weak attraction between a partially positive H and a partially negative atom", "A strong covalent bond", "An ionic bond involving hydrogen"],
        correct: 1
    },
    {
        question: "What is cohesion?",
        options: ["Attraction between different substances", "Attraction between molecules of the same substance", "Repulsion between atoms", "The ability to dissolve"],
        correct: 1
    },
    {
        question: "What is adhesion?",
        options: ["Attraction between molecules of the same substance", "Attraction between molecules of different substances", "The breaking of chemical bonds", "The formation of new molecules"],
        correct: 1
    },
    {
        question: "Surface tension is caused by:",
        options: ["Heat from the sun", "Air pressure", "Cohesive forces of molecules", "Gravitational force"],
        correct: 2
    },
    {
        question: "What is specific heat?",
        options: ["The temperature at which a substance melts", "The amount of heat to raise 1 gram of substance by 1°C", "The speed of heat transfer", "The color of a hot object"],
        correct: 1
    },
    {
        question: "Heat of vaporization is the energy required to:",
        options: ["Melt a solid", "Change a liquid into a gas", "Cool a substance", "Freeze a liquid"],
        correct: 1
    },
    {
        question: "What is evaporative cooling?",
        options: ["Cooling by adding ice", "Surface becomes cooler due to evaporation of liquid", "Cooling by air conditioning", "Cooling by wind"],
        correct: 1
    },
    {
        question: "In an aqueous solution, the solvent is:",
        options: ["Salt", "Water", "Sugar", "Oil"],
        correct: 1
    },
    {
        question: "What does 'hydrophilic' mean?",
        options: ["Water-fearing", "Water-loving and dissolves in water", "Repels water", "Denser than water"],
        correct: 1
    },
    {
        question: "What does 'hydrophobic' mean?",
        options: ["Attracts water", "Does not dissolve in water", "Dissolves easily in water", "Is polar"],
        correct: 1
    },
    {
        question: "An acid has a pH:",
        options: ["Greater than 7", "Less than 7", "Equal to 7", "Greater than 14"],
        correct: 1
    },
    {
        question: "A base has a pH:",
        options: ["Less than 7", "Equal to 7", "Greater than 7", "Less than 0"],
        correct: 2
    },
    {
        question: "What is the pH range of the pH scale?",
        options: ["0-7", "0-10", "0-14", "1-14"],
        correct: 2
    },
    {
        question: "What is a buffer?",
        options: ["A substance that speeds up reactions", "A substance that minimizes changes in pH", "A type of acid", "A solvent"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let answers = new Array(quizData.length).fill(null);
let submitted = false;

function initQuiz() {
    displayQuestion();
    updateScore();
    updateProgress();
}

function displayQuestion() {
    const quizContainer = document.getElementById('quiz-container');
    const question = quizData[currentQuestion];
    
    let optionsHTML = '';
    question.options.forEach((option, index) => {
        const isSelected = answers[currentQuestion] === index;
        optionsHTML += `
            <div class="option ${isSelected ? 'selected' : ''}">
                <input type="radio" id="option${index}" name="answer" value="${index}" 
                    ${isSelected ? 'checked' : ''} 
                    onchange="selectAnswer(${index})">
                <label for="option${index}">${option}</label>
            </div>
        `;
    });

    quizContainer.innerHTML = `
        <div class="question">
            <div class="question-number">Question ${currentQuestion + 1} of ${quizData.length}</div>
            <div class="question-text">${question.question}</div>
            <div class="options">${optionsHTML}</div>
        </div>
    `;

    updateButtonStates();
}

function selectAnswer(index) {
    answers[currentQuestion] = index;
    displayQuestion();
}

function nextQuestion() {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        displayQuestion();
        updateProgress();
    } else if (!submitted) {
        submitQuiz();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
        updateProgress();
    }
}

function updateButtonStates() {
    document.getElementById('prev-btn').disabled = currentQuestion === 0;
    
    const nextBtn = document.getElementById('next-btn');
    if (currentQuestion === quizData.length - 1) {
        nextBtn.textContent = 'Submit Quiz';
    } else {
        nextBtn.textContent = 'Next';
    }
}

function updateScore() {
    score = 0;
    answers.forEach((answer, index) => {
        if (answer === quizData[index].correct) {
            score++;
        }
    });
    
    document.getElementById('score').textContent = score;
    document.getElementById('total').textContent = quizData.length;
}

function updateProgress() {
    const progress = Math.round(((currentQuestion + 1) / quizData.length) * 100);
    document.getElementById('progress').textContent = progress;
}

function submitQuiz() {
    updateScore();
    submitted = true;
    
    const quizContainer = document.getElementById('quiz-container');
    const resultsDiv = document.getElementById('results');
    const percentage = Math.round((score / quizData.length) * 100);
    
    quizContainer.style.display = 'none';
    document.querySelector('.button-container').style.display = 'none';
    
    document.getElementById('final-score').textContent = score;
    document.getElementById('final-total').textContent = quizData.length;
    document.getElementById('percentage').textContent = percentage;
    
    // Generate review
    generateReview();
    
    resultsDiv.classList.remove('hidden');
}

function generateReview() {
    const reviewContainer = document.getElementById('review-container');
    let reviewHTML = '';
    
    quizData.forEach((question, index) => {
        const userAnswer = answers[index];
        const isCorrect = userAnswer === question.correct;
        const selectedOption = userAnswer !== null ? question.options[userAnswer] : 'Not answered';
        const correctOption = question.options[question.correct];
        
        reviewHTML += `
            <div class="review-item ${isCorrect ? 'correct' : 'incorrect'}">
                <div class="review-question">Q${index + 1}: ${question.question}</div>
                <div class="review-answer ${isCorrect ? 'correct' : 'incorrect'}">
                    Your answer: ${selectedOption}
                </div>
                ${!isCorrect ? `<div class="review-answer correct">Correct answer: ${correctOption}</div>` : ''}
                <div style="color: #999; font-size: 12px; margin-top: 5px;">
                    ${isCorrect ? '✓ Correct' : '✗ Incorrect'}
                </div>
            </div>
        `;
    });
    
    reviewContainer.innerHTML = reviewHTML;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    answers = new Array(quizData.length).fill(null);
    submitted = false;
    
    document.getElementById('quiz-container').style.display = 'block';
    document.querySelector('.button-container').style.display = 'flex';
    document.getElementById('results').classList.add('hidden');
    
    initQuiz();
}

// Initialize the quiz when the page loads
window.addEventListener('DOMContentLoaded', initQuiz);