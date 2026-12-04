//Grace Granger Final Project for Creative Code

//define 3D model variable
let oilDrum;
let paintLayer

async function setup(){
  createCanvas(1000,800, WEBGL);
  //load the 3D
oilDrum = await loadModel('./Assets/OilDrum2.obj');
paintLayer = createGraphics(200,200)
paintLayer.background(255)
paintLayer.stroke(100)
paintLayer.strokeWeight(10)
}
function draw(){
  background(58, 50, 56)

  ambientLight(250);
  lights()
  if (mouseIsPressed) {
    // Map canvas coordinates to the paintLayer dimensions
    let x1 = map(pmouseX, 0, width, 0, paintLayer.width);
    let y1 = map(pmouseY, 0, height, paintLayer.height, 0);
    let x2 = map(mouseX, 0, width, 0, paintLayer.width);
    let y2 = map(mouseY, 0, height, paintLayer.height, 0);
    paintLayer.line(x1, y1, x2, y2);
  }
  if (!mouseIsPressed) {
    orbitControl();
  }
  Crab()
  }




function Crab(){
push();
  noStroke()
  scale(20);
  texture(paintLayer);
  model(oilDrum);

pop();
}
