/* =========================================================
   ВОПРОСЫ
========================================================= */

const questions = [

    /* =====================================================
       ВОПРОС 1
    ===================================================== */

    {
        question:
            "Помоги Ларго и напомни ему следующую строчку песни: «Фурион Фурион, он по фарму чемпион…»",

        image: null,

        answers: [
            {
                text: "Лучший фармила в Доте — это Nature's Prophet",
                image: null,
                correct: true
            },

            {
                text: "Больше всех голды зарабатывает он",
                image: null,
                correct: true
            },

            {
                text: "Нам базу уже сносят, а он фармит — ему похуй",
                image: null,
                correct: true
            },

            {
                text: "Какого хуя, сука, я снова проиграл",
                image: null,
                correct: true
            }
        ]
    },


    /* =====================================================
       ВОПРОС 2
    ===================================================== */

    {
        question:
            "Представьте, что вы играете за Джагернаута. У вас половина ХП и по вам попадает ультом Лина. Какие будут ваши действия?",

        image: null,

        answers: [
            {
                text: "Ответный ульт в Лину",
                image: null,
                correct: true
            },

            {
                text: "БКБ + ТП + тип Лину",
                image: null,
                correct: true
            },

            {
                text: "Сразу отлететь в таверну",
                image: null,
                correct: true
            },

            {
                text:
                    "Сразу отлететь в таверну и ближайшую минуту рассказывать, как водил мамку Лины в кино",
                image: null,
                correct: false
            }
        ]
    },


    /* =====================================================
       ВОПРОС 3 — ДРАФТЫ
    ===================================================== */

    {
        question:
            "Какой драфт победит?",

        image: null,

        layout: "drafts",

        answers: [
            {
                text: "",
                image: "images/draft-a.jpg",
                correct: false
            },

            {
                text: "",
                image: "images/draft-b.jpg",
                correct: true
            },

            {
                text: "",
                image: "images/draft-c.jpg",
                correct: false
            },

            {
                text: "",
                image: "images/draft-d.jpg",
                correct: false
            }
        ]
    },


    /* =====================================================
       ВОПРОС 4
    ===================================================== */

    {
        question:
            "Кто сильнее?",

        image: null,

        answers: [
            {
                text: "Головач",
                image: null,
                correct: false
            },

            {
                text: "Лизок ССК",
                image: null,
                correct: false
            },

            {
                text: "Яторо",
                image: null,
                correct: false
            },

            {
                text: "Дизраптор Арсений",
                image: null,
                correct: true
            }
        ]
    },


    /* =====================================================
       ВОПРОС 5
    ===================================================== */

    {
        question:
            "Кто виноват в одном из самых страшных бедствий нашего времени?",

        image: null,

        answers: [
            {
                text: "Чубайс",
                image: null,
                correct: false
            },

            {
                text: "Евреи",
                image: null,
                correct: false
            },

            {
                text: "Ларл",
                image: null,
                correct: true
            },

            {
                text: "Компьютерные игры",
                image: null,
                correct: false
            }
        ]
    },


    /* =====================================================
       ВОПРОС 6 — КАРТИНКИ 2×2
    ===================================================== */

    {
        question:
            "Чья жопа лучшая?",

        image: null,

        layout: "characters",

        answers: [
            {
                text: "Лина",
                image: "images/lina.jpg",
                correct: false
            },

            {
                text: "Муэрта",
                image: "images/muerta.jpg",
                correct: false
            },

            {
                text: "Дроу",
                image: "images/luna.jpg",
                correct: false
            },

            {
                text: "Акаша",
                image: "images/akasha.jpg",
                correct: true
            }
        ]
    },


    /* =====================================================
       ВОПРОС 7
    ===================================================== */

    {
        question:
            "Играя в компьютерную игру Дока 2, на какую роль не следует пикать персонажа Джагернаут?",

        image: null,

        answers: [
            {
                text: "2",
                image: null,
                correct: true
            },

            {
                text: "3",
                image: null,
                correct: true
            },

            {
                text: "4",
                image: null,
                correct: true
            },

            {
                text: "5",
                image: null,
                correct: true
            }
        ]
    },


    /* =====================================================
       ВОПРОС 8
    ===================================================== */

    {
        question:
            "Как называется одержимость ежами?",

        image: "images/q8.png",

        answers: [
            {
                text: "Ежевичная зависимость",
                image: null,
                correct: true
            },

            {
                text: "Эхинофилия",
                image: null,
                correct: true
            },

            {
                text: "Соникофрения",
                image: null,
                correct: true
            },

            {
                text: "Синдром ёжиной головы",
                image: null,
                correct: true
            }
        ]
    }

];


/* =========================================================
   СОСТОЯНИЕ КВИЗА
========================================================= */

/*
    questionsToAnswer содержит индексы вопросов,
    которые ещё нужно решить.

    В начале:
        [0, 1, 2, 3, 4, 5, 6, 7]

    Если ошибся в вопросах 2 и 6:
        [1, 5]

    После правильного ответа на 6:
        [1]

    После правильного ответа на 2:
        []
*/

let questionsToAnswer = [];

let currentRound = [];

let currentRoundPosition = 0;

let currentQuestionIndex = 0;

let score = 0;

let totalCorrectAnswers = 0;

let answered = false;


/* =========================================================
   HTML ELEMENTS
========================================================= */

const startScreen =
    document.getElementById("start-screen");

const quizScreen =
    document.getElementById("quiz-screen");

const resultScreen =
    document.getElementById("result-screen");


const startButton =
    document.getElementById("start-btn");

const nextButton =
    document.getElementById("next-btn");

const restartButton =
    document.getElementById("restart-btn");


const currentQuestionElement =
    document.getElementById("current-question");

const totalQuestionsElement =
    document.getElementById("total-questions");

const scoreElement =
    document.getElementById("score");

const progressBar =
    document.getElementById("progress-bar");


const questionText =
    document.getElementById("question-text");

const questionImageContainer =
    document.getElementById("question-image-container");

const questionImage =
    document.getElementById("question-image");


const answersContainer =
    document.getElementById("answers");

const answerMessage =
    document.getElementById("answer-message");


const resultCard =
    document.getElementById("result-card");

const resultIcon =
    document.getElementById("result-icon");

const resultLabel =
    document.getElementById("result-label");

const resultTitle =
    document.getElementById("result-title");

const resultScore =
    document.getElementById("result-score");

const resultText =
    document.getElementById("result-text");


const resultGifContainer =
    document.getElementById("result-gif-container");

const resultGif =
    document.getElementById("result-gif");


const victoryMusic =
    document.getElementById("victory-music");

const shameMusic =
    document.getElementById("shame-music");


/* =========================================================
   НАЧАЛЬНАЯ НАСТРОЙКА
========================================================= */

totalQuestionsElement.textContent =
    questions.length;


/* =========================================================
   ПОКАЗ ЭКРАНА
========================================================= */

function showScreen(screen) {

    document
        .querySelectorAll(".screen")
        .forEach(item => {
            item.classList.remove("active");
        });

    screen.classList.add("active");
}


/* =========================================================
   НАЧАТЬ КВИЗ
========================================================= */

startButton.addEventListener("click", startQuiz);


function startQuiz() {

    /*
        Создаём полный список вопросов.

        slice() нужен, чтобы не изменять
        исходный массив questions.
    */

    questionsToAnswer =
        questions.map(
            (_, index) => index
        );


    /*
        Общий счётчик правильных ответов.
    */

    totalCorrectAnswers = 0;

    score = 0;

    scoreElement.textContent = "0";


    stopMusic();


    /*
        Начинаем первый раунд.
    */

    startNewRound();


    showScreen(quizScreen);
}


/* =========================================================
   НОВЫЙ РАУНД
========================================================= */

function startNewRound() {

    /*
        Текущий раунд состоит только из вопросов,
        которые пока не были решены.
    */

    currentRound =
        [...questionsToAnswer];


    currentRoundPosition = 0;


    /*
        Берём первый вопрос раунда.
    */

    currentQuestionIndex =
        currentRound[
            currentRoundPosition
        ];


    loadQuestion();
}


/* =========================================================
   ЗАГРУЗКА ВОПРОСА
========================================================= */

function loadQuestion() {

    answered = false;


    nextButton.classList.add(
        "hidden"
    );


    answerMessage.textContent = "";

    answerMessage.className =
        "answer-message";


    const question =
        questions[currentQuestionIndex];


    /* =====================================================
       НОМЕР ВОПРОСА
    ===================================================== */

    /*
        Показываем оригинальный номер вопроса,
        а не номер внутри текущего раунда.

        Поэтому при перепрохождении будет:

        Вопрос 2
        Вопрос 6

        а не:

        Вопрос 1
        Вопрос 2
    */

    currentQuestionElement.textContent =
        currentQuestionIndex + 1;


    /*
        Общее количество вопросов
        остаётся постоянным.
    */

    totalQuestionsElement.textContent =
        questions.length;


    /* =====================================================
       ПРОГРЕСС
    ===================================================== */

    /*
        Прогресс показывает, сколько вопросов
        уже окончательно решено.

        Например:

        8 вопросов всего
        2 решены правильно

        => 25%
    */

    const progress =
        (
            totalCorrectAnswers /
            questions.length
        ) * 100;


    progressBar.style.width =
        `${progress}%`;


    /* =====================================================
       ВОПРОС
    ===================================================== */

    questionText.textContent =
        question.question;


    /* =====================================================
       КАРТИНКА ВОПРОСА
    ===================================================== */

    if (question.image) {

        questionImage.src =
            question.image;

        questionImageContainer
            .classList
            .remove("hidden");

    } else {

        questionImageContainer
            .classList
            .add("hidden");

        questionImage.src = "";
    }


    /* =====================================================
       ОТВЕТЫ
    ===================================================== */

    answersContainer.innerHTML = "";

    answersContainer.className =
        "answers";


    /*
        Драфты
    */

    if (
        question.layout === "drafts"
    ) {

        answersContainer.classList.add(
            "draft-answers"
        );
    }


    /*
        Картинки персонажей 2×2
    */

    if (
        question.layout === "characters"
    ) {

        answersContainer.classList.add(
            "character-answers"
        );
    }


    /*
        Создаём кнопки ответов.
    */

    question.answers.forEach(
        (answer, index) => {

            const button =
                document.createElement("button");

            button.className =
                "answer";


            if (answer.image) {

                button.classList.add(
                    "has-image"
                );
            }


            /* =================================================
               БУКВА ОТВЕТА
            ================================================= */

            const letter =
                document.createElement("span");

            letter.className =
                "answer-letter";

            letter.textContent =
                String.fromCharCode(
                    65 + index
                );


            /* =================================================
               КАРТИНКА
            ================================================= */

            if (answer.image) {

                const image =
                    document.createElement("img");

                image.className =
                    "answer-image";


                if (
                    question.layout ===
                    "drafts"
                ) {

                    image.classList.add(
                        "large"
                    );
                }


                image.src =
                    answer.image;

                image.alt =
                    answer.text ||
                    `Вариант ${index + 1}`;


                button.appendChild(
                    image
                );
            }


            /* =================================================
               ТЕКСТ
            ================================================= */

            if (answer.text) {

                const text =
                    document.createElement("span");

                text.className =
                    "answer-text";

                text.textContent =
                    answer.text;

                button.appendChild(
                    text
                );
            }


            /*
                Буква должна быть первой.
            */

            button.prepend(
                letter
            );


            /* =================================================
               КЛИК
            ================================================= */

            button.addEventListener(
                "click",
                () => {

                    selectAnswer(
                        index,
                        button
                    );

                }
            );


            answersContainer.appendChild(
                button
            );
        }
    );
}


/* =========================================================
   ПОЛУЧИТЬ ПРАВИЛЬНЫЕ ОТВЕТЫ
========================================================= */

function getCorrectAnswers(question) {

    return question.answers
        .map(
            (answer, index) => {

                return answer.correct
                    ? index
                    : null;

            }
        )
        .filter(
            index => index !== null
        );
}


/* =========================================================
   ОТВЕТ
========================================================= */


function selectAnswer(
    selectedIndex,
    selectedButton
) {

    /*
        Нельзя ответить дважды
        на один вопрос.
    */

    if (answered) {
        return;
    }

    answered = true;

    const question =
        questions[currentQuestionIndex];

    const selectedAnswer =
        question.answers[selectedIndex];


    /* =====================================================
       БЛОКИРУЕМ ОСТАЛЬНЫЕ ОТВЕТЫ
    ===================================================== */

    const allButtons =
        document.querySelectorAll(".answer");

    allButtons.forEach(button => {
        button.classList.add("disabled");
    });


    /* =====================================================
       ПОДСВЕЧИВАЕМ ТОЛЬКО ВЫБРАННЫЙ ОТВЕТ
    ===================================================== */

    if (selectedAnswer.correct) {

        /*
            Правильный выбранный ответ — зелёный.
        */

        selectedButton.classList.add("correct");


        /*
            Увеличиваем общий счёт.
        */

        totalCorrectAnswers++;

        score =
            totalCorrectAnswers;

        scoreElement.textContent =
            score;


        /*
            Удаляем вопрос из списка ошибок.

            Например:

            [1, 5, 7]

            правильно ответили на 5

            [1, 7]
        */

        questionsToAnswer =
            questionsToAnswer.filter(
                index =>
                    index !== currentQuestionIndex
            );


        /*
            Сообщение.
        */

        answerMessage.textContent =
            "Правильно! 🔥";

        answerMessage.classList.add(
            "success"
        );

    } else {

        /*
            Неправильный выбранный ответ —
            красный.

            Остальные ответы остаются
            обычными.
        */

        selectedButton.classList.add(
            "wrong"
        );


        /*
            Вопрос НЕ удаляем из
            questionsToAnswer.

            Поэтому он появится
            в следующем раунде.
        */

        answerMessage.textContent =
            "Неправильно 😈";

        answerMessage.classList.add(
            "error"
        );


        /*
            Небольшая тряска карточки.
        */

        const card =
            document.querySelector(
                ".quiz-card"
            );

        if (card) {

            card.classList.remove(
                "shake"
            );

            void card.offsetWidth;

            card.classList.add(
                "shake"
            );
        }
    }


    /* =====================================================
       КНОПКА «ПРОДОЛЖИТЬ»
    ===================================================== */

    nextButton.classList.remove(
        "hidden"
    );
}


/* =========================================================
   ПРОДОЛЖИТЬ ПОСЛЕ ОТВЕТА
========================================================= */

nextButton.addEventListener(
    "click",
    goToNextQuestion
);


function goToNextQuestion() {

    /*
        Переходим к следующему вопросу
        текущего раунда.
    */

    currentRoundPosition++;


    /*
        Если в текущем раунде ещё есть вопросы,
        показываем следующий.
    */

    if (
        currentRoundPosition <
        currentRound.length
    ) {

        currentQuestionIndex =
            currentRound[
                currentRoundPosition
            ];


        loadQuestion();

        return;
    }


    /*
        =====================================================
        РАУНД ЗАКОНЧЕН
        =====================================================
    */


    /*
        Проверяем, остались ли ошибки.
    */

    if (
        questionsToAnswer.length === 0
    ) {

        /*
            Всё решено правильно!
        */

        showResult();

        return;
    }


    /*
        Остались неправильные вопросы.

        Показываем промежуточный экран.
    */

    showRetryScreen();
}


/* =========================================================
   ЭКРАН ПОВТОРНОГО ПРОХОЖДЕНИЯ
========================================================= */

function showRetryScreen() {

    showScreen(
        resultScreen
    );


    /*
        Количество вопросов,
        которые ещё нужно исправить.
    */

    const remaining =
        questionsToAnswer.length;


    resultCard.classList.remove(
        "perfect",
        "failed"
    );


    resultCard.classList.add(
        "failed"
    );


    resultGifContainer.classList.add(
        "hidden"
    );


    stopMusic();


    resultIcon.textContent =
        "💀";


    resultLabel.textContent =
        "ЕСТЬ ОШИБКИ";


    resultTitle.textContent =
        getRetryTitle(remaining);


    resultScore.textContent =
        `${totalCorrectAnswers} / ${questions.length}`;


    resultText.textContent =
        getRetryText(remaining);


    /*
        Кнопка должна вести не на весь квиз,
        а только на оставшиеся вопросы.
    */

    restartButton.textContent =
        remaining === 1
            ? "Исправить ошибку"
            : "Исправить ошибки";


    /*
        На этом экране музыка позора
        может проигрываться каждый раз,
        когда есть ошибки.
    */

    playMusic(
        shameMusic
    );
}


/* =========================================================
   ТЕКСТ ПРО ОШИБКИ
========================================================= */

function getRetryTitle(
    remaining
) {

    if (remaining === 1) {

        return "ОСТАЛАСЬ ОДНА ОШИБКА";

    }


    if (
        remaining >= 2 &&
        remaining <= 4
    ) {

        return `ОСТАЛОСЬ ${remaining} ОШИБКИ`;

    }


    return `ОСТАЛОСЬ ${remaining} ОШИБОК`;
}


function getRetryText(
    remaining
) {

    if (remaining === 1) {

        return (
            "Ты почти у цели. " +
            "Остался всего один вопрос. " +
            "Давай, добей его. 😈"
        );

    }


    return (
        `Нужно ещё раз ответить правильно ` +
        `на ${remaining} ${getQuestionWord(remaining)}. ` +
        "Правильно отвеченные вопросы больше не появятся. 🔥"
    );
}


function getQuestionWord(
    number
) {

    if (
        number >= 2 &&
        number <= 4
    ) {

        return "вопроса";

    }


    return "вопросов";
}


/* =========================================================
   ИСПРАВИТЬ ОШИБКИ
========================================================= */

restartButton.addEventListener(
    "click",
    () => {

        /*
            Если ошибок уже нет,
            просто ничего не делаем.
        */

        if (
            questionsToAnswer.length === 0
        ) {

            return;
        }


        stopMusic();


        /*
            Запускаем новый раунд,
            состоящий ТОЛЬКО из ошибок.
        */

        startNewRound();


        showScreen(
            quizScreen
        );
    }
);


/* =========================================================
   ФИНАЛЬНЫЙ РЕЗУЛЬТАТ
========================================================= */

function showResult() {

    showScreen(
        resultScreen
    );


    resultCard.classList.remove(
        "perfect",
        "failed"
    );


    resultCard.classList.add(
        "perfect"
    );


    resultGifContainer.classList.add(
        "hidden"
    );


    stopMusic();


    resultIcon.textContent =
        "🥳";


    resultLabel.textContent =
        "ИДЕАЛЬНЫЙ РЕЗУЛЬТАТ";


    resultTitle.textContent =
        "ТЫ ИДЕАЛЕН!";


    resultScore.textContent =
        `${questions.length} / ${questions.length}`;


    resultText.textContent =
        "Ни одной ошибки. " +
        "Все вопросы покорены. " +
        "Вот теперь можно праздновать! 🎂🔥";


    playMusic(
        victoryMusic
    );


    /*
        На финале кнопка перепрохождения
        больше не нужна.

        Поэтому скрываем её.
    */

    restartButton.classList.add("hidden");

    celebrationButton.classList.remove("hidden");
}


/* =========================================================
   МУЗЫКА
========================================================= */

function playMusic(audio) {

    if (!audio) {
        return;
    }


    audio.currentTime = 0;


    audio.play().catch(() => {

        console.log(
            "Автовоспроизведение музыки заблокировано браузером."
        );

    });
}


function stopMusic() {

    [
        victoryMusic,
        shameMusic

    ].forEach(
        audio => {

            if (!audio) {
                return;
            }


            audio.pause();

            audio.currentTime = 0;

        }
    );
}

/* =========================================================
   ФИНАЛЬНОЕ ПОЗДРАВЛЕНИЕ
========================================================= */

const celebrationScreen =
    document.getElementById("celebration-screen");

const celebrationButton =
    document.getElementById("celebration-btn");

const stasMusic =
    document.getElementById("stas-music");

const fallingImages =
    document.getElementById("falling-images");


/*
    Названия GIF оставляем именно такими,
    как в твоём старом проекте.
*/

const celebrationGifs = [
    "images/heart.gif",
    "images/heart2.gif",
    "images/heart3.gif"
];


let celebrationInterval = null;


/* =========================================================
   КНОПКА «НАЧАТЬ ПОЗДРАВЛЕНИЕ»
========================================================= */

celebrationButton.addEventListener(
    "click",
    startCelebration
);


function startCelebration() {

    /*
        Убираем экран результата.
    */

    document
        .querySelectorAll(".screen")
        .forEach(screen => {
            screen.classList.remove("active");
        });


    /*
        Показываем праздничный экран.
    */

    celebrationScreen.style.display =
        "block";


    /*
        Запускаем музыку.

        Поскольку функция вызывается
        непосредственно после клика,
        браузер не должен блокировать play().
    */

    stasMusic.currentTime = 0;

    stasMusic.play().catch(error => {

        console.log(
            "Не удалось запустить Stas.mp3:",
            error
        );

    });


    /*
        Начинаем падение GIF.
    */

    startFallingImages();

}


/* =========================================================
   ПАДАЮЩИЕ GIF
========================================================= */

function createFallingImage() {

    const image =
        document.createElement("img");


    /*
        Выбираем случайный GIF.
    */

    const randomGif =
        celebrationGifs[
            Math.floor(
                Math.random() *
                celebrationGifs.length
            )
        ];


    image.src =
        randomGif;


    image.className =
        "falling-image";


    /*
        Случайная позиция по горизонтали.
    */

    image.style.left =
        Math.random() * 100 + "vw";


    /*
        Случайный размер.
    */

    const size =
        80 + Math.random() * 100;


    image.style.width =
        size + "px";

    image.style.height =
        size + "px";


    /*
        Разная скорость падения.
    */

    const duration =
        4 + Math.random() * 4;


    image.style.animationDuration =
        duration + "s";


    /*
        Случайный поворот.
    */

    image.style.animationDelay =
        Math.random() * .5 + "s";


    fallingImages.appendChild(
        image
    );


    /*
        Удаляем после окончания анимации.
    */

    setTimeout(
        () => image.remove(),
        (duration + 1) * 1000
    );
}


/* =========================================================
   ЗАПУСК ПАДЕНИЯ
========================================================= */

function startFallingImages() {

    /*
        Если почему-то уже запущено —
        сначала останавливаем.
    */

    stopFallingImages();


    /*
        Первая пачка появляется сразу.
    */

    for (
        let i = 0;
        i < 8;
        i++
    ) {

        setTimeout(
            createFallingImage,
            i * 150
        );

    }


    /*
        А потом новые GIF появляются
        каждые 300 мс.
    */

    celebrationInterval =
        setInterval(
            createFallingImage,
            300
        );
}


/* =========================================================
   ОСТАНОВКА
========================================================= */

function stopFallingImages() {

    if (
        celebrationInterval
    ) {

        clearInterval(
            celebrationInterval
        );

        celebrationInterval =
            null;
    }
}