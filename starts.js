const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

function resize(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resize();

window.addEventListener("resize",resize);

const stars=[];

for(let i=0;i<350;i++){

    stars.push({

        x:Math.random()*canvas.width,

        y:Math.random()*canvas.height,

        r:Math.random()*2,

        alpha:Math.random(),

        speed:0.002+Math.random()*0.01

    });

}

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    for(const s of stars){

        s.alpha+=s.speed;

        if(s.alpha>1){

            s.speed*=-1;

        }

        if(s.alpha<0.2){

            s.speed*=-1;

        }

        ctx.beginPath();

        ctx.arc(s.x,s.y,s.r,0,Math.PI*2);

        ctx.fillStyle=`rgba(255,255,255,${s.alpha})`;

        ctx.fill();

    }

    requestAnimationFrame(animate);

}

animate();