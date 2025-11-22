// State management
let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);
let quizStarted = false;
let shuffledQuestions = [];

// DOM elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const endExamBtn = document.getElementById('end-exam-btn');
const restartBtn = document.getElementById('restart-btn');
const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const topicLabel = document.getElementById('topic-label');
const progress = document.getElementById('progress');

// Event listeners
startBtn.addEventListener('click', startQuiz);
prevBtn.addEventListener('click', previousQuestion);
nextBtn.addEventListener('click', nextQuestion);
endExamBtn.addEventListener('click', endExam);
restartBtn.addEventListener('click', restartQuiz);

// Shuffle function (Fisher-Yates algorithm)
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function startQuiz() {
    quizStarted = true;
    // Shuffle questions
    shuffledQuestions = shuffleArray(questions);
    userAnswers = new Array(shuffledQuestions.length).fill(null);
    currentQuestion = 0;
    showScreen('quiz');
    loadQuestion();
}

function endExam() {
    const answeredCount = userAnswers.filter(answer => answer !== null).length;
    const unansweredCount = userAnswers.length - answeredCount;

    let message = 'Are you sure you want to end the exam?\n\n';
    message += `Answered: ${answeredCount}/${userAnswers.length}\n`;
    if (unansweredCount > 0) {
        message += `Unanswered: ${unansweredCount}`;
    }

    if (confirm(message)) {
        showResults();
    }
}

function showScreen(screen) {
    startScreen.classList.remove('active');
    quizScreen.classList.remove('active');
    resultsScreen.classList.remove('active');

    if (screen === 'start') {
        startScreen.classList.add('active');
    } else if (screen === 'quiz') {
        quizScreen.classList.add('active');
    } else if (screen === 'results') {
        resultsScreen.classList.add('active');
    }
}

function loadQuestion() {
    const question = shuffledQuestions[currentQuestion];

    // Update question number and topic
    questionNumber.textContent = `Question ${currentQuestion + 1} of ${shuffledQuestions.length}`;
    topicLabel.textContent = question.topic;
    questionText.textContent = question.question;

    // Update progress bar
    const progressPercent = ((currentQuestion + 1) / shuffledQuestions.length) * 100;
    progress.style.width = progressPercent + '%';

    // Clear previous answers
    answersContainer.innerHTML = '';

    // Create answer options
    question.answers.forEach((answer, index) => {
        const answerDiv = document.createElement('div');
        answerDiv.className = 'answer-option';

        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'answer';
        radio.value = index;
        radio.id = `answer-${index}`;

        // Check if this answer was previously selected
        if (userAnswers[currentQuestion] === index) {
            radio.checked = true;
            answerDiv.classList.add('selected');
        }

        const label = document.createElement('label');
        label.htmlFor = `answer-${index}`;
        label.textContent = answer;
        label.style.cursor = 'pointer';
        label.style.flex = '1';

        answerDiv.appendChild(radio);
        answerDiv.appendChild(label);

        // Add click handler
        answerDiv.addEventListener('click', function(e) {
            if (e.target.tagName !== 'INPUT') {
                radio.checked = true;
            }
            selectAnswer(index);
        });

        answersContainer.appendChild(answerDiv);
    });

    updateNavigationButtons();
}

function selectAnswer(answerIndex) {
    userAnswers[currentQuestion] = answerIndex;

    // Update UI
    const allOptions = document.querySelectorAll('.answer-option');
    allOptions.forEach((option, index) => {
        if (index === answerIndex) {
            option.classList.add('selected');
        } else {
            option.classList.remove('selected');
        }
    });
}

function updateNavigationButtons() {
    // Previous button
    prevBtn.disabled = currentQuestion === 0;

    // Next button - disable on last question
    nextBtn.disabled = currentQuestion === shuffledQuestions.length - 1;
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

function nextQuestion() {
    if (currentQuestion < shuffledQuestions.length - 1) {
        currentQuestion++;
        loadQuestion();
    }
}

function showResults() {
    // Calculate score
    let correctAnswers = 0;
    const mistakes = [];
    const topicScores = {};

    shuffledQuestions.forEach((question, index) => {
        const topic = question.topic;

        // Initialize topic tracking
        if (!topicScores[topic]) {
            topicScores[topic] = {
                correct: 0,
                total: 0,
                mistakes: []
            };
        }

        topicScores[topic].total++;

        // Check if answer is correct
        if (userAnswers[index] === question.correct) {
            correctAnswers++;
            topicScores[topic].correct++;
        } else {
            // Only record as a mistake if the user actually answered (not unanswered)
            if (userAnswers[index] !== null) {
                const mistake = {
                    questionNumber: index + 1,
                    question: question.question,
                    userAnswer: question.answers[userAnswers[index]],
                    correctAnswer: question.answers[question.correct],
                    topic: question.topic
                };
                mistakes.push(mistake);
                topicScores[topic].mistakes.push(mistake);
            }
        }
    });

    const scorePercentage = Math.round((correctAnswers / shuffledQuestions.length) * 100);

    // Display overall score
    document.getElementById('score-percentage').textContent = scorePercentage + '%';
    document.getElementById('score-text').textContent =
        `You answered ${correctAnswers} out of ${shuffledQuestions.length} questions correctly.`;

    // Display topic breakdown
    displayTopicBreakdown(topicScores);

    // Display mistakes
    displayMistakes(mistakes);

    showScreen('results');
}

function displayTopicBreakdown(topicScores) {
    const topicStatsContainer = document.getElementById('topic-stats');
    topicStatsContainer.innerHTML = '';

    Object.keys(topicScores).forEach(topic => {
        const stats = topicScores[topic];
        const percentage = Math.round((stats.correct / stats.total) * 100);

        const topicDiv = document.createElement('div');
        topicDiv.className = 'topic-stat';

        topicDiv.innerHTML = `
            <div class="topic-stat-header">
                <span class="topic-name">${topic}</span>
                <span class="topic-score">${stats.correct}/${stats.total} (${percentage}%)</span>
            </div>
            <div class="topic-bar">
                <div class="topic-bar-fill" style="width: ${percentage}%"></div>
            </div>
        `;

        topicStatsContainer.appendChild(topicDiv);
    });
}

function displayMistakes(mistakes) {
    const mistakesListContainer = document.getElementById('mistakes-list');
    mistakesListContainer.innerHTML = '';

    if (mistakes.length === 0) {
        mistakesListContainer.innerHTML = '<div class="no-mistakes">Perfect! You didn\'t make any mistakes!</div>';
        return;
    }

    mistakes.forEach(mistake => {
        const mistakeDiv = document.createElement('div');
        mistakeDiv.className = 'mistake-item';

        mistakeDiv.innerHTML = `
            <div class="mistake-question">
                <strong>Question ${mistake.questionNumber}:</strong> ${mistake.question}
            </div>
            <div class="mistake-details">
                <div class="your-answer">
                    <strong>Your Answer:</strong> ${mistake.userAnswer}
                </div>
                <div class="correct-answer">
                    <strong>Correct Answer:</strong> ${mistake.correctAnswer}
                </div>
            </div>
            <div class="mistake-topic">Topic: ${mistake.topic}</div>
        `;

        mistakesListContainer.appendChild(mistakeDiv);
    });
}

function restartQuiz() {
    currentQuestion = 0;
    userAnswers = new Array(questions.length).fill(null);
    shuffledQuestions = [];
    quizStarted = false;
    showScreen('start');
}

// Initialize
showScreen('start');
