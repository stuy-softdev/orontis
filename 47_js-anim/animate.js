// access canvas and buttons via DOM
const c = document.getElementById("playground");
const dotButton = document.getElementById("circle");
const stopButton = document.getElementById("stop");

// prepare to interact with canvas in 2D
const ctx = c.getContext("2d");
ctx.fillStyle = "#ff0000";

let requestID = null;
let radius = 0;
let growing = true;

const drawBorder = () => {
    ctx.save();
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, c.width - 2, c.height - 2);
    ctx.restore();
};

const drawDot = () => {
    ctx.clearRect(0, 0, c.width, c.height);
    drawBorder();

    radius += growing ? 1 : -1; //use of ternary operator

    if (radius >= c.width / 2) {
        growing = false;
    } else if (radius <= 0) {
        growing = true;
    }

    ctx.beginPath();
    ctx.arc(c.width / 2, c.height / 2, radius, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.fill();

    requestID = window.requestAnimationFrame(drawDot);
};

const stopIt = () => {
    if (requestID !== null) {
        window.cancelAnimationFrame(requestID);
        requestID = null;
    }
};

dotButton.addEventListener("click", () => {
    if (requestID === null) {
        drawDot()
    }
});

stopButton.addEventListener("click", stopIt);

/* clickdraw.js

c.addEventListener("click",
    function(e) {
        const rect = c.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        ctx.beginPath();
        ctx.arc(x, y, 25, 0, 2 * Math.PI);
        ctx.fill();
        //console.log(e);
    }
);

*/
