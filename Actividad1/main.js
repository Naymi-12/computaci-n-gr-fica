
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const PoliVertices = [
    { x: 80,  y: 0 },
    { x: 50,  y: 63 },
    { x: -18, y: 78 },
    { x: -72, y: 35 },
    { x: -72, y: -35 },
    { x: -18, y: -78 },
    { x: 50,  y: -63 }
]; 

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

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawpolygon(PoliVertices);
    requestAnimationFrame(animate);
}

animate();