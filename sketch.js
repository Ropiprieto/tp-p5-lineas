
function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(255);
  noStroke()
  /*Primer rectangulo: naranja*/
  fill(204, 88, 3)
  rect(0,0,width,height/5)
/*Segundo rectangulo: amarillo */
  fill(243,182,31)
  rect(0,height/5,width, height/5)
/*Tercer rectangulo: verde */
  fill(162, 159, 21)
  rect(0,height/2.5,width, height/5)
  /*Cuarto rectangulo: bordo */
  fill(81, 13, 10)
  rect(0,height/1.67,width, height/5)
  /*Quinto rectangulo: azul */
  fill(78, 89, 140)
  rect(0,height/1.252,width, height/4.8)
/*Línea amarilla sobre rectangulo naranja*/
strokeWeight(100)
strokeCap(ROUND)
stroke(243,182,31)
line(width/23, height/10, width/2.1, height/10)
/*Línea azul sobre rectangulo naranja*/
stroke(78, 89, 140)
line(width/1.05, height/10, width/1.3, height/10)
/*Línea azul sobre rectangulo amarillo*/
stroke(78, 89, 140)
line(width/23, height/3.3, width/5, height/3.3)
/*Línea verde sobre rectangulo amarillo*/
stroke(162, 159, 21)
line(width/1.05, height/3.3, width/2, height/3.3)
/*Línea naranja sobre rectangulo verde*/
stroke(204, 88, 3)
line(width/23, height/2, width/2.5, height/2)
/*Línea bordo sobre rectangulo verde*/
stroke(81, 13, 10)
line(width/1.05, height/2, width/1.8, height/2)
/*Línea verde sobre rectangulo bordo*/
stroke(162, 159, 21)
line(width/23, height/1.43, width/4, height/1.43)
/*Línea naranja sobre rectangulo bordo*/
stroke(204, 88, 3)
line(width/1.05, height/1.43, width/2.4, height/1.43)
/*Línea bordo sobre rectangulo azul*/
stroke(81, 13, 10)
line(width/23, height/1.11, width/3, height/1.11)
/*Línea amarilla sobre rectangulo azul*/
stroke(243,182,31)
line(width/1.05, height/1.11, width/1.5, height/1.11)
/*circulo verde sobre linea amarila sobre rectangulo naranja */
noStroke()
fill(162, 159, 21)
circle(width/4, height/10, 100)
/*circulo bordo sobre linea azul sobre rectangulo naranja */
fill(81, 13, 10)
circle(width/1.2, height/10, 100)
/*circulo naranja sobre linea azul sobre rectangulo amarillo */
fill(204, 88, 3)
circle(width/10, height/3.3, 100)
/*circulo azul sobre linea verde sobre rectangulo amarillo */
fill(78, 89, 140)
circle(width/1.8, height/3.3, 100)
/*circulo bordo sobre linea naranja sobre rectangulo verde */
fill(81, 13, 10)
circle(width/3, height/2, 100)
/*circulo amarillo sobre linea bordo sobre rectangulo verde */
fill(243,182,31)
circle(width/1.4, height/2, 100)
/*circulo amarillo sobre linea verde sobre rectangulo bordo */
fill(243,182,31)
circle(width/6, height/1.43, 100)
/*circulo verde sobre linea naranja sobre rectangulo bordo */
fill(162, 159, 21)
circle(width/1.14, height/1.43, 100)
/*circulo azul sobre linea bordo sobre rectangulo azul*/
fill(78, 89, 140)
circle(width/3.4, height/1.11, 100)
/*circulo naranja sobre linea amarilla sobre rectangulo azul*/
fill(204, 88, 3)
circle(width/1.3, height/1.11, 100)
}


