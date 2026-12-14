import * as T from './vendor/three.module.js';
import {studio} from './stage.js';
import {exhibition} from './objects.js';

export function sculpture(canvas){
 const st=studio(canvas);
 const {scene,cam,renderer,group,create,box,cyl,flat,mat,text,decal,silver,chrome,rubber,orange,ivory,dark,pi,tau}=st;
 const body=group(scene),dial=group(body),needle=group(dial);
 const enamel=mat(0xf6f5ef,.12,.31),graphite=mat(0x161a21,.21,.37);
 const signal=flat(0xff5700),lit=flat(0xe3ff6f);
 function rim(r,t,z,m,p=dial){
   return create(p,new T.TorusGeometry(r,t,16,180),m,0,0,z)
 }
 function face(r,h,z,m){return cyl(dial,r,h,m,0,0,z,'z',180)}
 face(4.21,1.02,-.53,rubber);face(4.29,.7,-.44,silver);face(4.32,.12,-.67,orange);
 face(4.26,.22,-.06,chrome);rim(4.17,.095,.02,silver);
 face(4.14,.24,.03,enamel);rim(4.06,.048,.131,chrome);
 face(3.27,.14,.128,dark);rim(3.21,.066,.2,silver);
 face(3.12,.13,.18,graphite);
 decal(dial,8.08,8.08,0,0,.157,(c,w,h)=>{
   c.translate(w/2,h/2);c.scale(w/8.08,h/8.08);
   c.textAlign='center';c.textBaseline='middle';
   for(let i=0;i<180;i++){
    c.rotate(tau/180);c.fillStyle=i%5?'#37383f':'#181a20';
    c.fillRect(-.009,-4,.018,i%5?.096:.192)
   }
   for(const [i,label] of ['人群','卖点','定价','包装'].entries()){
    const a=i*pi/2,x=Math.sin(a)*3.565,y=-Math.cos(a)*3.565;
    c.font='bold .343px "PingFang SC", sans-serif';c.fillStyle='#121319';c.fillText(label,x,y);
    c.save();c.rotate(a+pi/4);
    c.fillStyle='#ff5900';c.beginPath();c.arc(0,-3.56,.063,0,tau);c.fill();
    for(const j of [-1,1])for(let k=1;k<9;k++){
     c.save();c.rotate(j*k*.065);c.fillStyle='#8a8b8f';c.fillRect(-.009,-3.59,.018,.065);c.restore()
    }
    c.restore()
   }
 },1536);
 // A phosphor trace on the meter. The motion is illustrative, no measurements.
 decal(dial,6.18,6.18,0,0,.255,(c,w,h)=>{
   c.translate(w/2,h/2);c.scale(w/6.18,h/6.18);
   for(let i=-16;i<=16;i++)for(let j=-16;j<=16;j++){
     if(i*i+j*j>256)continue;
     c.fillStyle='#485060';c.fillRect(i*.171-.01,j*.171-.01,.02,.02)
   }
   for(let i=0;i<96;i++){
    c.rotate(tau/96);c.fillStyle=i%4?'#9eacbd':'#f6f6ef';c.fillRect(-.012,-3.025,.024,i%4?.075:.17)
   }
 },1024);
 const sweep=group(dial);
 for(let i=0;i<3;i++)rim(2.78-i*.044,.009,.282,flat(0x626872));
 const meters=[];
 for(let i=0;i<96;i++){
   let p=group(sweep);p.rotation.z=tau*i/96;
   meters.push(box(p,.064,.08,.024,.008,i%24<6?signal:lit,0,2.51,.3));
 }
 for(let i=0;i<4;i++){
   const g=group(dial);g.rotation.z=i*pi*.5;
   box(g,.46,.046,.071,.018,signal,-1.5,1.7,.33);
   box(g,.046,.46,.071,.018,signal,-1.71,1.495,.33);
 }
 const marker=group(needle,0,3.13,.32);
 box(marker,.192,.58,.13,.064,orange,0,-.09,0);
 box(marker,.054,.28,.018,.007,ivory,0,-.062,.074);
 text(dial,'P A R K    /    I N S I G H T S',.152,2.01,0,-2.024,.32,'#ffffff');
 const display=exhibition(canvas,st),holder=group(body,0,0,1.22);
 holder.add(display.root);let current=-1,changed=0;
 const issues=document.getElementById('picks');
 const labels=['人群','卖点','定价','包装'];
 const names=['音乐创作应用','智能喂鸟器','AI 录音夹'];
 const questions=[
  ['谁更愿意付费，第一次写歌的人，还是常做采样的音乐人？','把日常声音变成乐器，比内置音色丰富更打动人吗？','偶尔写首歌，愿意一次买断，还是按月付费？','应用商店的第一张图，放专业界面，还是一排能弹的杯子？'],
  ['谁更想买，资深鸟友，还是有阳台的亲子家庭？','更在意羽毛拍得清楚，还是不在家也能看到来访？','多花多少钱，愿意把普通喂鸟器换成带相机的？','盒子正面放设备全貌，还是一只鸟的近景？'],
  ['谁更需要随身录音，经常外出的销售，还是写作者？','随手就能录，还是事后能整理，哪一点更值钱？','愿意为设备一次付费，还是为每月转写时长付费？','盒子上怎么让人一眼看懂，它能夹在衣领上？']
 ];
 const states=Array.from({length:4},()=>group(body,0,0,1.02));
 const people=states[0],price=states[2],pack=states[3];
 for(let i of [-1,1]){
  const p=group(people,i*1.51,-.28,.36);
  st.sphere(p,.357,i===1?st.lime:orange,0,.33,0);
  box(p,.97,.65,.5,.24,i===1?st.lime:orange,0,-.448,0);
 }
 price.position.set(1.01,-.39,1.89);price.rotation.z=.35;
 box(price,1.58,1.05,.13,.062,orange);
 text(price,'¥ ?',.76,1.03,.11,.02,.079,'white');
 cyl(price,.079,.034,inkMat(),-.602,0,.071,'z',18);
 function inkMat(){return flat(0x281b1b)}
 const carton=group(pack,-.02,-.01,-.12);
 box(carton,2.42,2.92,.9,.065,enamel);
 box(carton,2.42,.49,.919,.056,orange,0,1.21,.008);
 text(carton,'P A R K    P I C K S',.236,2.12,0,1.22,.476,'white');
 for(let i=0;i<25;i++)box(carton,.011+.025*Math.sin(i*7)**2,.216,.009,0,rubber,-.6+i*.049,-1.18,.456);
 const listing=group(pack,0,0,-.12);
 box(listing,3.67,2.72,.29,.134,chrome);
 box(listing,3.62,2.64,.23,.106,enamel,0,0,.078);
 box(listing,.54,.54,.1,.049,st.blue,-1.29,.91,.21);
 for(let j=0;j<5;j++)box(listing,.046,.1+.24*Math.sin(j*1.4)**2,.02,.01,ivory,-1.44+j*.075,.908,.273);
 text(listing,'Music',.337,1.01,-.42,.92,.21);
 box(listing,.86,.332,.06,.029,st.blue,1.048,.92,.208);
 text(listing,'GET',.226,.56,1.048,.916,.248,'white');
 box(listing,3.24,1.64,.038,.016,st.blue,0,-.294,.209);
 let cursor=0,step=0,until=0,clock=0,mode=-1,started=0,press;
 function change(next){
  step=next;until=clock+8
 }
 const ray=new T.Raycaster(),plane=new T.Plane(),point=new T.Vector3(),normal=new T.Vector3();
 function tap(e){
  const rect=canvas.getBoundingClientRect();
  ray.setFromCamera(new T.Vector2((e.clientX-rect.left)*2/rect.width-1,1-(e.clientY-rect.top)*2/rect.height),cam);
  normal.set(0,0,1).applyQuaternion(body.quaternion);
  plane.setFromNormalAndCoplanarPoint(normal,body.localToWorld(point.set(0,0,.15)));
  if(!ray.ray.intersectPlane(plane,point))return;
  body.worldToLocal(point);
  const next=Math.round(Math.atan2(point.x,point.y)*2/pi);
  change(step+(point.length()<2.25?1:((next-step)%4+6)%4-2))
 }
 canvas.onpointerdown=e=>{if(e.isPrimary){press=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}};
 canvas.onpointerup=e=>{
  if(!press)return;
  const dx=e.clientX-press[0],dy=e.clientY-press[1];press=null;
  if(Math.abs(dx)>18&&Math.abs(dx)>Math.abs(dy))change(step-Math.sign(dx));
  else if(Math.hypot(dx,dy)<10)tap(e)
 };
 canvas.onlostpointercapture=()=>press=null;
 canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Enter',' '].includes(e.key)){e.preventDefault();change(step+(e.key==='ArrowLeft'?-1:1))}};
 let wheelAt=-1000;
 canvas.addEventListener('wheel',e=>{if(e.ctrlKey||Math.abs(e.deltaX)<Math.max(4,1.45*Math.abs(e.deltaY)))return;
  e.preventDefault();if(e.timeStamp-wheelAt>310)change(step+Math.sign(e.deltaX));wheelAt=e.timeStamp
 },{passive:false});
 function resize(w,h){
  renderer.setPixelRatio(Math.min(2,devicePixelRatio,1750/w));renderer.setSize(w,h,false);
  const span=Math.max(9.68,10.15*w/h);
  cam.left=-span/2;cam.right=span/2;cam.top=span*h/w/2;cam.bottom=-cam.top;
  cam.position.set(0,0,28);cam.updateProjectionMatrix()
 }
 function draw(t,yaw,entry){
   const n=+issues.dataset.issue;
   const dt=Math.min(.085,Math.max(0,t-clock));clock=t;
   if(current!==n){current=n;display.switchTo(n);mode=-1;cursor=step=0;until=t+4.5}
   if(t&&t>until&&Math.abs(entry)<.47){step++;until=t+4.75}
   cursor+= (step-cursor)*(t?1-Math.exp(-dt*9):1);
   const i=(Math.round(cursor)%4+4)%4;
   if(mode!==i){
    mode=i;started=t;carton.visible=n!==0;listing.visible=n===0;states.forEach((v,j)=>v.visible=j===i);
    document.getElementById('meterLabel').textContent=names[n]+'　/　'+labels[i]+'验证';
    document.getElementById('meterPrompt').textContent=questions[n][i];
    canvas.setAttribute('aria-label',labels[i]+'，'+questions[n][i]+' 左右滑动或点刻度切换。');
    if(t)document.querySelector('.dialNote').animate([{opacity:.4,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:270})
   }
   const a=t?Math.exp(-Math.max(0,t-started)*7):0;
   const obj=display.objects[n],factor=[.56,.95,.78,n===0?.56:.45][i]*(1-a*.14);
   obj.scale.setScalar([.54,.592,.582][n]*factor);
   obj.position.y=[.04,-.07,-.48][n]*factor;
   obj.rotation.x=[-.29,.15,-.19][n];obj.rotation.y=[-.2,-.24,-.19][n];
   body.rotation.set(.06+entry*.19,-.20+entry*.3+.072*Math.sin(.7*t),-.03);
   body.position.x=-entry*.62;
   holder.position.set(i===2?-.25:0,i===2?.29:i===3?(n===0?-.31:-.1):i===0?.14:0,i===3?1.87:1.09);
   holder.rotation.set(0,.29+.11*Math.cos(.8*t),i===3?-.08:-.05+a*.28);
   pack.rotation.y=.12;pack.rotation.z=-.08;
   states[i].scale.setScalar(1-.26*a);
   needle.rotation.z=-cursor*pi/2;
   meters.forEach((m,i)=>{
    const x=i*tau/96,f=Math.cos(x-needle.rotation.z);
    const h=.046+(.04+.26*(.5+.5*Math.cos(x*5-t*1.2))+.34*Math.max(0,f)**9)*(.21+.79*Math.sin(i*1.354+t*1.7)**2);
    m.scale.y=h/.08;m.position.y=2.65-h/2
   });
   renderer.render(scene,cam)
 }
 return {resize,draw}
}
