
(function () {
  "use strict";

  function bindPlay(cardId, handler) {
    var card = document.getElementById(cardId);
    if (!card) return;
    var btn = card.querySelector(".game-section__button");
    if (btn) btn.addEventListener("click", handler);
  }

  // Угадай число (id="number")
  bindPlay("number", function () {
    var secret = Math.floor(Math.random() * 100) + 1;
    var attempts = 0;
    while (true) {
      var input = prompt("Угадайте число от 1 до 100");
      if (input === null) return;
      var n = parseInt(input, 10);
      if (isNaN(n)) {
        alert("Введите целое число.");
        continue;
      }
      attempts++;
      if (n === secret) {
        alert("Поздравляю! Угадано за " + attempts + " попыток.");
        return;
      }
      alert("Загаданное число " + (n < secret ? "больше" : "меньше") + ".");
    }
  });

  // Простая арифметика (id="mate")
  bindPlay("mate", function () {
    var opIndex = Math.floor(Math.random() * 4);
    var b = Math.floor(Math.random() * 12) + 1;
    var a, answer, sym;
    if (opIndex === 0) {
      sym = "+";
      a = Math.floor(Math.random() * 20) + 1;
      answer = a + b;
    } else if (opIndex === 1) {
      sym = "-";
      a = Math.floor(Math.random() * 20) + 1;
      answer = a - b;
    } else if (opIndex === 2) {
      sym = "*";
      a = Math.floor(Math.random() * 10) + 1;
      answer = a * b;
    } else {
      sym = "/";
      a = b * (Math.floor(Math.random() * 10) + 1);
      answer = a / b;
    }
    var user = prompt(a + " " + sym + " " + b + " = ?");
    if (user === null) return;
    alert(parseFloat(user) === answer ? "Верно!" : "Ошибка. Правильный ответ: " + answer);
  });

  // Переверни текст (id="words")
  bindPlay("words", function () {
    var text = prompt("Введите текст, который нужно перевернуть:");
    if (text === null) return;
    var reversed = text.split("").reverse().join("");
    alert("Перевернутый текст:\n" + reversed);
  });

  // Викторина (id="victoryne")
  bindPlay("victoryne", function () {
    const quiz = [
      {
        question: "Какой цвет небо?",
        options: ["1. Красный", "2. Синий", "3. Зеленый"],
        correctAnswer: 2
      },
      {
        question: "Сколько дней в неделе?",
        options: ["1. Шесть", "2. Семь", "3. Восемь"],
        correctAnswer: 2
      },
      {
        question: "Сколько у человека пальцев на одной руке?",
        options: ["1. Четыре", "2. Пять", "3. Шесть"],
        correctAnswer: 2
      }
    ];
    var score = 0;
    for (var i = 0; i < quiz.length; i++) {
      var q = quiz[i];
      var promptText = q.question + "\n" + q.options.join("\n") + "\n\nВведите номер ответа:";
      var input = prompt(promptText);
      if (input === null) {
        alert("Викторина прервалась. Правильных ответов: " + score);
        return;
      }
      var answer = parseInt(input.trim(), 10);
      if (answer === q.correctAnswer) score++;
    }
    alert("Викторина завершена! Правильных ответов: " + score + " из " + quiz.length);
  });
})();
