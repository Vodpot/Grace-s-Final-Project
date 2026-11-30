//Grace Granger Final Project for Creative Code

//define 3D model variable
let oilDrum;
let UILayer
let colorPicker

async function setup(){
  createCanvas(1000,800, WEBGL);
  //load the 3D
oilDrum = await loadModel('./Assets/OilDrum2.obj');
UILayer = createGraphics(1000,800)
}
function draw(){
  background(58, 50, 56)

  ambientLight(250);
  lights()
  Crab()
  keyPressed()
  }

function keyPressed(){
  if (key = '2'){
    if (mouseisPressed);{
    fill(0)
    line(pmousex,pmousey,mousex, mousey)
    }
  }else{ (key = '1');{
    orbitControl();
  }
}
}


function Crab(){
push();
  noStroke()
  scale(20);
  model(oilDrum);
pop();

push();
UILayer.clear();
UILayer.noStroke();
UILayer.fill(219,182,143)
UILayer.ellipse(900,700,200,100)

resetMatrix();
image(UILayer,0,0)
pop();
}
