import * as T from './vendor/three.module.js';
import {studio} from './stage.js';
export function exhibition(canvas){
 const {scene,cam,renderer,group,create,box,cyl,sphere,mat,flat,text,decal,chrome,silver,ivory,dark,orange,blue,navy,lime,glass,shadow,screw}=studio(canvas);
 const root=group(scene),cast=shadow(scene,9.3,4,0,0,-2.62,.45);
 cast.rotation.x=-1.42;
 const sun=mat(0xffbf02,.15,.25),steel=mat(0xadacb2,.76,.26),milk=mat(0xfffcf1,.08,.23);
 const objects=[],keys=[],meters=[],events=Array(15).fill(-1000);
 const seconds=()=>performance.now()*.001;
 let mode=0,note=-1,changed=0,sheet,bird,wing,tail,screen,bill,light;
 function piano(){
  const p=group(root);p.rotation.set(-.42,-.34,-.16);p.position.y=.2;
  box(p,7.37,4.52,.85,.39,steel,0,0,-.23);box(p,7.38,4.49,.72,.35,milk,0,0,.02);
  box(p,7.14,4.28,.2,.1,ivory,0,0,.29);
  box(p,6.83,2.38,.22,.11,dark,0,-.77,.35);
  for(let i=0;i<8;i++){
   let k=group(p,(i-3.5)*.844,-.77,.58);k.userData.base=.58;
   box(k,.8,2.26,.34,.105,i===7?orange:milk,0,0,0);
   text(k,''+(i+1),.177,.3,0,-.79,.179,i===7?'white':'#5f636c');
   keys.push(k)
  }
  for(const i of [1,2,4,5,6]){
    const k=group(p,(i-3.5)*.844-.42,-.266,.83);k.userData.base=.83;keys.push(k);
    box(k,.41,1.34,.34,.088,dark,0,0,0);box(k,.378,1.25,.04,.018,glass,0,.02,.165)
  }
  box(p,3.8,1.2,.19,.09,chrome,-1.47,1.16,.403);
  box(p,3.7,1.11,.18,.082,glass,-1.47,1.16,.441);
  text(p,'PARK   01',.155,1,-2.61,1.469,.54,'#ecfb65');
  for(let i=0;i<26;i++){
   const h=.11+.3*Math.sin(i/5+.33)**2;
   let b=box(p,.073,h,.021,.01,flat(i>19?0xff6913:0xdbfb53),-3.066+i*.126,1.05,.55);
   meters.push(b)
  }
  for(let i=0;i<3;i++){
   const x=1.09+i*.89;
   cyl(p,.408,.12,chrome,x,1.16,.48,'z');
   const a=group(p,x,1.16,.64);a.rotation.z=[.64,-.7,.32][i];
   cyl(a,.367,.31,[orange,steel,navy][i],0,0,0,'z',64);
   box(a,.056,.19,.02,.01,glass,0,.233,.16);
  }
  for(let x of [-3.34,3.34])screw(p,x,1.89,.398);
  text(p,'X I N W U    P A R K    /    S O U N D',.155,2.83,1.66,1.92,.403);
  return p
 }
 function house(){
  const p=group(root);p.rotation.set(.16,-.44,-.06);p.position.set(.13,-.25,0);
  box(p,4.15,3.58,2.85,.29,milk,.55,0,-.6);
  box(p,4.76,.36,3.63,.18,orange,.55,1.84,-.51);box(p,4.01,.5,2.63,.23,navy,.55,1.51,-.55);
  box(p,4.92,.4,4.25,.18,navy,.55,-1.62,.04);
  box(p,4.57,.14,3.91,.068,blue,.55,-1.39,.06);
  for(let i=0;i<7;i++)box(p,.12,2.1,.14,.05,ivory,-1.49+(i%2)*4.07,-.04,-1.62+i*.32);
  box(p,2,2.53,.42,.21,dark,.85,.04,.824);
  cyl(p,.81,.28,chrome,.85,.267,1.104,'z',64);
  cyl(p,.733,.31,glass,.85,.267,1.124,'z',64);
  cyl(p,.502,.065,navy,.85,.267,1.26,'z',64);
  cyl(p,.392,.066,glass,.85,.267,1.29,'z',64);
  sphere(p,.083,milk,.729,.4,1.34);sphere(p,.074,lime,.85,-.83,1.08);
  text(p,'P A R K',.205,1,1.86,-1.61,2.17,'#ffffee');
  cyl(p,.116,3.35,orange,-.53,-1.09,2.48,'x');
  for(let x of [-1.97,.91])cyl(p,.11,.73,orange,x,-1.1,2.17,'z');
  bird=group(p,-.88,-1,2.5);
  for(let x of [-.22,.22]){cyl(bird,.044,.46,dark,x,.21,0);cyl(bird,.057,.36,dark,x,.01,.05,'z')}
  tail=box(bird,1.46,.21,.56,.1,blue,-.81,.69,-.08);tail.rotation.z=.47;
  sphere(bird,.88,sun,0,1.07,0).scale.set(1.17,.98,.98);
  sphere(bird,.675,orange,.51,1.66,.08);
  wing=sphere(bird,.63,navy,-.32,1.04,.61);wing.scale.set(1.18,.74,.43);
  sphere(bird,.111,glass,.786,1.85,.648);sphere(bird,.034,milk,.802,1.885,.741);
  bill=create(bird,new T.ConeGeometry(.223,.56,32),dark,1.324,1.63,.23);bill.rotation.z=-Math.PI/2;
  return p
 }
 const ideas=['做一盏会报天气的灯。','给窗台上的鸟办场展。','收集一座城的下雨声。','把笑声做成门铃。'];
 function print(){
  const p=group(root);p.rotation.set(-.23,-.33,-.15);p.position.set(.12,-.86,0);
  box(p,5.84,3.56,1.85,.66,orange,0,0,0);box(p,5.61,3.4,.51,.245,milk,0,.016,.765);
  box(p,4.5,.29,.45,.136,dark,0,1.52,.117);
  sheet=group(p,0,1.64,.13);
  box(sheet,4,2.54,.038,.018,ivory,0,1.23,0);
  text(sheet,'P A R K    N O T E S',.225,2.84,0,2.084,.022);
  screen=decal(sheet,3.72,1.36,0,1.13,.027,()=>{},896);
  box(p,4.65,1.17,.08,.04,glass,0,.56,1.013);
  for(let i=0;i<28;i++)meters.push(box(p,.084,.37,.025,.012,flat(i%6?0xddf649:0xff773f),-2.05+i*.15,.56,1.065));
  for(let i=0;i<19;i++)box(p,.068,.607,.062,.031,dark,-2.17+i*.142,-.77,1.013);
  cyl(p,.5,.15,chrome,1.79,-.77,1.046,'z');
  light=cyl(p,.41,.26,orange,1.79,-.77,1.176,'z');
  return p
 }
 function paper(){
  note=(note+1)%ideas.length;
  const a=screen.material.map.image,c=a.getContext('2d');
  c.clearRect(0,0,a.width,a.height);c.textAlign='center';c.fillStyle='#141417';c.font='bold 76px sans-serif';c.fillText(ideas[note],448,113,840);
  c.fillStyle='#ff5200';for(let i=0;i<47;i++)c.fillRect(72+i*16,207,(i*17%11)+2,72);
  screen.material.map.needsUpdate=true
 }
 function switchTo(n){
  mode=n;changed=seconds();
  objects[n]??=[piano,house,print][n]();objects.forEach((v,i)=>v.visible=i===n);
  if(n===2&&note===-1)paper()
 }
 function hit(n){events[n]=seconds();if(n===14)paper()}
 const ray=new T.Raycaster();
 function pick(x,y){
  ray.setFromCamera(new T.Vector2(x*2-1,1-y*2),cam);
  let o=ray.intersectObjects(keys,true)[0]?.object;
  while(o&&!keys.includes(o))o=o.parent;
  return keys.indexOf(o)
 }
 let w,h;
 function draw(t){
  if(w!==canvas.clientWidth||h!==canvas.clientHeight){
   w=canvas.clientWidth;h=canvas.clientHeight;if(!w||!h)return;
   renderer.setSize(w,h,false);renderer.setPixelRatio(Math.min(2,devicePixelRatio,1900/w));
   const span=Math.max(9.26,7.42*w/h);
   cam.left=-span/2;cam.right=span/2;cam.top=span*h/w/2;cam.bottom=-cam.top;
   cam.position.set(0,.01,24);cam.lookAt(0,0,0);cam.updateProjectionMatrix()
  }
  const now=seconds(),dt=now-changed;
  const motion=t!==0;
  root.position.y=.1*Math.sin(t*1.6)+.19;
  root.rotation.y=(motion?.19*Math.sin(t*.92)+.39*Math.exp(-dt*7):0);
  cast.scale.x=.94-.065*Math.sin(t*1.6);cast.position.y=-3.03;
  const amp=Math.exp(-Math.max(0,now-Math.max(...events))*4.3);
  keys.forEach((k,i)=>{k.position.z=k.userData.base-.12*Math.exp(-(now-events[i])*10)});
  meters.forEach((b,i)=>{b.scale.y=Math.min(1.48,.82+.31*Math.sin(t*3+i*1.67)+amp*(.67+.34*Math.cos(i*3+t*18)))});
  if(bird){
   const f=Math.exp(-Math.max(0,now-events[13]) *2.42);
   bird.position.y=-1+f*Math.abs(Math.sin(14*(now-events[13]))*.47);
   bird.rotation.z=.045*Math.sin(t*2.7)+f*.14;
   wing.rotation.z=.36+Math.sin((now-events[13])*23)*f*.84;bill.rotation.z=-1.57+f*.23
  }
  if(sheet){const e=Math.exp(-(now-events[14])*8);sheet.scale.y=1-.91*e;light.position.z=1.17-.16*e}
  renderer.render(scene,cam)
 }
 return {switchTo,hit,pick,draw}
}
