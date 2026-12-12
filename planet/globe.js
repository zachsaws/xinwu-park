import {studio} from './stage.js';
import * as T from './vendor/three.module.js';

// A ring of shopfronts rides on the same axis as the orange globe on the masthead.
export function planet(canvas){
 const {scene,cam,renderer,box,cyl,group,mat,create,sphere,ivory,orange,blue,chrome,navy,silver,glass,dark,shadow,tau,text,pi}=studio(canvas);
 const green=mat(0x5bbb66),pine=mat(0x108562),sun=mat(0xffbf02),lake=mat(0x69c8fc,.25),lav=mat(0x9785ff),pink=mat(0xff7348),milk=mat(0xfaf8f1,.16,.29),red=mat(0xff4b00,.24,.21);
 const world=group(scene,0,-.52),axis=group(world),globe=group(axis),R=3.12;
 axis.rotation.z=.38;
 const circle=(p,r,w,m)=>create(p,new T.TorusGeometry(r,w,12,120),m);
 create(globe,new T.SphereGeometry(R,96,64),milk);
 for(let i=0;i<6;i++)circle(globe,R,.047,red).rotation.y=i*pi/6;
 for(let i=-2;i<=2;i++){
  const a=i*.49,o=circle(globe,R*Math.cos(a),.048,red);o.position.y=R*Math.sin(a);o.rotation.x=pi/2;
 }
 for(let i=0;i<12;i++){
  const a=pi*i/6,b=([1,0,-1,0,1,-1][i%6])*.49;
  const pin=group(globe);pin.rotation.y=a;
  const g=group(pin);g.rotation.x=-b;
  cyl(g,.158,.09,chrome,0,0,R+.02,'z');
  sphere(g,.12,i%3?blue:sun,0,0,R+.085);
 }
 const path=group(world);path.rotation.set(1.19,.1,.33,'ZXY');
 circle(path,5.45,.025,chrome);
 const parcel=group(path);
 const pack=group(parcel,5.45);box(pack,.57,.53,.52,.085,orange,0,0,0);
 box(pack,.145,.544,.529,.022,ivory,0,0,0);
 const moon=sphere(path,.17,blue,-5.45,0,0);
 const landing=shadow(scene,9,2.4,0,0,-4.73,.27);landing.rotation.x=-1.38;
 const ring=group(world),parks=[],ray=new T.Raycaster();
 function tree(p,x,z,r=1){
  const q=group(p,x,0,z);q.scale.setScalar(r);
  cyl(q,.055,.68,navy,0,.36,0);
  sphere(q,.29,green,0,.77,0).scale.y=1.55;
  sphere(q,.17,pine,-.17,.54,0);
 }
 function office(p,x,z,h,color){
  box(p,.79,h,.72,.07,color,x,h/2,z);
  for(let i=0;i<Math.floor(h/.32);i++)box(p,.59,.131,.74,.03,glass,x,h-.18-i*.32,z);
  box(p,.4,.15,.4,.04,silver,x,h+.05,z)
 }
 function counter(p,accent,sign){
  box(p,2,1.17,1.25,.1,ivory,0,.62,-.09);
  box(p,1.88,1.05,.14,.05,accent,0,.525,.55);
  box(p,1.58,.87,.15,.04,glass,0,.46,.56);
  box(p,.085,.96,.08,.02,ivory,.18,.51,.63);
  box(p,.74,.19,.12,.02,silver,-.35,.17,.63);
  for(const [j,m] of [blue,sun,pink].entries())box(p,.14,.17,.12,.04,m,-.56+j*.2,.36,.63);
  box(p,2.13,.42,1.44,.09,accent,0,1.28,-.015);
  text(p,sign,.27,1.52,0,1.29,.715,'white');
  for(let i=-4;i<=4;i++)box(p,.236,.184,.52,.078,i%2?ivory:accent,i*.235,1.016,.71).rotation.x=.34;
  box(p,1.32,.08,.26,.03,ivory,0,.05,.79)
 }
 function station(n,soft){
  const p=group(ring),deck=group(p,0,R+.08),q=group(deck,0,.15);
  cyl(deck,1.49,.18,chrome,0,-.05,0);
  cyl(deck,1.53,.145,ivory,0,.077,0);
  q.rotation.y=-.32;
  shadow(q,3.8,2.8,0,.08,.01,.58);
  if(!soft && n===0){
   counter(q,red,'XINWU PARK');tree(q,-1.16,.22,.96);
   const flag=group(q,.76,1.46,-.36);cyl(flag,.025,.79,chrome,0,.36,0);
   box(flag,.54,.32,.045,.02,blue,.27,.54,0);sphere(flag,.06,sun,0,.78,0);
  }else if(!soft && n===1){
   counter(q,blue,'SOUND');tree(q,1.14,.3,.86);
   const o=circle(q,.49,.09,dark);o.position.set(0,1.58,0);
   for(const k of [-1,1])box(q,.24,.44,.38,.115,orange,k*.462,1.62,0);
  }else if(!soft && n===2){
   counter(q,sun,'PLAY');
   for(let j=0;j<3;j++)sphere(q,.32,j===1?red:blue,(j-1)*.52,j===1?1.93:1.72,0);
   for(let i=0;i<3;i++)box(q,.35,.37,.45,.05,[blue,orange,pine][i],.87+(i===1?.36:0),i===2?.55:.19,.65);
  }else if(!soft && n===3){
   for(const k of [-1,1]){tree(q,k*.98,.14,1.22);tree(q,k*.64,-.6,1.62)}
   const tent=group(q,0,.03,.13);
   create(tent,new T.ConeGeometry(1.2,1.58,4),sun,0,.8,0).rotation.y=pi/4;
   create(tent,new T.ConeGeometry(.61,1.01,4),pine,0,.51,.53).rotation.y=pi/4;
   sphere(q,.23,red,.56,.27,.91)
  }else if(n===(soft?3:5)){
   office(q,-.57,.14,1.42,blue);office(q,.15,-.41,2.17,lake);office(q,.62,.34,1.17,ivory);
   tree(q,-.22,.93,.8);tree(q,1.1,-.28)
  }else if(soft&&n===0){
   for(let j=0;j<3;j++){
    const m=group(q,(j-1)*.66,.84+(j===1?.33:0),j===1?.44:0);m.rotation.z=(1-j)*.18;
    box(m,1.1,1.4,.33,.15,[sun,blue,red][j],0,0,0);
    box(m,.5,.13,.06,.03,ivory,0,0,.18);box(m,.13,.5,.06,.03,ivory,0,0,.18)
   }
  }else if(soft&&n===1){
   for(const [j,m] of [lav,orange,blue].entries()){
    const a=group(q,(j-1)*.87,0,j===1?.4:-.15);
    cyl(a,.39,.69,m,0,.4,0);sphere(a,.39,m,0,.7,0);sphere(a,.39,sun,0,1.43,0);
   }
  }else{
   box(q,2.18,1.52,.41,.19,blue,0,.99,-.12);
   box(q,1.98,1.34,.27,.14,glass,0,.99,0);
   cyl(q,.46,.11,orange,0,1,.17,'z',3).rotateY(pi/2);
   box(q,2.17,.16,1.33,.08,chrome,0,.19,.32);
   box(q,.77,.34,.68,.09,red,.73,.47,.77);cyl(q,.21,.23,dark,.72,.49,1.13,'z');
  }
  return p
 }
 let mode,spin=0,goal=0,step,selected=0,start=null,clock=0;
 const setIndex=i=>{const n=parks.length;selected=i;goal+=Math.atan2(Math.sin(i*step-goal),Math.cos(i*step-goal))};
 function configure(soft,i){
  if(soft!==mode){
   mode=soft;const count=soft?4:6;step=tau/count;parks.length=0;
   ring.children.forEach(c=>c.visible=false);
   for(let j=0;j<count;j++){
    let g=ring.children.find(x=>x.userData.code===soft+':'+j);
    if(!g){g=station(j,soft);g.userData.code=soft+':'+j}
    g.visible=true;g.rotation.z=-j*step;parks.push(g)
   }
   spin+=.45
  }
  setIndex(i)
 }
 const choose=i=>canvas.dispatchEvent(new CustomEvent('visit',{detail:(i+parks.length)%parks.length}));
 canvas.onpointerdown=e=>{if(!e.isPrimary)return;start=[e.clientX,e.clientY,spin];canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(start)spin=start[2]+(start[0]-e.clientX)*step*3.1/canvas.clientWidth};
 canvas.onpointerup=e=>{
  if(!start)return;
  const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;
  if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)){choose(selected-Math.sign(dx)*Math.min(3,Math.max(1,Math.round(Math.abs(dx)*3.1/canvas.clientWidth))));return}
  if(Math.abs(dy)>12)return;
  const r=canvas.getBoundingClientRect();
  ray.setFromCamera(new T.Vector2((e.clientX-r.left)*2/r.width-1,1-(e.clientY-r.top)*2/r.height),cam);
  let o=ray.intersectObjects(parks,true)[0]?.object;
  while(o&&o.parent!==ring)o=o.parent;
  choose(o&&parks.indexOf(o)!==selected?parks.indexOf(o):selected+1)
 };
 canvas.onlostpointercapture=()=>start=null;
 canvas.onkeydown=e=>{if(['ArrowRight','ArrowLeft','Enter',' '].includes(e.key)){e.preventDefault();choose(selected+(e.key==='ArrowLeft'?-1:1))}};
 let wheelAt=0;
 canvas.addEventListener('wheel',e=>{
  if(Math.abs(e.deltaX)<=Math.max(4,Math.abs(e.deltaY)*1.5)||e.ctrlKey)return;
  e.preventDefault();if(e.timeStamp-wheelAt>320)choose(selected+Math.sign(e.deltaX));wheelAt=e.timeStamp
 },{passive:false});
 function resize(w,h){
  renderer.setPixelRatio(Math.min(2,devicePixelRatio,1800/w));renderer.setSize(w,h,false);
  const size=Math.max(11.65,12.1*h/w);
  cam.left=-size*w/h/2;cam.right=-cam.left;cam.top=size/2;cam.bottom=-cam.top;cam.position.z=30;cam.updateProjectionMatrix()
 }
 function draw(t,angle,entry){
  const dt=Math.max(.001,Math.min(.075,t-clock));clock=t;
  if(!start)spin+=(goal-spin)*(t===0?1:1-Math.exp(-dt*7.8));
  ring.rotation.z=spin;world.position.y=-.68+.066*Math.sin(t*1.35);
  globe.rotation.y=t*.144+spin*.84+entry*.38;
  axis.rotation.x=.21+.08*Math.sin(t);
  parks.forEach(p=>{
   const a=p.rotation.z+spin,front=Math.cos(a),deck=p.children[0];
   deck.scale.setScalar(.32+.68*Math.pow(Math.max(0,front),1.52));
   deck.rotation.x=.27;
  });
  parcel.rotation.z=2.92+t*.4;pack.rotation.y=t*.55;pack.rotation.x=t*.53;
  moon.position.set(-5.45*Math.cos(parcel.rotation.z),-5.45*Math.sin(parcel.rotation.z),0);
  renderer.render(scene,cam)
 }
 configure(false,0);
 canvas.addEventListener('turn',e=>configure(...e.detail));
 configure(canvas.dataset.mode==='software',Number(canvas.dataset.index||0));
 return {resize,draw}
}
