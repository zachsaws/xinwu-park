import * as T from './vendor/three.module.js';
import {RoundedBoxGeometry} from './vendor/RoundedBoxGeometry.js';

export function studio(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-8,8,5,-5,.01,120);
 const pi=Math.PI, tau=pi*2, mix=T.MathUtils.lerp;
 const group=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
 const create=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
 const mat=(color,metalness=0,roughness=.35,props={})=>new T.MeshStandardMaterial({color,metalness,roughness,...props});
 const flat=color=>new T.MeshBasicMaterial({color});
 const box=(p,w,h,d,r,m,...xyz)=>create(p,r?new RoundedBoxGeometry(w,h,d,r>.5?10:4,r):new T.BoxGeometry(w,h,d),m,...xyz);
 const cyl=(p,r,h,m,x,y,z,axis='y',n=48)=>{const o=create(p,new T.CylinderGeometry(r,r,h,n),m,x,y,z);if(axis==='z')o.rotation.x=pi/2;if(axis==='x')o.rotation.z=pi/2;return o};
 const sphere=(p,r,m,...xyz)=>create(p,new T.SphereGeometry(r,32,24),m,...xyz);
 const tube=(p,v,r,m)=>create(p,new T.TubeGeometry(new T.CatmullRomCurve3(v.map(a=>new T.Vector3(...a))),52,r,12),m);
 const texture=(w,h,draw)=>{let a=document.createElement('canvas');a.width=w;a.height=h;let c=a.getContext('2d');draw(c,w,h);let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
 function decal(p,w,h,x,y,z,draw,px=512){
   const t=texture(px,Math.round(px*h/w),draw);
   const o=create(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}),x,y,z);return o
 }
 function text(p,word,size,w,x,y,z,col='#212328'){
  return decal(p,w,size,x,y,z,(c,a,b)=>{c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.font='bold '+b*.83+'px Arial';c.fillText(word,a/2,b*.53,a)})
 }
 // Equirectangular lighting studio, drawn locally for consistent highlights on all parts.
 const env=texture(1024,512,(c,w,h)=>{
   let g=c.createLinearGradient(0,0,0,h);for(let [t,k] of [[0,'#ffffff'],[.36,'#a9b8cf'],[.485,'#343944'],[.50,'#16191d'],[.53,'#f3f4f7'],[.73,'#adb2ba'],[1,'#777e88']])g.addColorStop(t,k);
   c.fillStyle=g;c.fillRect(0,0,w,h);
   for(let x of [8,248,492,620,900]){c.fillStyle='#16171b';c.fillRect(x-4,126,25,120);c.fillStyle='#fff';c.fillRect(x,80,70,155);c.fillRect(x+75,80,8,155)}
   c.fillStyle='white';c.fillRect(0,92,w,45);c.fillRect(0,243,w,5);
 });
 env.mapping=T.EquirectangularReflectionMapping;scene.environment=env;scene.environmentIntensity=1.16;
 const key=new T.DirectionalLight(0xfff5e8,1.86);key.position.set(-5,9,4);scene.add(key);
 const edge=new T.DirectionalLight(0xeaf3ff,2.2);edge.position.set(3,4,-6);scene.add(edge);
 const fill=new T.HemisphereLight(0xffffff,0xffe3c2,.38);scene.add(fill);
 const silver=mat(0xe1e3e7,.91,.235),chrome=mat(0xdadfe3,.98,.092),snow=mat(0xe9e8df,.06,.33),ivory=mat(0xfcfaf5,.08,.26),dark=mat(0x202329,.2,.29),rubber=mat(0x121316,.04,.59),glass=mat(0x04050a,.44,.185,{envMapIntensity:.42}),orange=mat(0xff5500,.14,.245),deep=mat(0xaa2500,.17,.28),navy=mat(0x112fda,.15,.24),blue=mat(0x1c46ff,.15,.2),lime=mat(0xd4fc3e,.04,.28);
 const shadowMap=texture(256,256,(c)=>{let g=c.createRadialGradient(128,128,0,128,128,128);for(let [i,a] of [[0,.97],[.32,.75],[.6,.27],[1,0]])g.addColorStop(i,'rgba(14,17,28,'+a+')');c.fillStyle=g;c.fillRect(0,0,256,256)});
 function shadow(p,w,d,x=0,z=0,y=.015,opacity=.75){let q=create(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:shadowMap,transparent:true,opacity,depthWrite:false}),x,y,z);q.rotation.x=-pi/2;return q}
 function screw(p,x,y,z){cyl(p,.043,.014,chrome,x,y,z,'z',16);box(p,.048,.012,.009,0,dark,x,y,z+.01).rotation.z=.6}
 return {renderer,scene,cam,group,create,mat,flat,box,cyl,sphere,tube,texture,decal,text,key,edge,fill,silver,chrome,snow,ivory,dark,rubber,glass,orange,deep,navy,blue,lime,shadow,screw,pi,tau}
}
export function collection(st){
 const {renderer,scene,cam,group,create,mat,flat,box,cyl,sphere,tube,texture,decal,text,key,edge,fill,silver,chrome,snow,ivory,dark,rubber,glass,orange,deep,navy,blue,lime,shadow,screw,pi,tau}=st;
 const headParts={};
 function robot(p){
   shadow(p,4.8,2.9,.3,-.14);shadow(p,2.6,2.25,0,0,.025,.95);
   const body=group(p);body.rotation.y=-.16;
   cyl(body,1.01,.12,rubber,0,.085,0);cyl(body,1.02,.11,silver,0,.17,0);
   box(body,2.14,.85,1.78,.39,orange,0,.59,0);
   cyl(body,.73,.09,deep,0,.99,0);cyl(body,.626,.28,chrome,0,1.105,0);
   box(body,.41,.12,.042,.021,deep,0,.55,.89);
   box(body,.32,.044,.022,.011,flat(0xffefbf),0,.55,.915);
   for(let side of [-1,1])for(let j=0;j<6;j++)cyl(body,.024,.018,deep,side*1.066,.57,-.25+j*.1,'x',12);
   let head=headParts.head=group(body,0,2.22,0);head.rotation.z=-.12;
   box(head,3.04,2.19,1.86,.64,orange,0,0,0);
   box(head,2.925,2.066,1.48,.59,deep,0,0,.26);
   box(head,2.914,2.05,1.46,.58,orange,0,0,.29);
   box(head,2.703,1.805,1.19,.539,rubber,0,.01,.595);
   box(head,2.60,1.71,1.22,.532,glass,0,.01,.622);
   let eyes=headParts.eyes=group(head,0,0,1.237);
   for(const s of [-1,1]){
    cyl(head,.501,.15,deep,s*1.49,.02,0,'x');cyl(head,.47,.196,silver,s*1.524,.02,0,'x');
    cyl(head,.422,.16,orange,s*1.588,.02,0,'x');cyl(head,.3,.024,deep,s*1.67,.02,0,'x');cyl(head,.275,.03,orange,s*1.684,.02,0,'x');
    let e=box(eyes,.224,.557,.23,.112,flat(0xfff9e6),s*.455,.026,0);e.scale.z=.20;
   }
   let crown=group(head,0,1.097,0);cyl(crown,.355,.042,deep,0,0,0);cyl(crown,.314,.082,ivory,0,.038,0);
   for(let i=-2;i<=2;i++)cyl(head,.025,.018,deep,i*.10,-.974,.766,'z',12);
   headParts.pivot=body;headParts.crown=crown;
 }
 function audio(p){
   shadow(p,4.45,2.35,.32,-.18);shadow(p,3.35,1.6,0,0,.025);
   const a=group(p);a.rotation.y=.39;a.rotation.z=-.06;a.position.y=.07;
   for(let i=-1;i<=1;i++){
    const path=[[-1.17,1.25,i*.24],[-1.23,2.1,i*.24],[-.92,2.72,i*.24],[0,3.04,i*.24],[.92,2.72,i*.24],[1.23,2.1,i*.24],[1.17,1.25,i*.24]];
    tube(a,path,.056,chrome);
   }
   tube(a,[[-1.208,2.1,0],[-.93,2.7,0],[0,3,0],[.93,2.7,0],[1.208,2.1,0]],.185,navy).scale.z=1.78;
   for(const s of [-1,1]){
    let cup=group(a,1.008*s,.892,0);cup.rotation.z=-s*.29;
    box(cup,.28,.52,.57,.113,chrome,0,.88,0);
    box(cup,.78,1.72,1.4,.38,navy,0,0,0);
    let pad=cyl(cup,.68,.30,blue,.30*s,.02,0,'x');pad.scale.x=1.14;
    const disk=cyl(cup,.5,.12,silver,s*.465,0,0,'x');disk.scale.x=1.17;
    const foam=create(cup,new T.TorusGeometry(.54,.204,18,56),mat(0x121d66,0,.76),-.382*s,0,0);foam.rotation.y=pi/2;foam.scale.y=1.29;
    cyl(cup,.122,.083,orange,0,.22,.708,'z');
   }
 }
 function synth(p){
   shadow(p,4.7,2.42,.15,-.25);shadow(p,3.7,1.38,0,.31,.03,.87);
   let a=group(p,0,1.145,0);a.rotation.order='YXZ';a.rotation.y=-.34;a.rotation.x=-.49;
   box(a,3.48,2.41,.55,.19,silver);box(a,3.455,2.4,.39,.17,snow,0,0,.119);
   for(let x of [-1.52,1.52])for(let y of [-1,1])screw(a,x,y,.315);
   box(a,1.515,.699,.064,.032,rubber,-.61,.617,.331);
   decal(a,1.35,.53,-.61,.61,.368,(c,w,h)=>{
    c.fillStyle='#ecfe9a';c.font='bold 58px monospace';c.fillText('PLAY',12,68);
    for(let j=0;j<50;j++)c.fillRect(7+j*10,131-22*Math.sin(j*.4)*Math.cos(j*.13),7,6);
    c.fillStyle='#ff5e00';c.fillRect(320,30,174,38)
   });
   for(let j=0;j<3;j++){
    let x=.48+j*.456;cyl(a,.196,.122,dark,x,.645,.365,'z');
    cyl(a,.179,.217,[chrome,orange,blue][j],x,.645,.485,'z');
    box(a,.024,.144,.011,0,flat(0x151515),x,.714,.596).rotation.z=(j-1)*.49;
   }
   for(let j=0;j<8;j++)for(let k=0;k<2;k++){
    const x=-1.2575+j*.359,y=-.685+k*.50;
    box(a,.337,.436,.09,.042,mat(0x848485),x,y,.35);
    box(a,.303,.40,.153,.061,k?[0,2,3,5,6].includes(j)?dark:j===7?orange:silver:ivory,x,y,.447);
   }
   text(a,'P A R K   –   0 8',.094,.844,.838,1.015,.32);
 }
 function speaker(p){
    shadow(p,3.85,2.26);shadow(p,2.61,2,0,0,.022,.95);
    const a=group(p);a.rotation.y=-.27;
    cyl(a,1.10,.195,rubber,0,.146,0);
    cyl(a,1.15,2.38,lime,0,1.42,0,'y',72);
    let grid=texture(128,128,(c)=>{c.fillStyle='#d7ef44';c.fillRect(0,0,128,128);c.fillStyle='#35401a';for(let i=0;i<8;i++)for(let j=-1;j<9;j++){c.beginPath();c.arc(j*16+(i%2)*8,i*16+8,5.8,0,tau);c.fill()}});
    grid.wrapS=grid.wrapT=T.RepeatWrapping;grid.repeat.set(17,5);
    cyl(a,1.166,1.97,mat(0xffffff,.15,.49,{map:grid}),0,1.32,0,'y',96);
    cyl(a,1.17,.14,chrome,0,2.52,0);cyl(a,1.16,.074,dark,0,2.615,0);
    cyl(a,.35,.21,silver,0,2.738,0);
    box(a,.68,.33,.12,.06,dark,0,1.6,1.16);text(a,'Hi.',.245,.43,0,1.6,1.228,'white');
 }
 function software(p){
   shadow(p,3,2,.24,0);let f=group(p,0,1.58,0);f.rotation.y=.3;f.rotation.z=.1;
   box(f,2.57,2.68,.61,.295,chrome);
   box(f,2.51,2.62,.53,.261,glass,0,0,.062);
   for(let i=-5;i<=5;i++)box(f,.124,.31+1.32*Math.abs(Math.sin(.85*i+.65))*Math.cos(i*.244),.13,.062,i<0?lime:ivory,i*.177,0,.35);
   headParts.wave=f;
 }
 const objects=[robot,synth,speaker,software,audio].map(make=>{let q=group(scene);make(q);return q});
 return {objects,headParts}
}
export function stage(canvas){
 const st=studio(canvas), {renderer,scene,cam,group,create,mat,box,chrome,dark,silver,orange,rubber,key,edge,tau}=st;
 const {objects,headParts}=collection(st);
 const R=20,step=4.32;
 const track=group(scene,0,0,-R),belt=group(track);
 // Segmented annular turntable. The bevels catch the light as it travels.
 const N=112, delta=tau/N;
 function segment(r1,r2,h,depth,material,angle,len,root){
    const pts=[new T.Vector2(r1,h-depth),new T.Vector2(r1,h),new T.Vector2(r2-.028,h),new T.Vector2(r2-.005,h-.011),new T.Vector2(r2,h-.033),new T.Vector2(r2,h-depth),new T.Vector2(r1,h-depth)];
    return create(root,new T.LatheGeometry(pts.reverse(),Math.ceil(len*45),angle,len),material);
 }
 const pearl=mat(0xe5e6e7,.52,.3);
 segment(R-2.14,R+2.14,-.01,.28,dark,-1,2,track);
 for(let i=-24;i<24;i++)segment(R-2.12,R+2.17,0,.256,pearl,i*delta,delta-.00065,belt);
 segment(R+2.02,R+2.2,-.258,.086,chrome,-1,2,track);
 segment(R+2.02,R+2.193,-.334,.115,orange,-1,2,track);
 segment(R+2.02,R+2.215,-.444,.26,silver,-1,2,track);
 segment(R+2.02,R+2.13,-.7,.057,rubber,-1,2,track);
 for(let i=-15;i<=15;i++){
    const g=group(belt);g.rotation.y=i*delta;
    box(g,.29,.009,.046,0,i%4===0?orange:rubber,0,.006,R+1.8);
    for(let k=0;k<4;k++)box(g,.016,.005,.098,0,dark,.19+k*.054,.006,R+1.8)
 }
 let W,H;
 function resize(w,h){W=w;H=h;renderer.setPixelRatio(Math.min(devicePixelRatio,1.75,2300/w));renderer.setSize(w,h,false)}
 function draw(t,travel,tilt){
   const aspect=W/H,phone=aspect<.84;
   const width=Math.min(20.8,Math.max(5.15,aspect*9.93));
   const height=width/aspect,base=phone?.761:.749;
   cam.left=-width*.5;cam.right=width*.5;cam.top=base*height;cam.bottom=cam.top-height;
   cam.position.set(0,7.65,31);cam.lookAt(0,0,0);cam.updateProjectionMatrix();
   belt.rotation.y=travel*step/R%(delta*4);
   objects.forEach((p,i)=>{
     const a=(((i+travel+2.5)%5+5)%5-2.5)*step/R;
     p.position.set(R*Math.sin(a),0,R*Math.cos(a)-R);p.rotation.y=a;
     p.visible=Math.abs(p.position.x)<width/2+2.4;
   });
   const {head,eyes,pivot,wave}=headParts;
   head.rotation.y=.21*Math.sin(t*.93)+tilt*.33;head.rotation.z=-.095+.067*Math.cos(t*1.43);
   head.rotation.x=-.085+.045*Math.sin(t*1.42);pivot.rotation.y=-.25;
   eyes.position.x=.067*Math.sin(t*1.55);eyes.scale.y=.08+.92*Math.min(1,Math.abs(Math.sin(t*1.08+.77))*10);
   wave.position.y=1.63+.14*Math.sin(t*2.34);
   key.color.setRGB(1,.96,.89);key.intensity=1.68;scene.environmentIntensity=1.08;edge.intensity=2.08;
   renderer.render(scene,cam)
 }
 // Pick the actual displayed mesh, not a hard-coded screen region.
 const ray=new T.Raycaster();
 function pick(x,y){
  ray.setFromCamera(new T.Vector2(x*2-1,1-y*2),cam);
  const hits=ray.intersectObjects(objects.filter(o=>o.visible),true).filter(h=>!h.object.material.transparent);
  if(!hits.length)return -1;
  let p=hits[0].object;while(p.parent&&p.parent!==scene)p=p.parent;
  return objects.indexOf(p)
 }
 return {resize,draw,pick}
}
