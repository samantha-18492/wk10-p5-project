// every sketch.js file begins with two main functions:
// 1. setup() - runs one time and must only be called once
// 2. draw() - called directly after setup() and executes 60times per second until program is stopped or noLoop() is called

function setup() {
  createCanvas(400, 400); //size of canvas in pixels (width, height), given as arguments
}

function draw() {
  background("aqua"); //colours the background a specific colour. can use colours as strings (rgb, hex) or numbers (greyscale value). background with two parameters = grayscale value and transparency value. calling background() with three parameters interprets them as RGB values my default and four paramaters as RGBA.
  circle(0, 0, 100); //first two values are the location of the shape (first value = x axis left to right, second value = y axis top to bottom) and the last is the diameter of the shape you are drawing
}

// CIRCLE FOLLOWS THE USERS CURSOR MOVEMENTS
function draw() {
  background("aqua");
  circle(mouseX, mouseY, 100);
}

//CIRCLE FOLLOWS THE USERS CURSOR MOVEMENTS AND PREVIOUS CIRCLES ARE STILL VISIBLE AS THERE IS NO BACKGROUND GIVEN TO THE DRAW FUNCTION - note baackground can be given to the setup function instead.
function draw() {
  circle(mouseX, mouseY, 40); //note: you can also use mouseX and mouseY as any argument that requires a number
}

//CHANGES COLOUR OF STATIC CIRCLE WHEN USER'S MOUSE IS PRESSED DOWN. WHEN MOUSE IS RELEASED, COLOUR CHANGES BACK TO WHITE
function draw() {
  background("aqua");
  circle(200, 200, 100);
  if (mouseIsPressed === true) {
    fill(0);
  } else {
    fill(255);
  }
}

//CHANGES COLOUR OF CIRCLE WHEN DOUBLE CLICKED. COLOUR STAYS THIS WAY INDEFINITELY.
function draw() {
  background("aqua");
  circle(200, 200, 100);
}
function doubleClicked() {
  fill("deeppink");
}
