function showModal() {
  // https://www.w3schools.com/howto/howto_css_modals.asp
  // https://www.w3schools.com/css/css_positioning.asp
  // essentially you have a second page that is "position: fixed" filling up the screen, but it is in "display: none" so you can't see it!
  document.getElementById("myModal").style.display = "flex";
}
let currentStoryScene = 0;
function nextStoryScene() {
  const scenes = document.querySelectorAll(".story-scene");

  scenes[currentStoryScene].classList.remove("active");
  currentStoryScene++;
  if (currentStoryScene == 3) {
    document.getElementById("cat").style.display = "flex";
    document.getElementById("speaker1").style.display = "flex";
    document.getElementById("speaker2").style.display = "flex";
    document.getElementById("speaker3").style.display = "flex";
    document.getElementById("speaker4").style.display = "flex";
    document.getElementById("storyModal").style.display = "none";
  }
  if (currentStoryScene == 4) {
    document.getElementById("storyModal").style.display = "none";
  }

  scenes[currentStoryScene].classList.add("active");
}

function hideModal() {
  document.getElementById("myModal").style.display = "none";
}

function number1key() {
  document.getElementById("currentNumber").textContent += 1;
  numberCheck();
}
function number2key() {
  document.getElementById("currentNumber").textContent += 2;
}
function number3key() {
  document.getElementById("currentNumber").textContent += 3;
  numberCheck();
}
function number4key() {
  document.getElementById("currentNumber").textContent += 4;
  numberCheck();
}
function number5key() {
  document.getElementById("currentNumber").textContent += 5;
}
function number6key() {
  document.getElementById("currentNumber").textContent += 6;
}
function number7key() {
  document.getElementById("currentNumber").textContent += 7;
  numberCheck();
}
function number8key() {
  console.log("eight");
  document.getElementById("currentNumber").textContent += 8;
}
function clearnum() {
  console.log("clear");
  document.getElementById("currentNumber").textContent = "";
}

function playmeow1() {
  document.getElementById("meow1").play();
  document.getElementById("meow3").pause();
  document.getElementById("meow4").pause();
  document.getElementById("meow7").pause();
}

function playmeow3() {
  document.getElementById("meow3").play();
  document.getElementById("meow1").pause();
  document.getElementById("meow4").pause();
  document.getElementById("meow7").pause();
}

function playmeow4() {
  document.getElementById("meow4").play();
  document.getElementById("meow1").pause();
  document.getElementById("meow3").pause();
  document.getElementById("meow7").pause();
}

function playmeow7() {
  document.getElementById("meow7").play();
  document.getElementById("meow1").pause();
  document.getElementById("meow3").pause();
  document.getElementById("meow4").pause();
}

function numberCheck() {
  if (document.getElementById("currentNumber").textContent == "3741") {
    document.getElementById("myModal").style.display = "none";
    document.getElementById("phone").style.display = "flex";
    document.getElementById("stick").style.display = "none";
  } else {
  }
}

function dialPolice() {
  document.getElementById("dial").play();
  document.getElementById("phone").style.display = "none";
  document.getElementById("storyModal").style.display = "flex";
  document.getElementById("stairs").style.display = "flex";
  document.getElementById("cat").style.display = "none";
  document.getElementById("speaker1").style.display = "none";
  document.getElementById("speaker2").style.display = "none";
  document.getElementById("speaker3").style.display = "none";
  document.getElementById("speaker4").style.display = "none";
}

function end() {
  document.getElementById("dial").pause();
  document.body.style.backgroundImage = "url('images/end.png')";
  document.getElementById("phone").style.display = "none";
  document.getElementById("stick").style.display = "none";
  document.getElementById("stairs").style.display = "none";
  document.getElementById("cat").style.display = "none";
  document.getElementById("speaker1").style.display = "none";
  document.getElementById("speaker2").style.display = "none";
  document.getElementById("speaker3").style.display = "none";
  document.getElementById("speaker4").style.display = "none";
  document.getElementById("lilSquare").style.display = "none";
  document.getElementById("bigSquare").style.display = "none";
}

function square() {
  document.getElementById("angry").play();
  document.getElementById("lilSquare").style.display = "flex";
}
function bigSquare() {
  document.getElementById("bigSquare").style.display = "flex";
  document.getElementById("lilSquare").style.display = "none";
}
function noSquare() {
  document.getElementById("lilSquare").style.display = "none";
  document.getElementById("bigSquare").style.display = "none";
}
