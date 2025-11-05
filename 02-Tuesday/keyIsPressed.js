function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(200);

  drawButton();

  function drawButton() {
    // change fill if any key is pressed
    if (keyIsPressed) {
      fill("blue");
    } else {
      fill("white");
    }

    stroke("grey");
    strokeWeight(3);
    rect(100, 180, 200, 100, 20);

    fill("black");
    noStroke();
    textSize(25);
    textAlign(CENTER, CENTER);
    text("Submit", 200, 230);
  }
}
