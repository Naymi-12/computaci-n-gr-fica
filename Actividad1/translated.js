/*. traslacion*/
const canvas =document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const PoliVertices = [
    { x: 0, y: -70 },
    { x: 70, y: 0 },
    { x: 0, y: 70 },
    { x: -70, y: 0 }
];

function translatePoint(point, tx, ty){
    return {  
       x: point.x + tx,
       y: point.y + ty
    };
}

function drawpolygon(vertices){
    ctx.beginPath();
    ctx.moveTo(vertices[0].x, vertices[0].y);

    for (let i = 1; i < vertices.length; i++){
        ctx.lineTo(vertices[i].x, vertices[i].y);
    }

    ctx.closePath();
    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;
    ctx.stroke();

    vertices.forEach(v => {
    ctx.fillStyle = "black";
    ctx.fillRect(v.x - 3, v.y -3, 6, 6);
    });
}

let posX = 400;
let posY = 250;

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

     let transformedVertices = [];

    PoliVertices.forEach(vertex => {
        
        let translated = translatePoint(vertex, posX, posY);

        transformedVertices.push(translated);
    });

    drawpolygon(transformedVertices);
    posY +=0.5;

    requestAnimationFrame(animate);
}
animate();