//Grace Granger Final Project for Creative Code

//define 3D model variable
let oilDrum;
let paintLayer;
let toolmode = 1;
// color picker variables
let colorRed;
let colorOrange;
let colorYellow;
let colorGreen;
let colorBlue;
let colorPurple;
//other
let sizeButton;
let leftButton;
let rightButton;
let lightR = 255;
let lightG = 255;
let lightB = 255;
let canvas


async function setup(){
  canvas = createCanvas(1000,800, WEBGL);
  canvas.parent("sketch-holder");
  //load the 3D
oilDrum = await loadModel('./Assets/OilDrum2.obj');
pixelDensity(1);

//Paintable textures that user sees
paintLayer = createGraphics(200,200);
paintLayer.background(255);
paintLayer.stroke(100);
paintLayer.strokeWeight(10);

 //Create 6 color buttons
  colorRed = createButton('');
  // give the button a parent div
    colorRed.parent("sketch-holder");
    colorRed.style('background-color', '#E68A75');
    colorRed.style("position", "absolute");
    // Makes it circular
    colorRed.style('border-radius', '50%');
    // Size and placement
    colorRed.style('width', '50px');
    colorRed.style('height', '50px');
    colorRed.style("bottom", "55px");
    colorRed.style("right", "180px");
    
  colorOrange = createButton('');
  // give the button a parent div
    colorOrange.parent("sketch-holder");
    colorOrange.style('background-color', '#F9AD77');
    colorOrange.style("position", "absolute");
    // Makes it circular
    colorOrange.style('border-radius', '50%');
    // Size and placement
    colorOrange.style('width', '50px');
    colorOrange.style('height', '50px');
    colorOrange.style("bottom", "110px");
    colorOrange.style("right", "150px");

  colorYellow = createButton('');
  // give the button a parent div
    colorYellow.parent("sketch-holder");
    colorYellow.style('background-color', '#F9F39F');
    colorYellow.style("position", "absolute");
    // Makes it circular
    colorYellow.style('border-radius', '50%');
    // Size and placement
    colorYellow.style('width', '50px');
    colorYellow.style('height', '50px');
    colorYellow.style("bottom", "110px");
    colorYellow.style("right", "90px");

  colorGreen = createButton('');
  // give the button a parent div
    colorGreen.parent("sketch-holder");
    colorGreen.style('background-color', '#CAE58A');
    colorGreen.style("position", "absolute");
    // Makes it circular
    colorGreen.style('border-radius', '50%');
    // Size and placement
    colorGreen.style('width', '50px');
    colorGreen.style('height', '50px');
    colorGreen.style("bottom", "55px");
    colorGreen.style("right", "60px");

  colorBlue = createButton('');
  // give the button a parent div
    colorBlue.parent("sketch-holder");
    colorBlue.style('background-color', '#7DCADE');
    colorBlue.style("position", "absolute");
    // Makes it circular
    colorBlue.style('border-radius', '50%');
    // Size and placement
    colorBlue.style('width', '50px');
    colorBlue.style('height', '50px');
    colorBlue.style("bottom", "0px");
    colorBlue.style("right", "90px");

  colorPurple = createButton('');
  // give the button a parent div
    colorPurple.parent("sketch-holder");
    colorPurple.style('background-color', '#C794BA');
    colorPurple.style("position", "absolute");
    // Makes it circular
    colorPurple.style('border-radius', '50%');
    // Size and placement
    colorPurple.style('width', '50px');
    colorPurple.style('height', '50px');
    colorPurple.style("bottom", "0px");
    colorPurple.style("right", "150px");
}
function draw(){
  background(58, 50, 56)

//lighting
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
  texture(paintLayer);
  model(oilDrum);
pop();
}
