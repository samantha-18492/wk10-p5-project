let showContent = false;
let bubbles = [];
let result = false;

function setup() {
  createCanvas(600, 400);
  textAlign(CENTER);
  textSize(18);
  fill(255);

  for (let i = 0; i < 20; i++) {
    bubbles.push(new Bubble(i, random(10, 40)));
  }

  setTimeout(() => {
    showContent = true;
  }, 15000);
}

//for each bubble, check if mouse is hovering over it. when mouse hovers over a bubble, call the Bubble hover method to change the border colour
function mouseHover() {
  for (let i = 0; i < bubbles.length; i++) {
    bubbles[i].hover(mouseX, mouseY);
  }
}

//when mouse pressed, create a new array with bubbles that haven't been popped. then replace the original array with the new array to remove the popped bubble
function mousePressed() {
  bubbles = bubbles.filter((bubble) => !bubble.clicked(mouseX, mouseY));
}

function draw() {
  background("255");

  if (!showContent) {
    if (mouseX >= 0 && mouseX < width && mouseY >= 0 && mouseY < height) {
      mouseHover();
    }

    for (let i = 0; i < bubbles.length; i++) {
      bubbles[i].show();
      bubbles[i].bounce();
      bubbles[i].move();
    }

    fill(0);
    strokeWeight(0);
    text("This page is loading", 300, 30);
    text("Pop the bubbles while you wait", 300, 60);
  } else {
    background(255);
    fill(0);
    text("Welcome to the site", 300, 200);
  }
}

//create bubbles
class Bubble {
  constructor(index = -1, circleWidth = 50, x = null, y = null) {
    this.circleWidth = circleWidth;

    this.x =
      x == null
        ? random(this.circleWidth / 2, width - this.circleWidth / 2)
        : x;

    this.y =
      y == null
        ? random(this.circleWidth / 2, height - this.circleWidth / 2)
        : y;

    this.xSpeed = random(-1, 1);
    this.ySpeed = random(-1, 1);
    this.strokeColor = "white";
    this.index = index;
  }

  //when bubble is hovered over
  hover(x, y) {
    if (dist(this.x, this.y, x, y) <= this.circleWidth / 2) {
      this.strokeColor = "black";
    } else {
      this.strokeColor = "blue";
    }
  }

  //when bubble is clicked on / popped
  clicked(x, y) {
    if (dist(this.x, this.y, x, y) <= this.circleWidth / 2) {
      return true;
    } else {
      return false;
    }
  }

  //update bubble position
  move() {
    this.x += this.xSpeed;

    this.y += this.ySpeed;
  }

  //keep bubbles inside canvas using height and width variables
  bounce() {
    if (
      this.x <= this.circleWidth / 2 ||
      this.x >= width - this.circleWidth / 2
    )
      this.xSpeed *= -1;

    if (
      this.y <= this.circleWidth / 2 ||
      this.y >= height - this.circleWidth / 2
    )
      this.ySpeed *= -1;
  }

  //draw the bubble
  show() {
    stroke("white");
    stroke(this.strokeColor);
    strokeWeight(3);
    noFill();
    circle(this.x, this.y, this.circleWidth);
  }
}
