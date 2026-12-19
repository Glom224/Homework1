
const quizData = [
    {
        question: "Какого цвета небо ?",
        options: ["Красный", "Синий", "Зеленый"],
        correctAnswer: 1 
    },
    {
        question: "Сколько дней в неделе?",
        options: ["Шесть", "Семь", "Восемь"],
        correctAnswer: 1
    },
    {
        question: "Сколько у человека пальцев на одной руке?",
        options: ["Четыре", "Пять", "Шесть"],
        correctAnswer: 1
    }
];

let currentQuestion = 0;
let totalQuestions = quizData.length;
let correctAnswers = 0;

function startQuiz() {
    displayQuestion();
    document.getElementById('popup').style.display = 'block';
}

function displayQuestion() {
    const questionContainer = document.createElement('div');
    questionContainer.innerHTML = `
        <h3>${quizData[currentQuestion].question}</h3>
        <ul>
            ${quizData[currentQuestion].options.map((option, idx) => `<li>${option}</li>`).join('')}
        </ul>
    `;

    document.getElementById('popupContent').appendChild(questionContainer);

    const options = document.querySelectorAll('#popup ul li');
    options.forEach(option => {
        option.addEventListener('click', checkAnswer);
    });
}

function checkAnswer(event) {
    const userAnswer = event.target.textContent.trim();
    const correctAnswer = quizData[currentQuestion].options[quizData[currentQuestion].correctAnswer];

    if (userAnswer === correctAnswer) {
        alert('Правильно!');
        correctAnswers++;
    } else {
        alert('Неправильно! Правильный ответ: ' + correctAnswer);
    }

    document.getElementById('popupContent').innerHTML = '';
    
    currentQuestion++;

    if (currentQuestion < totalQuestions) {
        document.getElementById('popup').style.display = 'block';
        displayQuestion();
    } else {
        showResult();
        currentQuestion = 0; 
        correctAnswers = 0; 
    }
}

function showResult() {
    document.getElementById('popup').innerHTML = `
        <h2>Результат:</h2>
        <p>Вы ответили правильно на ${correctAnswers} вопросов из ${totalQuestions}</p>
    `;
    document.getElementById('popup').style.display = 'block';

    document.getElementById('popup').addEventListener('click', function(event) {
        if (event.target === this) {
            closePopup();
        }
    });
}

function closePopup() {
    document.getElementById('popup').style.display = 'none';
    currentQuestion = 0; 
    correctAnswers = 0; 
}
