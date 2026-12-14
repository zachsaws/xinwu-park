import * as T from './vendor/three.module.js';
import {studio} from './stage.js';
export function exhibition(canvas,shared){
 const {scene,cam,renderer,group,create,box,cyl,sphere,mat,flat,text,decal,chrome,silver,ivory,rubber,dark,orange,blue,navy,lime,glass,shadow,screw}=shared||studio(canvas);
 const root=group(scene),cast=shadow(scene,9.3,4,0,0,-2.62,.45);
 cast.rotation.x=-1.42;cast.visible=false;
 const sun=mat(0xffbf02,.15,.25),steel=mat(0xadacb2,.76,.26),milk=mat(0xfffcf1,.08,.23);
 const objects=[],keys=[],meters=[],events=Array(15).fill(-1000);
 const seconds=()=>performance.now()*.001;
 let mode=0,note=-1,changed=0,sheet,bird,wing,tail,screen,bill,light;
 function piano(){
  const p=group(root);p.rotation.set(-.18,-.27,-.04);p.position.y=.2;
  // A playable illustration of mobile sampling. No brand UI or marks are reproduced.
  box(p,7.94,4.15,.48,.235,chrome,0,0,-.12);
  box(p,7.85,4.08,.4,.195,dark,0,0,-.038);
  box(p,7.62,3.86,.22,.104,glass,0,0,.086);
  box(p,.62,.074,.143,.036,silver,-2.12,2.077,-.13);
  box(p,.62,.074,.143,.036,silver,-1.4,2.077,-.13);
  box(p,.135,.78,.036,.016,rubber,-3.56,0,.203);
  cyl(p,.043,.038,navy,-3.56,.24,.222,'z');
  box(p,2.32,.044,.025,.012,ivory,0,-1.754,.206);
  const screen=group(p,.13,.024,-.29);
  for(let i=0;i<8;i++){
   let k=group(screen,(i-3.5)*.844,-.568,.484);k.userData.base=.484;
   box(k,.802,1.97,.154,.074,i===7?orange:milk,0,0,0);
   text(k,''+(i+1),.174,.3,0,-.664,.085,i===7?'white':'#5f636c');
   keys.push(k)
  }
  for(const i of [1,2,4,5,6]){
    const k=group(screen,(i-3.5)*.844-.42,-.164,.63);k.userData.base=.63;keys.push(k);
    box(k,.409,1.141,.124,.05,dark,0,0,0)
  }
  text(screen,'P A R K    /    S A M P L E R',.177,2.68,-1.936,1.454,.53,'#fff');
  text(screen,'CUP    01',.198,1.05,2.62,1.45,.53,'#fff');
  cyl(screen,.075,.038,orange,1.886,1.45,.54,'z');
  for(let i=0;i<56;i++){
   const h=.092+.413*Math.sin(i/4+.33)**2;
   let b=box(screen,.067,h,.021,.01,flat(i>40?0xff6913:0xdbfb53),-3.196+i*.116,.887,.55);
   meters.push(b)
  }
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
  const p=group(root);p.rotation.set(-.07,-.19,-.11);p.position.set(.04,-.87,0);
  const mic=group(p,-1.67,.68,.58);mic.rotation.z=-.22;
  box(mic,2.21,4.92,.82,.41,chrome,0,0,0);
  box(mic,2.12,4.81,.59,.295,steel,0,0,.17);
  box(mic,1.93,4.52,.34,.17,dark,0,0,.34);
  for(let i=0;i<13;i++)box(mic,.046,1.68,.043,.02,steel,-.72+i*.12,1.07,.523);
  text(mic,'P A R K',.19,1.24,0,-1.83,.526,'white');
  cyl(mic,.66,.13,chrome,0,-.79,.57,'z');light=cyl(mic,.59,.13,orange,0,-.79,.68,'z');
  cyl(mic,.18,.025,milk,0,-.79,.759,'z');
  sheet=group(p,1.37,.05,.25);sheet.rotation.z=.23;
  box(sheet,4.14,3.08,.16,.08,milk,0,1.23,0);
  text(sheet,'P A R K    N O T E S',.23,2.8,0,2.39,.086);
  screen=decal(sheet,3.78,1.44,0,.79,.088,()=>{},896);
  for(let i=0;i<24;i++)meters.push(box(sheet,.088,.11+.47*Math.abs(Math.sin(i*.86)*Math.cos(i*.3)),.024,.01,i%5?blue:orange,-1.55+i*.135,1.82,.105));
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
  root.position.x=0;root.scale.setScalar(1);root.position.y=.1*Math.sin(t*1.6)+.19;
  root.rotation.y=(motion?.19*Math.sin(t*.92)+.39*Math.exp(-dt*7):0);
  cast.scale.x=.94-.065*Math.sin(t*1.6);cast.position.y=-3.03;
  const amp=Math.exp(-Math.max(0,now-Math.max(...events))*4.3);
  keys.forEach((k,i)=>{k.position.z=k.userData.base-.072*Math.exp(-(now-events[i])*10)});
  meters.forEach((b,i)=>{b.scale.y=Math.min(1.48,.82+.31*Math.sin(t*3+i*1.67)+amp*(.67+.34*Math.cos(i*3+t*18)))});
  if(bird){
   const f=Math.exp(-Math.max(0,now-events[13]) *2.42);
   const a=now-events[13],zoom=mode===1?Math.min(1,a*4,Math.max(0,(3.6-a)*2.55)):0;
   root.scale.setScalar(1+.86*zoom);
   root.position.x=1.79*zoom;root.position.y-=.12*zoom;
   bird.position.y=-1+f*Math.abs(Math.sin(14*(now-events[13]))*.47);
   bird.rotation.z=.045*Math.sin(t*2.7)+f*.14;
   wing.rotation.z=.36+Math.sin((now-events[13])*23)*f*.84;bill.rotation.z=-1.57+f*.23
  }
  if(sheet){const e=Math.exp(-(now-events[14])*8);sheet.scale.y=1-.91*e;light.position.z=.68-.12*e}
  renderer.render(scene,cam)
 }
 return {switchTo,hit,pick,draw,root,objects}
}
