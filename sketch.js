//Grace Granger Final Project for Creative Code

//define 3D model variable
let oilDrum;
let paintLayer;
let modelSize = 20;
let hitLayer;
let uvShader;

// Button Variables
let colorRed;
let colorOrange;
let colorYellow;
let colorGreen;
let colorBlue;
let colorPurple;
let eraser;
let backButton;
let colorChoice = 10;
let brushSize = 20;
//other
let sizeButton;
let leftButton;
let rightButton;
let lightR = 255;
let lightG = 255;
let lightB = 255;
let canvas;
let angle;
let modelXR = 0;
let modelYR = 0;
let modelZR = 0;


async function setup(){
  canvas = createCanvas(1000,800, WEBGL);
  canvas.parent("sketch-holder");
  //load the 3D
oilDrum = await loadModel('./Assets/OilDrum2.obj');
angleMode(DEGREES)

//Paintable textures that user sees
paintLayer = createGraphics(200,200);
paintLayer.background(255);
paintLayer.noStroke();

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
    colorRed.style("bottom", "65px");
    colorRed.style("right", "140px");
    colorRed.mousePressed(redButtonPressed);
  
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
    colorOrange.style("bottom", "120px");
    colorOrange.style("right", "110px");
    colorOrange.mousePressed(orangeButtonPressed);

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
    colorYellow.style("bottom", "120px");
    colorYellow.style("right", "50px");
    colorYellow.mousePressed(yellowButtonPressed);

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
    colorGreen.style("bottom", "65px");
    colorGreen.style("right", "20px");
    colorGreen.mousePressed(greenButtonPressed);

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
    colorBlue.style("bottom", "10px");
    colorBlue.style("right", "50px");
    colorBlue.mousePressed(blueButtonPressed);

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
    colorPurple.style("bottom", "10px");
    colorPurple.style("right", "110px");
    colorPurple.mousePressed(purpleButtonPressed);

    eraser = createButton('');
     // give the button a parent div
    eraser.parent("sketch-holder");
    eraser.style('background-color', '#ffffff');
    eraser.style("position", "absolute");
    // Makes it circular
    eraser.style('border-radius', '50%');
    // Size and placement
    eraser.style('width', '60px');
    eraser.style('height', '60px');
    eraser.style("bottom", "60px");
    eraser.style("right", "75px");
    eraser.mousePressed(eraserButtonPressed);

    backButton = createButton('Back');
    // give the button a parent div
    backButton.parent("sketch-holder");
    backButton.style('background-color', '#ffffff');
    backButton.style("position", "absolute");
    // Size and placement
    backButton.style('width', '60px');
    backButton.style('height', '30px');
    backButton.style("top", "30px");
    backButton.style("left", "30px");


}
function draw(){
  background(58, 50, 56)

//lighting
  ambientLight(50);
  lights();

// Cursor paintbrush shape
  let x = mouseX - width / 2;
  let y = mouseY - height / 2;
  push();
   fill(123, 88, 75);
    noStroke();
    translate(x, y, 0);
    rotate(45,45,0)
    cylinder(mouseX,mouseY,40)
  pop();

  //  Key for movement control constrained to right mouse
    // Movement Keys
    if(keyIsPressed){
      if(key == "w"){
        modelXR++;
      } else if (key == "s"){
        modelXR--;
      } else if (key == "a"){
        modelYR++;
      } else if (key == "d"){
        modelYR--;
      } else if (key == "q"){
        modelSize++;
      } else if (key == "e"){
        modelSize--;
      } else if (key == "-"){
        brushSize--;
      } else if (key == "="){
        brushSize++;
      }

    }

 //  Key for painting the model
  if (mouseIsPressed) {
    //draw stuff
    let u = constrain(mouseX / width, 0, 1);
    let v = constrain(1-mouseY / height, 0, 1);

    // Flip v if your model's texture appears upside down
    let px = u * paintLayer.width;
    let py = v * paintLayer.height;

    if (colorChoice == 10){
    paintLayer.fill(230, 138, 117);
    } else if (colorChoice == 20){
      paintLayer.fill(249, 173, 119);
    }else if (colorChoice == 30){
      paintLayer.fill(249, 243, 159);
    }else if (colorChoice == 40){
      paintLayer.fill(202, 229, 138);
    }else if (colorChoice == 50){
      paintLayer.fill(125, 202, 222);
    }else if (colorChoice == 60){
      paintLayer.fill(199, 148, 186);
    }else if (colorChoice == 100){
      paintLayer.fill(255);
    }
    paintLayer.circle(px, py, brushSize);
  }
  //call a model
  Crab()
  }


function Crab(){
push();
  noStroke()
  scale(modelSize);
  rotateX(modelXR)
  rotateY(modelYR)
  rotateZ(modelZR)
  texture(paintLayer);
  model(oilDrum);
pop();
}

function redButtonPressed(){
  colorChoice = 10
}

function orangeButtonPressed(){
  colorChoice = 20
}

function yellowButtonPressed(){
  colorChoice = 30
}

function greenButtonPressed(){
  colorChoice = 40
}

function blueButtonPressed(){
  colorChoice = 50
}

function purpleButtonPressed(){
  colorChoice = 60
}

function eraserButtonPressed(){
  colorChoice = 100
}
