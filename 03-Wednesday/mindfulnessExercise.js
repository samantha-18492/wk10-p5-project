const maxSize = 100;
let speed = 0.6;
let circleSize = 10;
let showContent = false;

function setup() {
  createCanvas(600, 400);
  textAlign(CENTER);
  textSize(24);
  fill(255);

  setTimeout(() => {
    showContent = true;
  }, 15000);
}

function draw() {
  background(255);

  if (!showContent) {
    fill(0);
    text("This page is loading.", 300, 30);
    text("While you wait, take a moment for mindfulness", 300, 60);

    // adjust circle size
    circleSize += speed;

    // reverse direction when reaching limits
    if (circleSize > maxSize || circleSize < 10) {
      speed *= -1;
    }

    //draw circles
    noStroke();
    fill(100, 170, 255, 40);
    circle(width / 2, height / 2, circleSize);

    fill(100, 170, 255);
    circle(width / 2, height / 2, circleSize / 2);

    // display text based on direction of breathing
    fill(0);
    let message = speed > 0 ? "Breathe in" : "And breathe out";
    text(message, 300, 320);
  } else {
    background(255);
    fill(0);
    text("Welcome to the site", 300, 200);
  }
}
