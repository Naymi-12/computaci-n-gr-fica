/*escalamiento:*/
import * as THREE from 'https://unpkg.com/three@0.158.0/build/three.module.js';


const canvas =document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const PoliVertices = [
    { x: -80, y: -40 },
    { x: 80, y: -40 },
    { x: 150, y: 40 },
    { x: -150, y: 40 }
];



function ScalePoint(point,  sx, sy){
    return {  
       x: point.x * sx,
       y: point.y * sy
    };
}



function drawpolygon(vertices){

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    ctx.beginPath();
    ctx.moveTo(
        vertices[0].x + centerX,
        vertices[0].y + centerY
    );

    for (let i = 1; i < vertices.length; i++){
        ctx.lineTo(
            vertices[i].x + centerX,
            vertices[i].y + centerY
        );
    }

    ctx.closePath();
    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;
    ctx.stroke();

    vertices.forEach(v=>{
      ctx.fillStyle="black";
      ctx.fillRect(v.x+centerX-3, v.y+centerY-3, 6, 6);
   });

}



let scaleFactor = 1;
let growing = 0;


function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let transformedVertices = [];

    PoliVertices.forEach(vertex => {

        let scaled = ScalePoint(vertex, scaleFactor, scaleFactor);
    

        transformedVertices.push(scaled);
    });

    drawpolygon(transformedVertices);



    if (growing) {
        scaleFactor += 0.01;
        if (scaleFactor > 1.5) growing = false;
    } else {
        scaleFactor -= 0.01;
        if (scaleFactor < 0.5) growing = true;
    }

    requestAnimationFrame(animate);
}
animate();


