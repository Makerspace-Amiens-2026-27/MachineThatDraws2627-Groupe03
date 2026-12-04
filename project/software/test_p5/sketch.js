// Les fonctions de p5.plotSvg (beginRecordSvg, endRecordSvg, setSvg...) sont
// globales : la librairie est chargée par index.html, pas besoin d'import.

let img;

async function setup() {
  createCanvas(windowWidth, windowHeight);
  //noLoop(); // dessin statique : draw() n'est appelé qu'une fois

  // Échelle du SVG : 1 px du canvas = 1 mm sur le papier
  setSvgResolutionDPCM(10);
  setSvgDocumentSize(width, height);
  background(0);
  img = loadImage('image_test/cat-7094808_1280.jpg', success, error);
}

function success(){
  console.log('image chargée');
}

function error(){
  console.log('image non chargée');
}

async function draw() {
  
  background(255); // fond affiché à l'écran uniquement, non exporté
  //noFill(); // un plotter ne trace que des contours
  //circle(200, 200, 100); // centre (200, 200), diamètre 100
  
  image(img, 0, 0, img.width * 0.5, img.height * 0.5);
}

// Touche S : exporte le dessin en SVG
function keyPressed() {
  if (key === "s" || key === "S") {
    beginRecordSvg("dessin.svg");
    draw();
    endRecordSvg();
  }
}
