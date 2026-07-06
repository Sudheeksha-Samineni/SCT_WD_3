const quizData = [
{
question:"Which language is used to design web pages?",
options:["Python","HTML","Java","C++"],
answer:"HTML"
},
{
question:"CSS stands for?",
options:[
"Cascading Style Sheets",
"Creative Style Sheets",
"Computer Style Sheets",
"Colorful Style Sheets"
],
answer:"Cascading Style Sheets"
},
{
question:"Which language makes websites interactive?",
options:["HTML","CSS","JavaScript","SQL"],
answer:"JavaScript"
},
{
question:"Which tag creates a hyperlink?",
options:["<img>","<a>","<div>","<h1>"],
answer:"<a>"
},
{
question:"Which company developed Java?",
options:["Google","Apple","Sun Microsystems","Microsoft"],
answer:"Sun Microsystems"
},
{
question:"Which symbol is used for comments in JavaScript?",
options:["//","<!-- -->","#","**"],
answer:"//"
},
{
question:"Which HTML tag displays the largest heading?",
options:["<h6>","<head>","<h1>","<title>"],
answer:"<h1>"
},
{
question:"Which CSS property changes text color?",
options:["background","font-size","color","text"],
answer:"color"
},
{
question:"Which keyword declares a constant in JavaScript?",
options:["let","const","var","static"],
answer:"const"
},
{
question:"HTML stands for?",
options:[
"Hyper Text Markup Language",
"High Text Machine Language",
"Hyperlink Text Markup Language",
"Home Tool Markup Language"
],
answer:"Hyper Text Markup Language"
}
];

// Randomize questions
quizData.sort(() => Math.random() - 0.5);

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;

const question = document.getElementById("question");
const options = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const timerText = document.getElementById("timer");
const questionCount = document.getElementById("questionCount");
const progressBar = document.getElementById("progressBar");
const result = document.getElementById("result");
const scoreText = document.getElementById("score");
const percentageText = document.getElementById("percentage");
const highScoreText = document.getElementById("highScore");

loadQuestion();

function loadQuestion(){

clearInterval(timer);

timeLeft = 15;

startTimer();

questionCount.innerHTML =
`Question ${currentQuestion+1} / ${quizData.length}`;

progressBar.style.width =
((currentQuestion)/quizData.length)*100 + "%";

question.innerHTML = quizData[currentQuestion].question;

options.innerHTML="";

quizData[currentQuestion].options.forEach(option=>{

const label=document.createElement("label");

label.className="option";

label.innerHTML=`
<input type="radio" name="answer" value="${option}">
${option}
`;

options.appendChild(label);

});

}

function startTimer(){

timerText.innerHTML=timeLeft+"s";

timer=setInterval(()=>{

timeLeft--;

timerText.innerHTML=timeLeft+"s";

if(timeLeft<=0){

clearInterval(timer);

nextQuestion();

}

},1000);

}

nextBtn.addEventListener("click",nextQuestion);

function nextQuestion(){

clearInterval(timer);

const selected=document.querySelector('input[name="answer"]:checked');

if(selected){

const labels=document.querySelectorAll(".option");

labels.forEach(label=>{

const value=label.querySelector("input").value;

if(value===quizData[currentQuestion].answer){

label.classList.add("correct");

}

if(selected.value===value &&
selected.value!==quizData[currentQuestion].answer){

label.classList.add("wrong");

}

});

if(selected.value===quizData[currentQuestion].answer){

score++;

}

}

setTimeout(()=>{

currentQuestion++;

if(currentQuestion<quizData.length){

loadQuestion();

}else{

showResult();

}

},800);

}

function showResult(){

document.getElementById("question").style.display="none";
document.getElementById("options").style.display="none";
document.getElementById("nextBtn").style.display="none";
document.querySelector(".top").style.display="none";
document.querySelector(".progress").style.display="none";

result.classList.remove("hide");

scoreText.innerHTML=
`Score : ${score} / ${quizData.length}`;

let percent=(score/quizData.length)*100;

percentageText.innerHTML=
`Percentage : ${percent}%`;

let highScore=
localStorage.getItem("highScore") || 0;

if(score>highScore){

localStorage.setItem("highScore",score);

highScore=score;

}

highScoreText.innerHTML=
`High Score : ${highScore}`;

}

function restartQuiz(){

location.reload();

}