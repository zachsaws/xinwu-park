import * as T from './vendor/three.module.js';
import {studio} from './stage.js';
import {exhibition} from './objects.js';
import {perform} from './picks.js';

export function park(canvas,shelf){
 const st=studio(canvas),{scene,renderer,cam,group,create,box,flat,mat,cyl,tube,text,decal,sphere,silver,chrome,rubber,ivory,orange,blue,lime,shadow,pi}=st;
 const floor=mat(0xe6ebef,.31,.38),ceramic=mat(0xfffdf8,.04,.23),leaf=mat(0x4ea04e),ink=mat(0x191a20);
 const colors=[blue,mat(0xa9d949),orange],accents=[lime,orange,blue];
 const displays=[],lights=[],acts=[];
 const pitch=9.2;
 const host=document.getElementById('picks');
 const exhibit=exhibition(canvas,st);
 for(let i=0;i<3;i++)exhibit.switchTo(i);
 box(scene,52,.4,34,0,floor,0,-.24,0);
 for(let i=-15;i<=15;i++)box(scene,.012,.009,20,0,silver,i*1.5,-.035,0);
 for(let i=-4;i<=5;i++)box(scene,48,.009,.013,0,silver,0,-.032,i*1.5);
 const cups=[];
 function cup(p,x,y,z,k){
  const a=group(p,x,y,z);
  const r=.46-k*.035,h=.84+.15*k;
  const vessel=create(a,new T.LatheGeometry([[0,0],[r*.7,0],[r*.82,.08],[r,h],[r-.055,h],[r-.105,.165],[0,.165]].map(u=>new T.Vector2(...u)),56),[orange,ivory,lime][k]);
  vessel.material.side=T.DoubleSide;
  create(a,new T.TorusGeometry(.23,.066,12,40),vessel.material,r*.88,h*.56,.01);
  cyl(a,r*.845,.018,ink,0,h-.08,0);
  shadow(p,1.6,1.3,x,z,y+.01);
  cups.push(a)
 }
 function plant(p,x,z,h){
  const a=group(p,x,0,z);a.scale.setScalar(h);
  cyl(a,.52,.88,ceramic,0,.44,0);cyl(a,.47,.03,rubber,0,.889,0);
  for(let j=0;j<12;j++){
   let t=j*2.398,b=sphere(a,.34,j%3?leaf:colors[1],Math.sin(t)*.35,1.36+j*.084,Math.cos(t)*.35);
   b.scale.set(.77,2.5,.42);b.rotation.order='YXZ';b.rotation.y=t;b.rotation.x=.85-j*.046;
  }
  shadow(p,2.8,2.44,x,z,.01)
 }
 function lamp(p,x){
  cyl(p,.034,3,silver,x,7.05,-.78);
  cyl(p,.15,.4,chrome,x,5.57,-.78);
  create(p,new T.CylinderGeometry(.18,.44,.55,48),ivory,x,5.2,-.78);
  cyl(p,.41,.04,flat(0xfffbd6),x,4.918,-.78);
 }
 const events=[-20,-20,-20];
 const slogans=['用杯子弹首歌','等一只鸟来做客','把灵感别在身上'];
 for(let i=0;i<3;i++){
  const p=group(scene);
  displays.push(p);
  const c=colors[i],accent=accents[i];
  box(p,pitch,12,.27,0,ceramic,0,5,-3.42);
  for(let side of [-1,1]){
   for(let j=0;j<8;j++)box(p,.096,8,.165,.032,silver,side*(3.49+.138*j),3.9,-3.244);
   lamp(p,3.02*side);
  }
  box(p,6.89,7.6,.27,.12,c,0,3.73,-3.15);
  box(p,6.1,4.7,.17,.08,c,0,2.33,-2.95);
  const col=i===1?'#122511':'#fff';
  text(p,'0'+(i+1)+'    /    '+['S O U N D','N A T U R E','I D E A S'][i],.295,4.51,0,6.18,-2.977,col);
  decal(p,6.1,.97,0,5.36,-2.956,(ctx,w,h)=>{
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=col;
    ctx.font='900 '+Math.floor(h*.79)+'px Park, sans-serif';ctx.fillText(slogans[i],w/2,h/2,w*.96)
  },1024);
  if(i===1){
   const sun=cyl(p,1.38,.04,flat(0xfbf0a0),.58,3.15,-2.813,'z',72);
   for(let x of [-1,1])for(let h=0;h<3;h++){
    const petal=sphere(p,.41,mat(h%2?0x7dc740:0x61ae4d),x*(2.47-.44*h),2.21+.27*h,-2.74);
    petal.scale.set(1,2.37,.12);petal.rotation.z=-x*.49
   }
  }else if(i===2){
   for(let j=0;j<6;j++){
    const line=box(p,5.65-j*.12,.054,.03,.013,flat(0xff9767),0,2.39+j*.33,-2.8);
    line.rotation.z=.085
   }
  }else for(let j=-18;j<=18;j++){
   const glow=box(p,.094,.7,.033,.02,accent,j*.16,3.23,-2.838);
   lights.push([glow,j,i])
  }
  shadow(p,10.7,8.98,.1,.47,.002,.75);
  cyl(p,3.84,.23,silver,0,.11,0,'y',96);
  cyl(p,3.72,.17,c,0,.27,0,'y',96);
  cyl(p,3.65,.084,ceramic,0,.39,0,'y',96);
  const furniture=group(p,0,0,.31);
  box(furniture,6.08,1.45,2.29,.22,silver,0,1.157,.13);
  box(furniture,6.18,.154,2.38,.077,c,0,1.724,.13);
  box(furniture,6.36,.206,2.64,.096,ceramic,0,1.91,.13);
  for(let side of [-1,1])for(let j=0;j<10;j++)box(furniture,.048,.86,.067,.023,ivory,side*(2.76-j*.096),1.092,1.28);
  text(furniture,'X I N W U    P A R K',.285,2.88,0,1.074,1.3);
  const show=group(furniture,0,2.02,.06);
  const obj=exhibit.objects[i];show.add(obj);obj.visible=true;acts.push(obj);
  if(i===0){
    obj.scale.setScalar(.424);obj.position.set(1.02,.883,-.12);obj.rotation.set(-.27,-.14,-.04);
    for(let j=0;j<3;j++)cup(show,-2.48+.72*j,0,.19+(j%2)*.73,j);
    shadow(show,4.96,2.12,.97,0,.009);
    const mallet=group(show,-1.69,1.47,.27);mallet.rotation.z=-.94;
    cyl(mallet,.041,1.41,chrome,0,.68,0);sphere(mallet,.154,orange,0,0,0);acts.mallet=mallet
  }else if(i===1){
   plant(p,-3.34,-.66,1.29);plant(p,3.05,-.69,1.18);
   obj.scale.setScalar(.57);obj.position.set(-.48,1.116,-.56);obj.rotation.y=-.25;
   shadow(show,4.2,2.21,0,0,.01);
  }else{
   obj.scale.setScalar(.51);obj.position.set(.05,.71,-.22);obj.rotation.y=-.09;
   shadow(show,4.8,2.24,0,0,.01);
  }
  // Bench and a second, lower listening height.
  for(let j of [-1,1]){
    const b=group(p,j*2.1,.43,2.25);
    shadow(b,1.87,1.71,0,0,.01);cyl(b,.473,.096,silver,0,.05,0);
    cyl(b,.092,.81,chrome,0,.47,0);cyl(b,.54,.18,[orange,blue,blue][i],0,.95,0);
    cyl(b,.51,.043,accent,0,1.049,0)
  }
 }
 let view=+host.dataset.issue,goal=view,W,H,span,start,lastWheel=-1000,time=0;
 const wrap=x=>(x%3+3)%3;
 function choose(n){goal=n;shelf.select(wrap(n))}
 function play(i){
  events[i]=time;
  if(i===0)[0,2,4,7,5,4,2,0].forEach((n,j)=>perform(n,j*(j===0?0:.2)+(+!!j)*.26));
  if(i===1)perform(13);
  if(i===2)exhibit.hit(14)
 }
 host.addEventListener('curate',e=>{goal+=wrap(e.detail-goal+1)-1});
 host.addEventListener('playShop',e=>play(e.detail));
 canvas.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;canvas.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,view]};
 canvas.onpointermove=e=>{if(start)view=start[2]-(e.clientX-start[0])/W*span/pitch};
 canvas.onlostpointercapture=()=>start=null;
 canvas.onpointerup=e=>{
  if(!start)return;
  const dx=e.clientX-start[0],dy=e.clientY-start[1],rect=canvas.getBoundingClientRect();
  start=null;
  if(Math.abs(dx)>20&&Math.abs(dx)>Math.abs(dy)){choose(Math.round(view)===goal?goal-Math.sign(dx):Math.round(view));return}
  if(Math.abs(dy)>10)return;
  const i=Math.round(view+((e.clientX-rect.left)/W-.5)*span/pitch);
  if(i!==goal)choose(i);play(wrap(i))
 };
 canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();choose(goal+(e.key==='ArrowRight'?1:-1))}if(['Enter',' '].includes(e.key)){e.preventDefault();play(wrap(goal))}};
 canvas.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.max(3,Math.abs(e.deltaY)*1.45)||e.ctrlKey)return;
  e.preventDefault();if(e.timeStamp-lastWheel>320)choose(goal+Math.sign(e.deltaX));lastWheel=e.timeStamp},{passive:false});
 function resize(w,h){
  W=w;H=h;renderer.setPixelRatio(Math.min(1.8,devicePixelRatio,2300/w));renderer.setSize(w,h,false);
  span=Math.min(26.7,Math.max(9.37,8.87*w/h));
  cam.left=-span/2;cam.right=span/2;cam.top=span*h/w/2;cam.bottom=-cam.top;cam.updateProjectionMatrix()
 }
 function draw(t,angle,entry){
  let dt=Math.min(.09,t-time);time=t;
  if(!start)view+=(goal-view)*(t?1-Math.exp(-9*dt):1);
  const a=.087*entry;
  cam.position.set(24*a,8.76+entry*2,26);cam.lookAt(0,3.27,0);
  displays.forEach((p,i)=>{
   let x=wrap(i-view+1.5)-1.5;
   p.position.x=x*pitch;
   const age=t-events[i],f=Math.exp(-age*1.64);
   acts[i].rotation.y=[-.14,-.25,-.09][i]+.09*Math.sin(t*1.2+i)+f*.4*Math.sin(age*9);
   if(i===1)acts[i].position.y=1.116+.38*f*Math.abs(Math.sin(age*7));
   if(i===2)acts[i].position.y=.71+.14*Math.sin(t*1.5);
  });
  let age=t-events[0];
  acts.mallet.position.x=-1.79+.70*Math.sin(2.5*t);
  acts.mallet.position.y=1.52-.33*Math.max(0,Math.cos(7*t))**4;
  if(age<2.1)acts.mallet.position.y=1.53-.42*Math.max(0,Math.cos(age*31.416))**4;
  cups.forEach((c,i)=>c.rotation.z=.09*Math.sin(12*age+i)*Math.exp(-age));
  lights.forEach(([bar,j,i])=>{bar.scale.y=.18+Math.abs(Math.sin(j*.26+t*2)*Math.cos(j*.37-t))*(2.48+1.12*Math.exp(-(t-events[i])))});
  renderer.render(scene,cam)
 }
 return {resize,draw}
}
