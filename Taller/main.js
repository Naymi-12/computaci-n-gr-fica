 const canvas = document.getElementById("canvas"); 
 const ctx = canvas.getContext("2d");


 //sol
function drawSun() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    ctx.beginPath();
    ctx.arc(centerX, centerY, 35, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "yellow";
    ctx.fill();

    ctx.strokeStyle = "yellow";
    ctx.stroke();
}

//planetas
 function drawPlanet(distance, radius, angle,color) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    const x = centerX + Math.cos(angle) * distance;
    const y = centerY + Math.sin(angle) * distance;

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.fill();

}

let angle1 = 0;
let angle2 = 0;
let angle3 = 0;
let angle4 = 0;
let angle5 = 0;
let angle6 = 0;
let angle7 = 0;
let angle8 = 0;


function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawSun();

    drawPlanet(70, 10, angle1, "gray");   
    drawPlanet(110, 15, angle2, "orange"); 
    drawPlanet(150, 12, angle3, "blue");   
    drawPlanet(190, 10, angle4, "red");    
    drawPlanet(240, 20, angle5, "brown");  
    drawPlanet(300, 18, angle6, "cyan"); 
    drawPlanet(350, 10, angle4, "violet"); 
    drawPlanet(400, 25, angle5, "green"); 

    angle1 += 0.02;
    angle2 += 0.015;
    angle3 += 0.012;
    angle4 += 0.01;
    angle5 += 0.008;
    angle6 += 0.005;
    angle7 += 0.03;
    angle8 += 0.2;

    requestAnimationFrame(animate);
}

animate();