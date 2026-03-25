let anim2;

function initCollision(N, canvasId){

    cancelAnimationFrame(anim2);

    const canvas=document.getElementById(canvasId);
    const ctx=canvas.getContext("2d");

    const w=canvas.width;
    const h=canvas.height;

    let circles=[];

    function randomColor(){
        return `hsl(${Math.random()*360},70%,80%)`;
    }

    for(let i=0;i<N;i++){
        circles.push({
            x: Math.random()*w,
            y: Math.random()*h,
            r:15,
            dx:(Math.random()*2-1)*0.8,
            dy:(Math.random()*2-1)*0.8,
            base: randomColor(),
            color:"",
            id:i+1
        });
    }

    function draw(c){
        ctx.beginPath();
        ctx.arc(c.x,c.y,c.r,0,Math.PI*2);

        ctx.fillStyle=c.color;
        ctx.fill();

        ctx.fillStyle="#333";
        ctx.textAlign="center";
        ctx.textBaseline="middle";
        ctx.fillText(c.id,c.x,c.y);
    }

    function animate(){
        anim2=requestAnimationFrame(animate);
        ctx.clearRect(0,0,w,h);

        circles.forEach(c=>c.color=c.base);

        for(let i=0;i<circles.length;i++){
            for(let j=i+1;j<circles.length;j++){
                let dx=circles[j].x-circles[i].x;
                let dy=circles[j].y-circles[i].y;
                let dist=Math.sqrt(dx*dx+dy*dy);

                if(dist <= circles[i].r + circles[j].r){
                    circles[i].color="#ffd6e0";
                    circles[j].color="#ffd6e0";
                }
            }
        }

        circles.forEach(c=>{
            if(c.x+c.r>w||c.x-c.r<0) c.dx*=-1;
            if(c.y+c.r>h||c.y-c.r<0) c.dy*=-1;

            c.x+=c.dx;
            c.y+=c.dy;

            draw(c);
        });
    }

    animate();
}