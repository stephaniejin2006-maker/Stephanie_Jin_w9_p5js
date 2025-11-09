let x,y,d;
let offSet = 0;
let numCircles = 10;
let spacing;
let LineSet;
let offSetAmount;
let colorPalette = ['#B6C6FC','#D6BBFC','#BDB7FD','#B6DDFC','#EAB6FC','#C4C0F0','#F6AFFB','#DFD9FF','#F6DDFF','#E0B8D7'];
function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  x = width/2;
  y = height/2;

  d = width;
  spacing = d/numCircles;
  offSetAmount = spacing;

}

function draw() {

d = width;
offSet = 0;
spacing = d/numCircles;
offSetAmount = spacing;

for (let i = 0; i< numCircles; i++)
{

  fill(colorPalette[i]);
  strokeWeight(10);
  stroke(250);
  ellipse(x + offSet, y, d);
  d = d - spacing;

  offSet += offSetAmount;

  if(offSet > spacing || offSet < -spacing)
  {
    offSetAmount = offSetAmount * -1;
  }

}

}
