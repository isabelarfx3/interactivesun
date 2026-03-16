function setup() {
  // Creates a canvas 600 pixels wide
  // and 400 pixels high.
  createCanvas(600, 400);
}

function draw() {
  //sky blue background
  background(20, 138, 201);
  //sun in top-right corner 
  fill("#FF9800"); //yellow 
  
  stroke ("#F75C91"); //orange outline
  
  strokeWeight (10); //large outline
  
circle(550, 50, 100)
  //grass on the bottom half 
  
  stroke (0); //black outline 
  
  strokeWeight (1); //outline thickness
  
  fill("green"); 
  
  rect (0, 200, 600, 200)
  
  //emojis 
  textSize(75)
  text("🌹", 100, 250) //rose
  text ("🦄", 50, 150) //unicorn
  

}