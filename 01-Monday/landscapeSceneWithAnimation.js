//LANDSCAPE WITH MOTION
let cloudOneX = 50;

function setup() {
  createCanvas(400, 400); //size of canvas in pixels (width, height), given as arguments
}

function draw() {
  background("blue");

  //moon
  fill("yellow");
  stroke(0);
  circle(350, 50, 100);

  fill("blue");
  stroke("blue");
  circle(320, 50, 100);

  //mountains
  fill("grey");
  stroke("0");
  triangle(-40, 300, 75, 100, 250, 300);
  triangle(100, 300, 300, 100, 500, 300);

  //grass
  fill("green");
  rect(0, 300, 400, 100);

  //cloud
  fill(255);
  stroke(0);
  ellipse(cloudOneX, 50, 80, 40);
  cloudOneX = frameCount % width; //frameCount (number of times draw() runs) divided by width (of canvas). framCount makes it move and % width resets at left edge

  //tree
  fill("rgb(118,80,72)");
  rect(40, 270, 15, 50);
  fill("green");
  triangle(25, 270, 45, 240 - (frameCount % 290), 70, 270);

  //co-ordinates
  fill(255);
  text(`mouseX: ${mouseX}, mouseY: ${mouseY}`, 20, 20);
}
