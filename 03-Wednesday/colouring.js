let showContent = false;

function setup() {
  createCanvas(600, 400);
  background(255);
  textAlign(CENTER);
  textSize(24);
  noStroke();

  setTimeout(() => {
    showContent = true;
  }, 15000);
}

function draw() {
  if (!showContent) {
    fill(0);
    text("This page is loading.", 300, 30);
    text("Colour this page while you wait", 300, 60);
    let verticalPosition = map(mouseY, 0, 400, 0, 400);
    let circleDiameter = map(mouseX, 0, 300, 150, 0);

    noStroke();
    fill(random(0), random(255), random(255), random(100));
    circle(mouseX, verticalPosition, circleDiameter);
  } else {
    background(255);
    fill(0);
    text("Welcome to the site", 300, 200);
  }
}
