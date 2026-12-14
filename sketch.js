//Grace Granger Final Project for Creative Code

//define 3D model variable
let redCrab;
let seaSnail;
let redFish;
let coloringBall;
let coloringBox;
let coloringCone;
let currentModel = null;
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
  //loading 3D models
redCrab = await loadModel('./Assets/Paint_Crab.obj');
seaSnail = await loadModel ('./Assets/Paint_Snail.obj');
redFish = await loadModel ('./Assets/Paint_Fish.obj');
coloringBall = await loadModel ('./Assets/Paint_Ball.obj');
coloringBox = await loadModel ('./Assets/Paint_Box.obj');
coloringCone = await loadModel ('./Assets/Paint_Cone.obj');
angleMode(DEGREES)

//Paintable textures that user sees
paintLayer = createGraphics(200,200);
paintLayer.background(255);
paintLayer.noStroke();
currentModel = null

//Artist Statement Button
statementButton = createButton('Artist Statement');
  statementButton.parent("sketch-holder");
  statementButton.style("font-family","Chicle")
  statementButton.style('font-size','50px')
  statementButton.parent("sketch-holder");
  statementButton.style('background-color','#ffffff')
  statementButton.style("position", "absolute");
  statementButton.style('border-radius', '10%');
  statementButton.style('width','300px');
  statementButton.style('height','100px');
  statementButton.style("bottom","25px");
  statementButton.style("left","50px");
  statementButton.mousePressed(artistStatement);

//Buttons to select a model
snailButton = createButton('Snail');
  snailButton.parent("sketch-holder");
  snailButton.style("font-family","Chicle")
  snailButton.style('font-size','50px')
  snailButton.parent("sketch-holder");
  snailButton.style('background-color','#ffffff')
  snailButton.style("position", "absolute");
  snailButton.style('border-radius', '10%');
  snailButton.style('width','150px');
  snailButton.style('height','150px');
  snailButton.style("top","50px");
  snailButton.style("right","50px");
  snailButton.mousePressed(Snail);

crabButton = createButton('Crab');
  crabButton.parent("sketch-holder");
  crabButton.style("font-family","Chicle")
  crabButton.style('font-size','50px')
  crabButton.parent("sketch-holder");
  crabButton.style('background-color','#ffffff')
  crabButton.style("position", "absolute");
  crabButton.style('border-radius', '10%');
  crabButton.style('width','150px');
  crabButton.style('height','150px');
  crabButton.style("top","250px");
  crabButton.style("right","50px");
  crabButton.mousePressed(Crab);

fishButton = createButton('Fish');
  fishButton.parent("sketch-holder");
  fishButton.style("font-family","Chicle")
  fishButton.style('font-size','50px')
  fishButton.parent("sketch-holder");
  fishButton.style('background-color','#ffffff')
  fishButton.style("position", "absolute");
  fishButton.style('border-radius', '10%');
  fishButton.style('width','150px');
  fishButton.style('height','150px');
  fishButton.style("top","450px");
  fishButton.style("right","50px");
  fishButton.mousePressed(Fish);

sphereButton = createButton('Ball');
  sphereButton.parent("sketch-holder");
  sphereButton.style("font-family","Chicle")
  sphereButton.style('font-size','50px')
  sphereButton.parent("sketch-holder");
  sphereButton.style('background-color','#ffffff')
  sphereButton.style("position", "absolute");
  sphereButton.style('border-radius', '10%');
  sphereButton.style('width','150px');
  sphereButton.style('height','150px');
  sphereButton.style("top","450px");
  sphereButton.style("left","50px");
  sphereButton.mousePressed(ballModel);

boxButton = createButton('Box');
  boxButton.parent("sketch-holder");
  boxButton.style("font-family","Chicle")
  boxButton.style('font-size','50px')
  boxButton.parent("sketch-holder");
  boxButton.style('background-color','#ffffff')
  boxButton.style("position", "absolute");
  boxButton.style('border-radius', '10%');
  boxButton.style('width','150px');
  boxButton.style('height','150px');
  boxButton.style("top","250px");
  boxButton.style("left","50px");
  boxButton.mousePressed(boxModel);

coneButton = createButton('Cone');
  coneButton.parent("sketch-holder");
  coneButton.style("font-family","Chicle")
  coneButton.style('font-size','50px')
  coneButton.parent("sketch-holder");
  coneButton.style('background-color','#ffffff')
  coneButton.style("position", "absolute");
  coneButton.style('border-radius', '10%');
  coneButton.style('width','150px');
  coneButton.style('height','150px');
  coneButton.style("top","50px");
  coneButton.style("left","50px");
  coneButton.mousePressed(coneModel);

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
        if (brushSize == 1){
          brushSize = 1
        } else{
          brushSize--;
        }
      } else if (key == "="){
        if (brushSize == 40){
          brushSize = 40
        } else{
          brushSize++;
        }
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

  if (currentModel !== null) {
    push();
      noStroke();
      scale(modelSize);
      rotateX(180 + modelXR);
      rotateY(modelYR);
      rotateZ(modelZR);
      texture(paintLayer);
      model(currentModel);
    pop();
  }

  }


function Crab(){
push();
  currentModel = redCrab
  noStroke()
  scale(modelSize);
  rotateX(180);
  rotateX(modelXR);
  rotateY(modelYR);
  rotateZ(modelZR);
  texture(paintLayer);
  model(redCrab);
  returnButton();
  imageSave();
  snailButton.remove();
  crabButton.remove();
  fishButton.remove();
  sphereButton.remove();
  boxButton.remove();
  coneButton.remove();
  statementButton.remove();
pop();
}

function Fish(){
push();
  currentModel = redFish
  noStroke()
  scale(modelSize);
  rotateZ(180);
  rotateX(modelXR);
  rotateY(modelYR);
  rotateZ(modelZR);
  fill(255);
  texture(paintLayer);
  model(redFish);
  returnButton();
  imageSave();
  snailButton.remove();
  crabButton.remove();
  fishButton.remove();
  sphereButton.remove();
  boxButton.remove();
  coneButton.remove();
  statementButton.remove();
pop();
}

function Snail(){
push();
  currentModel = seaSnail
  noStroke()
  scale(modelSize);
  rotateX(180)
  rotateX(modelXR);
  rotateY(modelYR);
  rotateZ(modelZR);
  fill(255);
  texture(paintLayer);
  model(seaSnail);
  returnButton();
  imageSave();
  snailButton.remove();
  crabButton.remove();
  fishButton.remove();
  sphereButton.remove();
  boxButton.remove();
  coneButton.remove();
  statementButton.remove();
pop();
}

function ballModel(){
push();
  currentModel = coloringBall
  noStroke()
  rotateX(modelXR);
  rotateY(modelYR);
  rotateZ(modelZR);
  fill(255);
  texture(paintLayer);
  model(coloringBall)
  returnButton();
  imageSave();
  snailButton.remove();
  crabButton.remove();
  fishButton.remove();
  sphereButton.remove();
  boxButton.remove();
  coneButton.remove();
  statementButton.remove();
pop();
}

function boxModel(){
push();
  currentModel = coloringBox
  noStroke()
  rotateX(modelXR);
  rotateY(modelYR);
  rotateZ(modelZR);
  fill(255);
  texture(paintLayer);
  model(coloringBox)
  returnButton();
  imageSave();
  snailButton.remove();
  crabButton.remove();
  fishButton.remove();
  sphereButton.remove();
  boxButton.remove();
  coneButton.remove();
  statementButton.remove();
pop();
}

function coneModel(){
push();
  currentModel = coloringCone
  noStroke()
  rotateX(modelXR);
  rotateY(modelYR);
  rotateZ(modelZR);
  fill(255);
  texture(paintLayer);
  model(coloringBox)
  returnButton();
  imageSave();
  snailButton.remove();
  crabButton.remove();
  fishButton.remove();
  sphereButton.remove();
  boxButton.remove();
  coneButton.remove();
  statementButton.remove();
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

function returnButton(){
  backButton = createButton('Back');
    // give the button a parent div
    backButton.parent("sketch-holder");
    backButton.style("font-family","Chicle")
    backButton.style('font-size','20px')
    backButton.style('background-color', '#ffffff');
    backButton.style("position", "absolute");
    backButton.style('border-radius', '10%');
    // Size and placement
    backButton.style('width', '60px');
    backButton.style('height', '30px');
    backButton.style("top", "30px");
    backButton.style("left", "30px");
    backButton.mousePressed(setup);
}

function artistStatement(){
push();
  returnButton();
  snailButton.remove();
  crabButton.remove();
  fishButton.remove();
  sphereButton.remove();
  boxButton.remove();
  coneButton.remove();
  statementButton.remove();
pop();

  background(0,0,0,0.1);
}

function imageSave(){
  // Save Function
saveButton = createButton('Save Image')
  saveButton.parent("sketch-holder");
  saveButton.style("font-family","Chicle")
  saveButton.style('font-size','20px')
  saveButton.parent("sketch-holder");
  saveButton.style('background-color','#ffffff')
  saveButton.style("position", "absolute");
  saveButton.style('border-radius', '10%');
  saveButton.style('width','100px');
  saveButton.style('height','30px');
  saveButton.style("top","30px");
  saveButton.style("left","100px");
  saveButton.mousePressed(saveSketch);
}

function saveSketch(){
  saveCanvas('My_Pet','png')
}

function modelNull(){
  //Sets current model back to null to remove models when navigating
  currentModel = null
}