const c = document.getElementById('playground');
const ctx = c.getContext('2d');
ctx.fillStyle = "ff0000";
c.addEventListener('click', function(e) {console.log(e);});
)
c.addEventListener("click", e => {
    const rect = c.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctx.beginPath();
    ctx.arc(x, y, RADIUS, 0, 2 * Math.PI);
    ctx.fill();
});