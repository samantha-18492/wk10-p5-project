//LANDSCAPE SCENE WITH SHAPES AND EMOJIS
//note: fill, stroke and strokeWeight should be declared before the shape is drawn
function setup() {
  createCanvas(600, 400); //size of canvas in pixels (width, height), given as arguments
}

function draw() {
  background(135, 206, 235);
  fill("yellow");
  stroke("orange"); // think of it like a border
  strokeWeight(20);
  circle(550, 50, 100);

  fill("green");
  stroke(0);
  strokeWeight(1);
  rect(0, 200, 600, 200); // first two values are where the shape will start on the x and y axis (so top left of rect), third value is width of rect, fourth value is height of rect

  textSize(75); //declare textSize before text element
  text("🌸", 400, 220); // shortcut on Windows for emojis is Win + .

  textSize(200);
  text("🌳", 50, 250); // co-ordinates are from the bottom-left of the string - not top left like rect

  textSize(20);
  fill("black");
  text("My pretty scene", 200, 375);
}
