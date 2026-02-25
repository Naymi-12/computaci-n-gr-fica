
const canvas =document.getElementById("canvas");
const ctx = canvas.getContext("2d");
//Triàngulo
/*const x1 = -50, y1 = -50; 
const x2 = 50, y2 = -50;
const x3 = 0, y3 = 50;

const centroX = canvas.width / 2;
const centroY = canvas.height / 2;

ctx.beginPath();
ctx.strokestyle = "RED";
ctx.linewidth = 2;


ctx.moveTo(centroX + x1, centroY + y1);
ctx.lineTo(centroX + x2, centroY + y2);
ctx.lineTo(centroX + x3, centroY + y3);
ctx.lineTo(centroX + x1, centroY + y1);
ctx.stroke();*/

 //Polígono
 
const PoliVertices=[ 
    {x:-50, y:-50},
    {x:50, y:-50},
    {x:80, y:50},
    {x:0, y:80},
    {x:-80, y:50}
]


function translatePoint(point,tx,ty){
 return{ 
    x:point.x+tx,
    y:point.y+ty,
 };

}

function rotatePoint(point,angle){
 return{ 
    x:point.x*Math.cos(angle)-point.y*Math.sin(angle),
    y:point.x*Math.sin(angle)-point.y*Math.cos(angle)
 };

}

function scalePoint(point,sx,sy){
 return{ 
    x:point.x*sx,
    y:point.y*sy
 };
 }


function drawPolygon (vertices) {
   ctx.beginPath();
   ctx.moveTo(vertices[0].x, vertices[0].y );

   for(let i=1; i< vertices.length; i++){
      ctx.lineTo(vertices[i].x, vertices[i].y);
   }
    
   ctx.closePath();
   ctx.strokeStyle="black";
   ctx.lineWidth=2;
   ctx.stroke();

   vertices.forEach(v=>{
      ctx.fillStyle="red";
      ctx.fillRect(v.x-3, v.y-3, 6, 6);
   });
 }

 let angle=0;
 let scaleFactor=1;
 let growing=true;
 let posX=400;
 let posY=250;

 function animate(){
   ctx.clearRect(0,0, canvas.width, canvas.height);
   let transformedVertices=[];

   PoliVertices.forEach(vertex => {
      let scaled= scalePoint(vertex, scaleFactor, scaleFactor);
      let rotated= rotatePoint(scaled, angle);
      let translated= translatePoint(rotated, posX,  posY);

      transformedVertices.push(translated);

   });
    drawPolygon(transformedVertices);

    angle +=0.02;

    if(growing){
      scaleFactor += 0.01;
      if(scaleFactor>1.5) growing=false;
    } else{
      scaleFactor-=0.01;
      if(scaleFactor<0.5) growing= true;
    }
    requestAnimationFrame(animate);
 }
 animate();