const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function drawCircle() {

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    ctx.beginPath();

    //             x, y, radio, inicio, fin
    ctx.arc(centerX, centerY, 80, 0, Math.PI * 2);

    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;
    ctx.stroke();
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawCircle();

    requestAnimationFrame(animate);
}

animate();

/*//rotated

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let scaleFactor = 1;
let growing = true;

function drawCircle() {

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    ctx.beginPath();

        // radio escalado
    const radius = 80 * scaleFactor;

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);

    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;
    ctx.stroke();
}



function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

     if (growing) {
        scaleFactor += 0.01;
        if (scaleFactor > 2) growing = false;
    } else {
        scaleFactor -= 0.01;
        if (scaleFactor < 0.5) growing = true;
    }

    drawCircle();

    requestAnimationFrame(animate);
}

animate()

//translated

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let posX = 0;
let posY = 0;

function drawCircle() {

    const centerX = canvas.width / 2+ posX;
    const centerY = canvas.height / 2+posY;

    ctx.beginPath();

    //             x, y, radio, inicio, fin
    ctx.arc(centerX, centerY, 80, 0, Math.PI * 2);

    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;
    ctx.stroke();
}


function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    posY +=0.5;
    drawCircle();
    
    requestAnimationFrame(animate);
}

animate();*/
