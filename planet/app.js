import {picks} from './picks.js';
import {stage} from './stage.js';
import {sculpture} from './sculpture.js';
import {planet} from './globe.js';
import {park} from './park.js';
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
import {directory} from './directory.js';
const names=['桌面 AI 机器人','掌上合成器','智能音箱','语音创作应用','空间音频耳机'];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(a,b,c)=>Math.min(c,Math.max(b,a)), blend=(x,y,k)=>x+(y-x)*k;
let hero,choice=0;
const artworks=['shop','voices','world'].map((id,index)=>{
 const el=document.getElementById(id);
 return {el,angle:0,goal:0,limit:[1.07,.68,Infinity][index]};
});
try{hero=stage($('#stage'))}catch(e){$('#fallback').hidden=false;$('#stage').hidden=true;$('.pick').hidden=true}
const hit=(el)=>{const r=el.getBoundingClientRect();return r.bottom>-70&&r.top<innerHeight+70};
let t=0,last=0,slide=0,dest=0,turn=0,dragging=false,aim=0,tilt=0,first=true;
function resize(){
 hero?.resize($('#stage').clientWidth,$('#stage').clientHeight);
 for(const a of artworks)a.model?.resize(a.el.clientWidth,a.el.clientHeight);
 first=true;
}
function gesture(el,read,change,step,release){
 let start=null,lastWheel;
 el.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  start={x:e.clientX,y:e.clientY,pos:read(),dir:0};el.setPointerCapture(e.pointerId)
 };
 el.onpointermove=e=>{
  if(el.id==='stage')aim=e.clientX/innerWidth-.5;
  if(!start||!e.isPrimary)return;
  const dx=e.clientX-start.x;
  if(!start.dir&&Math.abs(dx)>5&&Math.abs(dx)>Math.abs(e.clientY-start.y))start.dir=1;
  if(start.dir)change(start.pos+dx/step())
 };
 el.onpointerup=e=>{
   if(!start||start.dir||Math.hypot(start.x-e.clientX,start.y-e.clientY)>7)return;
   if(el.id!=='stage')return;
   const box=el.getBoundingClientRect(),i=hero?.pick((e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height);
   if(i>=0){picked=true;select(i);location.hash='store'}
 };
 el.onlostpointercapture=()=>{if(start?.dir)release();start=null};
 el.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();change(read()+(e.key==='ArrowRight'?-1:1)*(el.id==='stage'?1:.32));release()}};
 el.addEventListener('wheel',e=>{
  if(Math.abs(e.deltaX)<Math.abs(e.deltaY)*1.45||!e.deltaX||e.ctrlKey)return;
  e.preventDefault();change(read()-e.deltaX/step());clearTimeout(lastWheel);lastWheel=setTimeout(release,130)
 },{passive:false});
}
gesture($('#stage'),()=>slide,v=>{dragging=true;slide=dest=v;turn=0},()=>Math.min(innerWidth*.57,innerHeight*.37),()=>{dragging=false;dest=Math.round(slide);select((-dest%5+5)%5);turn=0});
for(const a of artworks){
 if(a.el.id!=="world")gesture(a.el,()=>a.goal,v=>{a.goal=clamp(v,-a.limit,a.limit)},()=>a.el.clientWidth*(a.limit===Infinity?.28:.56),()=>{});
}
const demos=[
 '让桌上的机器人跟你打个招呼。',
 '录下杯子轻碰的声音，弹成一首歌。',
 '放一首熟悉的歌，听听声音从哪儿来。',
 '随口说一句话，看看它怎样变成文字。',
 '戴上耳机，听一场环绕你的现场演出。'
];
function select(i){
 if(i<0)return;
 choice=i;
 $('#demoLine').replaceChildren('我们把新品的卖点，变成一个上手玩法。',document.createElement('br'),demos[i]);
}
select(0);
let picked=false;
$('#stage').addEventListener('pointerdown',()=>picked=false);
const menu=$('#menuToggle');
function menuOpen(open){
 document.body.classList.toggle('showMenu',open);
 menu.setAttribute('aria-expanded',String(open));
 menu.setAttribute('aria-label',open?'收起导航':'展开导航')
}
menu.onclick=()=>menuOpen(!document.body.classList.contains('showMenu'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))menuOpen(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('showMenu')){menuOpen(false);menu.focus()}});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))menuOpen(false)});

$('.scroll').onclick=$('.pick').onclick=()=>select(names.indexOf($('#product').textContent));
directory();
const shelf=picks();
const nav=all('nav a'),sections=all('main>section:not(#picks)');
let prevY=-1;
function tick(now){
 const dt=Math.min(.085,(now-last)*.001);last=now;
 const motion=!reduced.matches,k=motion?1-Math.exp(-dt*8):1;
 if(motion)t+=dt;
 if(prevY!==scrollY||first){
  prevY=scrollY;let pos=-1;sections.forEach((el,i)=>{if(el.getBoundingClientRect().top<innerHeight*.42)pos=i});
  nav.forEach((el,k)=>{if(k===pos-1)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
  document.body.classList.toggle('scrolled',scrollY>innerHeight*.08);
 }
 if(hit($('#stage'))){
  tilt=blend(tilt,aim,k);
  if(motion&&!dragging&&scrollY<innerHeight*.35){turn+=dt;if(turn>7.5){dest--;turn=0}}
  if(!dragging)slide=blend(slide,dest,1-Math.exp(-dt*(turn<1?5.2:9)));
  const name=names[(-Math.round(slide)%5+5)%5];
  if($('#product').textContent!==name){
   $('#product').textContent=name;
   if(!picked)select(names.indexOf(name))
  }
  if(picked&&scrollY<30&&location.hash!=='store')picked=false;
  $('#orbit ellipse').setAttribute('rx',Math.abs(Math.cos(t*.85))*46);
  hero?.draw(t,slide,tilt)
 }
 for(const a of artworks){
  const rect=a.el.getBoundingClientRect();
  if(!a.model && !a.failed && rect.top<innerHeight*1.45 && rect.bottom>-innerHeight*.4){
    try{
      a.model=a.el.id==='shop'?park(a.el):a.el.id==='world'?planet(a.el):sculpture(a.el);
      a.model.resize(a.el.clientWidth,a.el.clientHeight)
    }catch(e){a.failed=true;a.el.parentElement.classList.add('still');a.el.tabIndex=-1;console.warn('3D unavailable',a.el.id)}
  }
  if(a.model && rect.bottom>-40 && rect.top<innerHeight+40){
   a.angle=blend(a.angle,a.goal,k);
   const entry=motion?clamp((rect.top+rect.height*.5-innerHeight*.5)/innerHeight,-1,1):0;
   a.model.draw(t,a.angle,entry,choice)
  }
 }
 shelf.draw(t);first=false;requestAnimationFrame(tick)
}
window.addEventListener('resize',resize);
document.addEventListener('visibilitychange',()=>{last=performance.now()});
resize();requestAnimationFrame(tick);