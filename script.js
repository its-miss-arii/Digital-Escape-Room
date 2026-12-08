function showModal() {
  // https://www.w3schools.com/howto/howto_css_modals.asp
  // https://www.w3schools.com/css/css_positioning.asp
  // essentially you have a second page that is "position: fixed" filling up the screen, but it is in "display: none" so you can't see it!
  document.getElementById("myModal").style.display = "flex";
}
//const talk = ["images/talking/talk2.png", "images/talking/talk3.png"];

//var i = 0;
//function talking() {
//document.getElementById("talk").src = text[i];
// i++;
//}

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
  document.getElementById("bigSquare").style.display = "none";
}
