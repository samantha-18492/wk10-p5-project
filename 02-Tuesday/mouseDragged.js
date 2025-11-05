function setup() {
  createCanvas(400, 400);
  background(0);
  strokeWeight(10);
  // Set color mode to hue-saturation-brightness (HSB)
  colorMode(HSB);
}

function mouseDragged() {
  let lineHue = mouseX - mouseY;
  // Set the color based on the mouse position
  stroke(lineHue, 90, 90);
  //draw a line from the previous position to the current position
  line(pmouseX, pmouseY, mouseX, mouseY);
}
