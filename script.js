// ===========================
// Stopwatch Elements
// ===========================

const display = document.getElementById("display");

const startBtn = document.getElementById("startBtn");

const pauseBtn = document.getElementById("pauseBtn");

const resetBtn = document.getElementById("resetBtn");

const lapBtn = document.getElementById("lapBtn");

const laps = document.getElementById("laps");

// ===========================
// Stopwatch Variables
// ===========================

let startTime = 0;

let elapsedTime = 0;

let timerInterval = null;

let running = false;

// ===========================
// Format Time
// ===========================

function formatTime(milliseconds){

let hours = Math.floor(milliseconds / 3600000);

let minutes = Math.floor((milliseconds % 3600000) / 60000);

let seconds = Math.floor((milliseconds % 60000) / 1000);

let centiseconds = Math.floor((milliseconds % 1000) / 10);

hours = String(hours).padStart(2,"0");

minutes = String(minutes).padStart(2,"0");

seconds = String(seconds).padStart(2,"0");

centiseconds = String(centiseconds).padStart(2,"0");

return `${hours}:${minutes}:${seconds}.${centiseconds}`;

}

// ===========================
// Update Stopwatch
// ===========================

function updateStopwatch(){

elapsedTime = Date.now() - startTime;

display.textContent = formatTime(elapsedTime);

}

// ===========================
// Start Stopwatch
// ===========================

startBtn.addEventListener("click",()=>{

if(running) return;

running = true;

startTime = Date.now() - elapsedTime;

timerInterval = setInterval(updateStopwatch,10);

});

// ===========================
// Pause Stopwatch
// ===========================

pauseBtn.addEventListener("click",()=>{

if(!running) return;

running = false;

clearInterval(timerInterval);

});

// ===========================
// Reset Stopwatch
// ===========================

resetBtn.addEventListener("click",()=>{

running = false;

clearInterval(timerInterval);

elapsedTime = 0;

display.textContent = "00:00:00.00";

laps.innerHTML = "";

});
// ===========================
// Lap Button
// ===========================

let lapCount = 1;

lapBtn.addEventListener("click",()=>{

if(!running) return;

const li=document.createElement("li");

li.innerHTML=`

<span>Lap ${lapCount}</span>

<span>${formatTime(elapsedTime)}</span>

`;

laps.prepend(li);

lapCount++;

});

// ===========================
// Reset Lap Counter
// ===========================

resetBtn.addEventListener("click",()=>{

lapCount=1;

});

// ===========================
// Timer Elements
// ===========================

const minutesInput=document.getElementById("minutes");

const secondsInput=document.getElementById("seconds");

const timerDisplay=document.getElementById("timerDisplay");

const timerStart=document.getElementById("timerStart");

const timerPause=document.getElementById("timerPause");

const timerReset=document.getElementById("timerReset");

// ===========================
// Timer Variables
// ===========================

let countdown=0;

let countdownInterval=null;

let timerRunning=false;

// ===========================
// Update Timer
// ===========================

function updateTimer(){

let min=Math.floor(countdown/60);

let sec=countdown%60;

timerDisplay.textContent=

`${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;

}

// ===========================
// Start Countdown
// ===========================

timerStart.addEventListener("click",()=>{

if(timerRunning) return;

if(countdown===0){

const min=parseInt(minutesInput.value)||0;

const sec=parseInt(secondsInput.value)||0;

countdown=(min*60)+sec;

}

if(countdown<=0){

alert("Enter a valid time.");

return;

}

timerRunning=true;

updateTimer();

countdownInterval=setInterval(()=>{

countdown--;

updateTimer();

if(countdown<=0){

clearInterval(countdownInterval);

timerRunning=false;

timerDisplay.textContent="00:00";

alert("⏰ Time's Up!");

}

},1000);

});
// ===========================
// Pause Timer
// ===========================

timerPause.addEventListener("click",()=>{

if(!timerRunning) return;

timerRunning=false;

clearInterval(countdownInterval);

});

// ===========================
// Reset Timer
// ===========================

timerReset.addEventListener("click",()=>{

timerRunning=false;

clearInterval(countdownInterval);

countdown=0;

minutesInput.value="";

secondsInput.value="";

timerDisplay.textContent="00:00";

});

// ===========================
// Keyboard Shortcuts
// ===========================

document.addEventListener("keydown",(event)=>{

// Space = Start/Pause Stopwatch

if(event.code==="Space"){

event.preventDefault();

if(running){

pauseBtn.click();

}
else{

startBtn.click();

}

}

// L = Add Lap

if(event.key==="l" || event.key==="L"){

lapBtn.click();

}

// R = Reset Stopwatch

if(event.key==="r" || event.key==="R"){

resetBtn.click();

}

});

// ===========================
// Beep Sound
// ===========================

function beep(){

const audio=new Audio(

"https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg"

);

audio.play();

}

// ===========================
// Improved Timer Finish
// ===========================

const originalTimerStart=timerStart.onclick;

timerStart.addEventListener("click",()=>{

// This keeps existing functionality

});

// Replace the previous timer completion
// Find this code:
//
// alert("⏰ Time's Up!");
//
// Replace ONLY that line with:
//
// beep();
// alert("⏰ Time's Up!");
//

// ===========================
// Prevent Invalid Values
// ===========================

secondsInput.addEventListener("input",()=>{

if(secondsInput.value>59){

secondsInput.value=59;

}

if(secondsInput.value<0){

secondsInput.value=0;

}

});

minutesInput.addEventListener("input",()=>{

if(minutesInput.value<0){

minutesInput.value=0;

}

});

// ===========================
// Initialize
// ===========================

updateTimer();

display.textContent="00:00:00.00";