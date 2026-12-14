const $=id=>document.getElementById(id);
const GH='https://github.com/agmethsmith-prog';
const PROY=[
  {t:'myfirstwebside',d:'Ejercicios de Bootstrap de la primera clase y 3 ejercicios adicionales.',u:'https://agmethsmith-prog.github.io/myfirstwebsite/'},
  {t:'Second-Webside-',d:'Primer trabajo de maquetación con Bootstrap y Flexbox, adaptable a los breakpoints.',u:'https://agmethsmith-prog.github.io/Second-Websid-agmeth/'},
  {t:'My-Third-Webside',d:'Tercer sitio web.',u:'https://agmethsmith-prog.github.io/My-Third-Webside-/'},
  {t:'Mi GitHub',d:'Todos mis repositorios.',u:'https://github.com/agmethsmith-prog'},
  {t:'Css-facil-actualizado-',d:'Versión actualizada del proyecto CSS Fácil (Bootstrap).',u:'https://agmethsmith-prog.github.io/css-facil-actualizado-/'},
  {n:6,c:'img/tomo-6.jpg',t:'Css-facil',d:'Proyecto CSS Fácil.',u:'https://agmethsmith-prog.github.io/Css-facil/'},
  {n:7,c:'img/tomo-7.jpg',t:'Pseudo-clases-css',d:'Ejemplos de las pseudo-clases de CSS.',u:'https://agmethsmith-prog.github.io/css_pseudoclases-/'},
  {n:8,c:'img/tomo-8.jpg',t:'investigacion',d:'Desarrollo guiado por especificaciones. Abre el PDF.',u:'INVESTIGACION.pdf'}
];
const COV=["img/tomo-1.jpg", "img/tomo-2.jpg", "img/tomo-3.jpg", "img/tomo-4.jpg", "img/tomo-5.jpg"];
const shelf=$('shelf');
PROY.forEach((p,i)=>{
  const it=document.createElement('div');it.className='item';
  const a=document.createElement(p.u?'a':'div');
  a.className='vol'+(p.u?' hot':' lock');
  if(p.u){a.href=p.u;a.target='_blank';a.rel='noopener';a.title='Abrir '+p.t}
  a.style.animationDelay=(i*0.1)+'s';
  const n=p.n||i+1;a.innerHTML='<img src="'+(p.c||COV[i])+'" alt="Tomo '+n+'"><em>Tomo '+n+'</em>';
  a.addEventListener('mousemove',e=>{const r=a.getBoundingClientRect();a.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*20+'deg');a.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*20+'deg')});
  a.addEventListener('mouseleave',()=>{a.style.setProperty('--rx','0deg');a.style.setProperty('--ry','0deg')});
  const c=document.createElement('div');c.className='cap';
  c.innerHTML='<b></b><span></span>';c.firstChild.textContent=p.t;c.lastChild.textContent=p.d;
  it.append(a,c);shelf.appendChild(it);
});

let ac;function sfx(d,f){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const n=ac.sampleRate*d,b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=ac.createBufferSource();s.buffer=b;const fl=ac.createBiquadFilter();fl.type='bandpass';fl.frequency.value=f;const g=ac.createGain();g.gain.value=.3;s.connect(fl);fl.connect(g);g.connect(ac.destination);s.start()}catch(e){}}

const sw=$('sword');let mx=-200,my=-200;
document.addEventListener('mousemove',e=>{
  mx=e.clientX;my=e.clientY;
  $('bgd').style.transform='scale(1.07) translate('+(.5-mx/innerWidth)*20+'px,'+(.5-my/innerHeight)*14+'px)';
  sw.style.left=mx+'px';sw.style.top=my+'px';
  sw.classList.toggle('hot',!!e.target.closest('.hot,a'));
  if(Math.random()<.35)spark(mx,my);
});
document.addEventListener('mousedown',e=>{
  if(e.button!==0)return;
  sfx(.15,5000);sw.classList.remove('cut');void sw.offsetWidth;sw.classList.add('cut');
  const s=document.createElement('div');s.className='slash';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';
  document.body.appendChild(s);setTimeout(()=>s.remove(),400);
  for(let i=0;i<10;i++)spark(e.clientX,e.clientY,true);
});

const cv=$('fx'),cx=cv.getContext('2d');let P=[];
function size(){cv.width=innerWidth;cv.height=innerHeight}
size();addEventListener('resize',size);
function spark(x,y,burst){P.push({x,y,vx:(Math.random()-.5)*(burst?5:1.2),vy:-Math.random()*(burst?4:1.5)-.3,r:Math.random()*2+1,l:1})}
for(let i=0;i<70;i++)P.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-.5)*.4,vy:-Math.random()*.7-.2,r:Math.random()*2+.5,l:Math.random(),amb:1});
(function loop(){
  cx.clearRect(0,0,cv.width,cv.height);
  P.forEach(p=>{
    p.x+=p.vx+Math.sin(p.y/40)*.2;p.y+=p.vy;p.l-=p.amb?.0015:.02;
    if(p.amb&&(p.l<=0||p.y<-10)){p.x=Math.random()*cv.width;p.y=cv.height+10;p.l=1}
    cx.globalAlpha=Math.max(p.l,0);cx.fillStyle=p.r>2?'#ff5a2a':'#ff9a3a';
    cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill();
  });
  P=P.filter(p=>p.amb||p.l>0);
  requestAnimationFrame(loop);
})();
