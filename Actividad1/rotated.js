/*2. estrella (rotacion):*/

const canvas =document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const PoliVertices = [
    { x: 0, y: -60 },
    { x: 20, y: -20 },
    { x: 60, y: -20 },
    { x: 30, y: 10 },
    { x: 40, y: 60 },
    { x: 0, y: 30 },
    { x: -40, y: 60 },
    { x: -30, y: 10 },
    { x: -60, y: -20 },
    { x: -20, y: -20 }
];


function rotatePoint(point, angle){
    return {  
       x: point.x * Math.cos(angle) - point.y * Math.sin(angle),
       y: point.x * Math.sin(angle) + point.y * Math.cos(angle)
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

let angle = 0;

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let transformedVertices = [];

    PoliVertices.forEach(vertex => {

      
        let rotated = rotatePoint(vertex, angle);
        

        transformedVertices.push(rotated);
    });

    drawpolygon(transformedVertices);


    angle += 0.02;

    requestAnimationFrame(animate);
}
animate();


