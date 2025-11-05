let mode = "calm";
let time = 0;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(245);
  drawButton();
  if (mode === "calm") {
    drawCalm();
  } else {
    drawUrgent();
  }
}

function drawButton() {
  fill("white");
  stroke("grey");
  strokeWeight(3);
  rect(100, 180, 200, 60, 20);

  fill("black");
  strokeWeight(0);
  textSize(20);
  text("Submit", 200, 210);

  textSize(18);
  text("Click anywhere on the screen", 200, 50);
  text("to toggle between two modes", 200, 70);
}

function drawCalm() {
  // increase time slowly for a calm motion
  time += 0.01;

  // use sine wave to make the pulse grow and shrink smoothly between -1 and 1
  let pulse = map(sin(TWO_PI * time), -1, 1, 0.8, 1.15);

  noStroke();
  // draw outer soft ring
  fill(100, 170, 255, 40); // transparent blue
  circle(295, 180, 80 * pulse, 80 * pulse);

  // draw solid inner circle
  fill(100, 170, 255);
  circle(295, 180, 30 * pulse, 30 * pulse);

  // draw label below
  fill(80);
  textSize(14);
  textAlign(CENTER, CENTER); // center the text nicely
  //   text("Loading… (calm)", 200, 350);
}

function drawUrgent() {
  time += 0.06; // increase time faster for a more energetic motion

  // use sine wave to make the pulse grow and shrink faster, creating a bouncing/sharper motion
  let pulse = map(abs(sin(TWO_PI * time)), -1, 1, 0.8, 1.15);

  noStroke();
  // draw outer soft ring in orange/red
  fill(255, 100, 80, 40);
  circle(295, 180, 80 * pulse, 80 * pulse);

  // draw larger solid inner circle in orange/red
  fill(255, 100, 80);
  circle(295, 180, 40 * pulse, 40 * pulse);

  // label
  fill(80);
  textSize(14);
  textAlign(CENTER, CENTER); // center the text nicely
  //   text("Loading… (urgent)", 200, 350);
}

function mousePressed() {
  toggleMode();
}

function toggleMode() {
  mode = mode === "calm" ? "urgent" : "calm";
}
