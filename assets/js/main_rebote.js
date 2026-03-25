let anim3;

function initBounce(N, canvasId){

    cancelAnimationFrame(anim3);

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
        anim3=requestAnimationFrame(animate);
        ctx.clearRect(0,0,w,h);

        circles.forEach(c=>c.color=c.base);

        for(let i=0;i<circles.length;i++){
            for(let j=i+1;j<circles.length;j++){

                let c1=circles[i];
                let c2=circles[j];

                let dx=c2.x-c1.x;
                let dy=c2.y-c1.y;
                let dist=Math.sqrt(dx*dx+dy*dy);

                if(dist <= c1.r + c2.r){

                    let overlap=(c1.r+c2.r)-dist;
                    let nx=dx/dist;
                    let ny=dy/dist;

                    c1.x-=overlap*nx/2;
                    c1.y-=overlap*ny/2;

                    c2.x+=overlap*nx/2;
                    c2.y+=overlap*ny/2;

                    let dvx=c1.dx-c2.dx;
                    let dvy=c1.dy-c2.dy;
                    let impact=dvx*nx+dvy*ny;

                    if(impact>0) continue;

                    c1.dx-=impact*nx;
                    c1.dy-=impact*ny;

                    c2.dx+=impact*nx;
                    c2.dy+=impact*ny;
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