//Grace Granger Final Project for Creative Code

//define 3D model variable
let oilDrum;
let paintLayer;
let hitLayer;
let uvMap;
let rotY = 0;
let zoom = 1;
let prevPaintX = null;
let prevPaintY = null;
let toolmode = 1;  

async function setup(){
  createCanvas(1000,800, WEBGL);
  //load the 3D
oilDrum = await loadModel('./Assets/OilDrum2.obj');
pixelDensity(1);

//Paintable textures that user sees
paintLayer = createGraphics(200,200);
paintLayer.background(255);
paintLayer.stroke(100);
paintLayer.strokeWeight(10);
}
function draw(){
  background(58, 50, 56)

  ambientLight(250);
  lights();
  //  Key for movement control constrained to right mouse
  if (toolmode === 1) {
    orbitControl();
 }
 //  Key for painting the model
  if (toolmode === 2) {
    //draw stuff
  }
  // Key for choosing a color
  if (toolmode == 3) {
    //Color picker
  }

  //call a model
  Crab()
  }

function keyPressed() {
  //Keys defined one by one so pressing unused keys will be ignored
  if (key === '1') {
    toolmode = 1;
  }
  if (key === '2'){
    toolmode = 2
  }
  if (key === '3'){
    toolmode = 3
  }
}

function Crab(){
push();
  noStroke()
  scale(20);
  rotateY(rotY)
  texture(paintLayer);
  model(oilDrum);
pop();
}
