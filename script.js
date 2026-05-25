const quizData = [

{
    question:"What does HTML stand for?",

    answers:[
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyper Transfer Language",
        "Home Tool Markup Language"
    ],

    correct:0
},

{
    question:"Which language is used for styling?",

    answers:[
        "HTML",
        "CSS",
        "Python",
        "Java"
    ],

    correct:1
},

{
    question:"Which language is used for interactivity?",

    answers:[
        "JavaScript",
        "C++",
        "Java",
        "Python"
    ],

    correct:0
}

];

let currentQuestion = 0;

let score = 0;

const questionEl =
document.getElementById("question");

const answersEl =
document.getElementById("answers");

const nextBtn =
document.getElementById("nextBtn");

const scoreEl =
document.getElementById("score");

function loadQuestion(){

    let currentQuiz =
    quizData[currentQuestion];

    questionEl.innerText =
    currentQuiz.question;

    answersEl.innerHTML = "";

    currentQuiz.answers.forEach(
    (answer,index)=>{

        let button =
        document.createElement("button");

        button.innerText = answer;

        button.classList.add("answer-btn");

        button.onclick = ()=>checkAnswer(index);

        answersEl.appendChild(button);

    });

}

function checkAnswer(selected){

    let correctAnswer =
    quizData[currentQuestion].correct;

    if(selected === correctAnswer){

        score++;

        alert("Correct Answer 🔥");

    }

    else{

        alert("Wrong Answer ❌");

    }

}

nextBtn.addEventListener("click",()=>{

    currentQuestion++;

    if(currentQuestion < quizData.length){

        loadQuestion();

    }

    else{

        questionEl.innerText =
        "Quiz Completed 🎉";

        answersEl.innerHTML = "";

        nextBtn.style.display = "none";

        scoreEl.innerText =
        `Your Score: ${score}`;

    }

});

loadQuestion();

function getJoke(){

fetch(
"https://official-joke-api.appspot.com/random_joke"
)

.then(response => response.json())

.then(data => {

document.getElementById("joke")

.innerText =

`${data.setup} 😂 ${data.punchline}`;

})

.catch(error => {

console.log(error);

});

}