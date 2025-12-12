// =====================================================
// QUIZ DATA
// =====================================================

const quizData = {
    alphabets: [
        {
            question: 'Which hand position represents the letter "A"?',
            options: ['Fist with thumb out', 'Open hand with fingers spread', 'Thumb and index pointing'],
            correct: 0,
            image: '✋'
        },
        {
            question: 'How do you sign the letter "V"?',
            options: ['Index and middle finger spread', 'All fingers extended', 'Pinky extended only'],
            correct: 0,
            image: '✌️'
        },
        {
            question: 'What is the correct position for the letter "L"?',
            options: ['Thumb and index at right angle', 'Fist shape', 'All fingers down'],
            correct: 0,
            image: '🤟'
        },
        {
            question: 'How do you make the letter "S"?',
            options: ['Open hand', 'Closed fist', 'Index finger only'],
            correct: 1,
            image: '✊'
        },
        {
            question: 'Which sign represents the letter "G"?',
            options: ['Thumb and index pointing', 'V-hand shape', 'Open palm'],
            correct: 0,
            image: '🤏'
        },
        {
            question: 'How is the letter "Y" signed?',
            options: ['All fingers extended', 'Thumb and pinky extended', 'Index and middle only'],
            correct: 1,
            image: '🤟'
        },
        {
            question: 'What hand shape represents the letter "C"?',
            options: ['Curved C-shape', 'Straight fingers', 'Closed fist'],
            correct: 0,
            image: '🤚'
        },
        {
            question: 'How do you sign the letter "D"?',
            options: ['Fist with thumb out', 'Index finger up', 'All fingers spread'],
            correct: 1,
            image: '☝️'
        },
        {
            question: 'Which letter uses the "W" hand shape?',
            options: ['W', 'M', 'N'],
            correct: 0,
            image: '🖐️'
        },
        {
            question: 'How is the letter "B" signed?',
            options: ['Open hand with thumb to side', 'Closed fist', 'Pointing finger'],
            correct: 0,
            image: '🖐️'
        }
    ],
    numbers: [
        {
            question: 'How do you sign the number "1"?',
            options: ['Index finger extended', 'Open hand', 'Closed fist'],
            correct: 0,
            image: '☝️'
        },
        {
            question: 'What hand position represents "5"?',
            options: ['All fingers and thumb extended', 'Fist', 'Three fingers only'],
            correct: 0,
            image: '✋'
        },
        {
            question: 'How is the number "0" signed?',
            options: ['Closed fist', 'Circle with thumb and index', 'Open hand'],
            correct: 1,
            image: '👌'
        },
        {
            question: 'Which sign represents the number "2"?',
            options: ['Index and middle fingers', 'All fingers', 'Thumb only'],
            correct: 0,
            image: '✌️'
        },
        {
            question: 'How do you sign "8"?',
            options: ['Thumb, index, middle, ring extended', 'All five fingers', 'Two fingers only'],
            correct: 0,
            image: '✋'
        },
        {
            question: 'What position is used for the number "3"?',
            options: ['Index, middle, ring fingers extended', 'Fist', 'Index only'],
            correct: 0,
            image: '🖐️'
        },
        {
            question: 'How is "7" signed?',
            options: ['Thumb, index, middle extended', 'Open hand', 'Fist'],
            correct: 0,
            image: '✋'
        },
        {
            question: 'Which finger configuration shows "4"?',
            options: ['All four fingers extended', 'Three fingers', 'Two fingers'],
            correct: 0,
            image: '🖐️'
        },
        {
            question: 'How do you sign the number "9"?',
            options: ['All fingers and thumb extended', 'Fist with thumb', 'Pinky extended'],
            correct: 0,
            image: '✋'
        },
        {
            question: 'What represents the number "6"?',
            options: ['Thumb and specific fingers extended', 'All fingers only', 'Fist only'],
            correct: 0,
            image: '✋'
        }
    ],
    words: [
        {
            question: 'How do you sign "Hello"?',
            options: ['Wave hand side to side', 'Point to yourself', 'Tap forehead'],
            correct: 0
        },
        {
            question: 'What gesture represents "Thank you"?',
            options: ['Hand near mouth moving down', 'Clapping hands', 'Pointing forward'],
            correct: 0
        },
        {
            question: 'How is "Mother" signed?',
            options: ['Tap chin twice with thumb', 'Tap forehead', 'Wave hand'],
            correct: 0
        },
        {
            question: 'What sign means "Father"?',
            options: ['Tap forehead twice with thumb', 'Tap chin', 'Open hand'],
            correct: 0
        },
        {
            question: 'How do you sign "Happy"?',
            options: ['Circle hands on chest with smile', 'Point to eyes', 'Tap forehead'],
            correct: 0
        },
        {
            question: 'What gesture represents "Sad"?',
            options: ['Trace fingers from eyes down', 'Clap hands', 'Point to mouth'],
            correct: 0
        },
        {
            question: 'How is "Please" signed?',
            options: ['Hand on chest circular motion', 'Wave hand', 'Tap shoulder'],
            correct: 0
        },
        {
            question: 'What sign means "Eat"?',
            options: ['Fingers to mouth', 'Point to belly', 'Wave hand'],
            correct: 0
        },
        {
            question: 'How do you sign "Sleep"?',
            options: ['Hands together on side of face', 'Point to eyes', 'Wave hand'],
            correct: 0
        },
        {
            question: 'What gesture represents "Play"?',
            options: ['Wiggle fingers at sides', 'Point forward', 'Tap chest'],
            correct: 0
        }
    ]
};

const flashcardData = {
    alphabets: [
        { front: 'A', back: 'Fist with thumb sticking out' },
        { front: 'B', back: 'Open hand with thumb to side' },
        { front: 'C', back: 'C-shaped hand' },
        { front: 'D', back: 'Index finger and thumb up' },
        { front: 'E', back: 'Fingers bent, thumb tucked in fist' },
        { front: 'F', back: 'Index and middle up, thumb and two fingers together' },
        { front: 'G', back: 'Index and thumb pointing out' },
        { front: 'H', back: 'Index and middle extended and apart' },
        { front: 'I', back: 'Pinky finger extended' },
        { front: 'J', back: 'Pinky extended, curving down' }
    ],
    numbers: [
        { front: '0', back: 'Circle with thumb and index finger' },
        { front: '1', back: 'Index finger extended' },
        { front: '2', back: 'Index and middle fingers' },
        { front: '3', back: 'Index, middle, ring fingers' },
        { front: '4', back: 'All four fingers extended' },
        { front: '5', back: 'All fingers and thumb extended' },
        { front: '6', back: 'Specific finger configuration' },
        { front: '7', back: 'Thumb, index, middle extended' },
        { front: '8', back: 'Thumb, index, middle, ring extended' },
        { front: '9', back: 'All fingers and thumb extended' }
    ],
    words: [
        { front: 'Hello', back: 'Wave hand side to side' },
        { front: 'Thank You', back: 'Hand at mouth moving down' },
        { front: 'Mother', back: 'Tap chin twice with thumb' },
        { front: 'Father', back: 'Tap forehead twice with thumb' },
        { front: 'Happy', back: 'Circle hands on chest' },
        { front: 'Sad', back: 'Trace fingers from eyes down' },
        { front: 'Please', back: 'Hand on chest in circular motion' },
        { front: 'Eat', back: 'Fingers to mouth' },
        { front: 'Sleep', back: 'Hands on side of face' },
        { front: 'Play', back: 'Wiggle fingers at sides' }
    ]
};

// =====================================================
// QUIZ STATE MANAGEMENT
// =====================================================

let quizState = {
    currentQuiz: null,
    questions: [],
    currentQuestion: 0,
    score: 0,
    answers: [],
    answered: false
};

let flashcardState = {
    currentIndex: 0,
    cards: [],
    isFlipped: false
};

// =====================================================
// START QUIZ
// =====================================================

function startQuiz(type) {
    // Hide selector and show quiz
    document.querySelector('.quiz-selector').style.display = 'none';
    document.getElementById('quiz-container').style.display = 'block';

    if (type === 'flashcard') {
        startFlashcard();
    } else {
        // Initialize quiz
        quizState.currentQuiz = type;
        quizState.questions = quizData[type];
        quizState.currentQuestion = 0;
        quizState.score = 0;
        quizState.answers = [];
        quizState.answered = false;

        document.getElementById('quiz-container').style.display = 'block';
        document.getElementById('flashcard-container').style.display = 'none';
        document.getElementById('results-container').style.display = 'none';

        document.getElementById('total-questions').textContent = quizState.questions.length;
        document.getElementById('max-score').textContent = quizState.questions.length;

        loadQuestion();
    }
}

// =====================================================
// LOAD AND DISPLAY QUESTION
// =====================================================

function loadQuestion() {
    const question = quizState.questions[quizState.currentQuestion];
    document.getElementById('question-number').textContent = quizState.currentQuestion + 1;
    document.getElementById('question-text').textContent = question.question;

    // Update progress bar
    const progress = ((quizState.currentQuestion) / quizState.questions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';

    // Display image if available
    if (question.image) {
        const imageContainer = document.getElementById('image-container');
        imageContainer.style.display = 'block';
        document.getElementById('question-image').textContent = question.image;
    }

    // Display answers
    const answerContainer = document.getElementById('answer-options');
    answerContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = option;
        button.onclick = () => selectAnswer(index);
        button.disabled = quizState.answered;
        answerContainer.appendChild(button);
    });

    // Hide feedback initially
    document.getElementById('feedback').style.display = 'none';
    quizState.answered = false;
}

// =====================================================
// SELECT ANSWER
// =====================================================

function selectAnswer(selectedIndex) {
    if (quizState.answered) return;

    quizState.answered = true;
    const question = quizState.questions[quizState.currentQuestion];
    const buttons = document.querySelectorAll('.answer-btn');
    const isCorrect = selectedIndex === question.correct;

    // Store answer
    quizState.answers.push({
        questionIndex: quizState.currentQuestion,
        selected: selectedIndex,
        correct: question.correct,
        isCorrect: isCorrect
    });

    if (isCorrect) {
        quizState.score++;
    }

    // Highlight answers
    buttons.forEach((btn, index) => {
        btn.disabled = true;
        if (index === question.correct) {
            btn.classList.add('correct');
        } else if (index === selectedIndex && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });

    // Show feedback
    showFeedback(isCorrect);
    document.getElementById('current-score').textContent = quizState.score;
}

// =====================================================
// SHOW FEEDBACK
// =====================================================

function showFeedback(isCorrect) {
    const feedbackDiv = document.getElementById('feedback');
    const feedbackContent = document.getElementById('feedback-content');

    feedbackDiv.className = 'feedback ' + (isCorrect ? 'correct' : 'incorrect');

    if (isCorrect) {
        feedbackContent.innerHTML = '<i class="fas fa-check-circle"></i> Correct! Well done!';
    } else {
        feedbackContent.innerHTML = '<i class="fas fa-times-circle"></i> Incorrect. Try again next time!';
    }

    feedbackDiv.style.display = 'block';

    // Show next button if last question
    const nextBtn = document.getElementById('next-btn');
    if (quizState.currentQuestion === quizState.questions.length - 1) {
        nextBtn.textContent = 'Finish Quiz';
    } else {
        nextBtn.textContent = 'Next Question';
    }
}

// =====================================================
// NEXT QUESTION
// =====================================================

function nextQuestion() {
    quizState.currentQuestion++;

    if (quizState.currentQuestion < quizState.questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// =====================================================
// SHOW RESULTS
// =====================================================

function showResults() {
    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('results-container').style.display = 'flex';

    const totalQuestions = quizState.questions.length;
    const percentage = Math.round((quizState.score / totalQuestions) * 100);

    document.getElementById('final-score').textContent = quizState.score;
    document.getElementById('max-score').textContent = totalQuestions;
    document.getElementById('percentage').textContent = percentage + '%';
    document.getElementById('correct-answers').textContent = `Correct Answers: ${quizState.score}`;
    document.getElementById('incorrect-answers').textContent = `Incorrect Answers: ${totalQuestions - quizState.score}`;

    // Show feedback message
    const feedbackMessage = document.getElementById('feedback-message');
    feedbackMessage.classList.remove('excellent', 'good', 'fair', 'poor');

    if (percentage >= 90) {
        feedbackMessage.classList.add('excellent');
        feedbackMessage.textContent = '🌟 Excellent! You are a Sign Language Master!';
    } else if (percentage >= 75) {
        feedbackMessage.classList.add('good');
        feedbackMessage.textContent = '👏 Great job! You have a solid understanding!';
    } else if (percentage >= 60) {
        feedbackMessage.classList.add('fair');
        feedbackMessage.textContent = '📚 Good effort! Keep practicing to improve!';
    } else {
        feedbackMessage.classList.add('poor');
        feedbackMessage.textContent = '💪 Keep learning! Review the lessons and try again!';
    }

    // Save progress
    const progress = {
        quiz: quizState.currentQuiz,
        score: quizState.score,
        total: totalQuestions,
        percentage: percentage,
        date: new Date().toLocaleString()
    };
    
    let allProgress = JSON.parse(localStorage.getItem('quiz-progress') || '[]');
    allProgress.push(progress);
    localStorage.setItem('quiz-progress', JSON.stringify(allProgress));
}

// =====================================================
// EXIT QUIZ
// =====================================================

function exitQuiz() {
    if (confirm('Are you sure you want to exit the quiz? Your progress will not be saved.')) {
        backToHome();
    }
}

// =====================================================
// RESTART QUIZ
// =====================================================

function restartQuiz() {
    const quizType = quizState.currentQuiz;
    startQuiz(quizType);
}

// =====================================================
// BACK TO HOME
// =====================================================

function backToHome() {
    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('flashcard-container').style.display = 'none';
    document.getElementById('results-container').style.display = 'none';
    document.querySelector('.quiz-selector').style.display = 'block';

    // Reset quiz state
    quizState = {
        currentQuiz: null,
        questions: [],
        currentQuestion: 0,
        score: 0,
        answers: [],
        answered: false
    };
}

// =====================================================
// FLASHCARD FUNCTIONALITY
// =====================================================

function startFlashcard() {
    // You can choose which type to start with
    const flashcardType = 'alphabets';
    
    flashcardState.cards = flashcardData[flashcardType];
    flashcardState.currentIndex = 0;
    flashcardState.isFlipped = false;

    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('flashcard-container').style.display = 'block';
    document.getElementById('results-container').style.display = 'none';

    document.getElementById('flashcard-total').textContent = flashcardState.cards.length;

    loadFlashcard();
}

// =====================================================
// LOAD FLASHCARD
// =====================================================

function loadFlashcard() {
    const card = flashcardState.cards[flashcardState.currentIndex];
    document.getElementById('flashcard-number').textContent = flashcardState.currentIndex + 1;
    document.getElementById('flashcard-content').textContent = card.front;
    document.getElementById('flashcard-back-content').textContent = card.back;

    // Reset flip
    flashcardState.isFlipped = false;
    const flashcard = document.getElementById('flashcard');
    flashcard.classList.remove('flipped');
    document.getElementById('flashcard-front').style.display = 'flex';
    document.getElementById('flashcard-back').style.display = 'none';
}

// =====================================================
// TOGGLE FLASHCARD
// =====================================================

function toggleFlashcard() {
    const flashcard = document.getElementById('flashcard');
    flashcard.classList.toggle('flipped');
    
    if (flashcardState.isFlipped) {
        document.getElementById('flashcard-front').style.display = 'flex';
        document.getElementById('flashcard-back').style.display = 'none';
    } else {
        document.getElementById('flashcard-front').style.display = 'none';
        document.getElementById('flashcard-back').style.display = 'flex';
    }
    
    flashcardState.isFlipped = !flashcardState.isFlipped;
}

// =====================================================
// NEXT FLASHCARD
// =====================================================

function nextFlashcard() {
    if (flashcardState.currentIndex < flashcardState.cards.length - 1) {
        flashcardState.currentIndex++;
        loadFlashcard();
    } else {
        alert('You have reached the end of the flashcards!');
    }
}

// =====================================================
// PREVIOUS FLASHCARD
// =====================================================

function previousFlashcard() {
    if (flashcardState.currentIndex > 0) {
        flashcardState.currentIndex--;
        loadFlashcard();
    } else {
        alert('You are at the beginning of the flashcards!');
    }
}

// =====================================================
// EXIT FLASHCARD
// =====================================================

function exitFlashcard() {
    backToHome();
}

// =====================================================
// KEYBOARD SUPPORT FOR QUIZ
// =====================================================

document.addEventListener('keydown', (e) => {
    // Number keys to select answers (1-4)
    if (document.getElementById('quiz-container').style.display !== 'none') {
        const num = parseInt(e.key);
        if (num >= 1 && num <= 4) {
            const buttons = document.querySelectorAll('.answer-btn');
            if (buttons[num - 1]) {
                buttons[num - 1].click();
            }
        }

        // Arrow keys for next/previous
        if (e.key === 'ArrowRight' && quizState.answered) {
            nextQuestion();
        }
    }

    // Flashcard controls
    if (document.getElementById('flashcard-container').style.display !== 'none') {
        if (e.key === ' ') {
            e.preventDefault();
            toggleFlashcard();
        }
        if (e.key === 'ArrowRight') {
            nextFlashcard();
        }
        if (e.key === 'ArrowLeft') {
            previousFlashcard();
        }
    }
});

console.log('Quiz functionality loaded successfully');
