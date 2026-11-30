//Grace Granger Final Project for Creative Code

//define 3D model variable
let oilDrum;
let UILayer

async function setup(){
  createCanvas(1000,800, WEBGL);
  //load the 3D
oilDrum = await loadModel('./Assets/OilDrum2.obj');
UILayer = createGraphics(1000,800)
}
function draw(){
  background(247, 235, 232)

  ambientLight(150);
  directionalLight(255, 255, 255, 0, -.5, -1);
  Crab()
}

function Crab(){
push();
  noStroke()
  scale(20);
  model(oilDrum);
  orbitControl();
pop();

UILayer.clear();
UILayer.noStroke();
UILayer.fill(219,182, 143)
UILayer.ellipse(900,700,200,100)

push();
resetMatrix();
image(UILayer,0,0)
pop();
}
