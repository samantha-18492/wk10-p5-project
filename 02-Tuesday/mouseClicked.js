let rippleActive = false;
let rippleX, rippleY;
let rippleRadius = 0;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(245);

  drawButton();

  // if ripple is active, draw and update it
  if (rippleActive) {
    fill(100, 170, 255); // solid color
    noStroke();
    circle(rippleX, rippleY, rippleRadius);

    rippleRadius += 8; // grow the ripple

    // stop ripple when it gets too big
    if (rippleRadius > 100) {
      rippleActive = false;
    }
  }
}

function drawButton() {
  fill("white");
  stroke("grey");
  strokeWeight(3);
  rect(100, 180, 200, 100, 20);

  fill("black");
  noStroke();
  textSize(25);
  textAlign(CENTER, CENTER);
  text("Submit", 200, 230);
}

function mouseClicked() {
  // check if click is inside the button
  if (mouseX > 100 && mouseX < 300 && mouseY > 180 && mouseY < 280) {
    rippleActive = true;
    rippleX = mouseX;
    rippleY = mouseY;
    rippleRadius = 10; // starting size
  }
}
