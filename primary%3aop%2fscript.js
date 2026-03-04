const message="Runita, may your life be filled with happiness, success and beautiful memories. You deserve the best! 💖";

let i=0;

function typing(){
if(i<message.length){
document.getElementById("message").innerHTML+=message.charAt(i);
i++;
setTimeout(typing,40);
}
}
typing();

const envelope=document.getElementById("envelope");

envelope.onclick=function(){
envelope.classList.toggle("open");
document.getElementById("music").play();
}

const canvas=document.getElementById("stars");
const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let stars=[];

for(let i=0;i<200;i++){
stars.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
size:Math.random()*2
});
}

function drawStars(){
ctx.fillStyle="black";
ctx.fillRect(0,0,canvas.width,canvas.height);

ctx.fillStyle="white";
stars.forEach(s=>{
ctx.beginPath();
ctx.arc(s.x,s.y,s.size,0,Math.PI*2);
ctx.fill();
});

requestAnimationFrame(drawStars);
}

drawStars();

for(let i=0;i<30;i++){
let heart=document.createElement("div");
heart.className="heart";
heart.innerHTML="❤";
heart.style.left=Math.random()*100+"%";
heart.style.animationDuration=(4+Math.random()*5)+"s";
document.body.appendChild(heart);
}
