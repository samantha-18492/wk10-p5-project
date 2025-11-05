let value = 0;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(200);

  stroke("value");
  strokeWeight(3);
  rect(100, 180, 200, 100, 20);

  fill("black");
  noStroke();
  textSize(25);
  textAlign(CENTER, CENTER);
  text("Submit", 200, 230);

  function keyTyped() {
    if (key === "enter") {
      value = "blue";
    }
  }
}
