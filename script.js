const canvas = document.getElementById('galaxia');
const ctx = canvas.getContext('2d');
let w,h,stars=[],comets=[],meteors=[];

function resize(){
  w=canvas.width=innerWidth;
  h=canvas.height=innerHeight;
  stars = Array.from({length:400},()=>({
    x:Math.random()*w,
    y:Math.random()*h,
    r:Math.random()*2.5,
    twinkle:Math.random()*100,
    color:Math.random()>0.9?
      `rgba(255,200,255,${0.3+Math.random()*0.7})`:
      `rgba(255,255,255,${0.3+Math.random()*0.7})`
  }));
}
resize();
window.addEventListener('resize',resize);

function drawNebula(){
  const gradient = ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
  gradient.addColorStop(0,'rgba(80,20,120,0.1)');
  gradient.addColorStop(0.5,'rgba(40,10,80,0.05)');
  gradient.addColorStop(1,'rgba(10,5,30,0)');
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,w,h);
}

function animate(){
  ctx.fillStyle='rgba(5,0,20,0.2)';
  ctx.fillRect(0,0,w,h);
  drawNebula();
  for(let s of stars){
    s.twinkle+=0.05;
    let alpha=0.5+Math.sin(s.twinkle)*0.5;
    ctx.beginPath();
    ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fillStyle=`rgba(255,255,255,${alpha})`;
    ctx.fill();
  }
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);

/* --- FOTOS ORBITANDO RESPONSIVAS --- */
const photos=document.querySelectorAll('.photo');
let start=performance.now();
function orbit(t){
  const time=(t-start)/1000;
  const cx=innerWidth/2, cy=innerHeight/2;
  const scale=Math.min(innerWidth,innerHeight)/800; // ajusta radios según pantalla
  photos.forEach((p,i)=>{
    const base=parseFloat(p.dataset.radius);
    const r=base*scale;
    const s=parseFloat(p.dataset.speed);
    const x=cx+Math.cos(time*s+i)*r;
    const y=cy+Math.sin(time*s+i)*r*0.6;
    p.style.left=`${x}px`;
    p.style.top=`${y}px`;
  });
  requestAnimationFrame(orbit);
}
requestAnimationFrame(orbit);

/* --- CARTA --- */
const letter=document.getElementById('letter');
const card=document.getElementById('card');
const letterPaper=document.getElementById('letterPaper');
const letterMessage=document.getElementById('letterMessage');
const closeLetter=document.getElementById('closeLetter');
let currentPhrase="";
photos.forEach(p=>{
  p.addEventListener('click',()=>{
    currentPhrase=p.querySelector('img').dataset.phrase;
    letter.classList.add('open');
  });
});
card.addEventListener('click',()=>{
  letterMessage.textContent=currentPhrase;
  letterPaper.classList.add('open');
});
closeLetter.addEventListener('click',()=>{
  letterPaper.classList.remove('open');
  letter.classList.remove('open');
});
