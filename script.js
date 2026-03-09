const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 800;
canvas.height = 500;

let drawing = false;

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");
const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");

ctx.lineCap = "round";

canvas.addEventListener("mousedown", startDraw);
canvas.addEventListener("mouseup", stopDraw);
canvas.addEventListener("mouseout", stopDraw);
canvas.addEventListener("mousemove", draw);

function startDraw(e){
drawing = true;
ctx.beginPath();
ctx.moveTo(e.offsetX, e.offsetY);
}

function stopDraw(){
drawing = false;
}

function draw(e){
if(!drawing) return;

ctx.strokeStyle = colorPicker.value;
ctx.lineWidth = brushSize.value;

ctx.lineTo(e.offsetX, e.offsetY);
ctx.stroke();
}

clearBtn.addEventListener("click", () => {
ctx.clearRect(0,0,canvas.width,canvas.height);
});

saveBtn.addEventListener("click", () => {

const link = document.createElement("a");
link.download = "doodledash.png";
link.href = canvas.toDataURL();
link.click();

});