import * as T from './vendor/three.module.js';
import {studio,collection} from './stage.js';
const V=T.Vector3;
export function park(canvas){
 const st=studio(canvas),{renderer,scene,cam,group,mat,flat,box,cyl,sphere,tube,decal,text,key,edge,silver,chrome,snow,ivory,dark,rubber,glass,orange,deep,blue,lime,shadow,pi,tau}=st;

 const model=group(scene),milk=mat(0xf8f7f2,.04,.52),chalk=mat(0xd0d5e0,.15,.42),red=mat(0xfe4103,.1,.36),cobalt=mat(0x0c35e9,.14,.29),gold=mat(0xffca16),mint=mat(0x82cdac),lilac=mat(0xab92fb),lit=flat(0xfff8da);
 key.position.set(-6,10,4);key.intensity=2.0;edge.intensity=1.2;
 renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;renderer.shadowMap.type=T.PCFSoftShadowMap;key.castShadow=true;
 Object.assign(key.shadow.camera,{left:-9,right:9,top:8,bottom:-8,near:.1,far:28});key.shadow.mapSize.set(1536,1536);key.shadow.bias=-.00025;key.shadow.normalBias=.012;
 // Raised slab, perimeter stripe and tiled floor.
 shadow(model,19,15,.58,.2,-.61,.6);
 box(model,11.5,.52,8.6,.23,silver,0,-.32,0);
 box(model,11.44,.115,8.5,.055,orange,0,-.135,0);
 box(model,11.52,.204,8.61,.10,milk,0,-.055,0);
 for(let i=-5;i<=5;i++)box(model,.009,.004,8.36,0,chalk,i,.05,0);
 for(let i=-4;i<=4;i++)box(model,11.29,.004,.009,0,chalk,0,.05,i);
 box(model,3.56,.19,.71,.075,silver,0,-.475,4.61);
 box(model,3.47,.16,.49,.062,snow,0,-.29,4.5);
 // Back wall and a deep orange arched entrance.
 box(model,11.46,4.74,.32,.145,milk,0,2.39,-4.05);
 box(model,.27,3.67,4.58,.123,chalk,-5.56,1.84,-1.62);
 for(let x of [-5.1,-2.33,.44,3.21])box(model,.022,4.5,.025,0,silver,x,2.34,-3.89);
 function arch(parent,x,y,z,r,h,d,col){
  const p=group(parent,x,y,z);
  box(p,r*2,h,d,.018,col,0,h/2,0);
  const top=cyl(p,r,d,col,0,h,0,'z',72);return p
 }
 arch(model,-3.45,.04,-3.52,1.59,2.12,.73,red);
 arch(model,-3.45,.04,-3.154,1.238,2.1,.023,deep);
 arch(model,-3.45,.04,-3.133,1.13,2.09,.021,dark);
 for(let i=0;i<5;i++)box(model,2.2,.04,.25,0,silver,-3.45,.087,-3.01+.252*i);
 const sign=group(model,-.77,3.90,-3.68);sign.scale.setScalar(.8);
 arch(sign,-.665,-.427,0,.372,.258,.14,rubber);
 box(sign,.299,.405,.1,.002,milk,-.665,-.244,.08);
 sphere(sign,.155,orange,-.325,.34,.085);
 const wordImg=new Image();wordImg.src='media/wordmark.svg';
 const word=decal(sign,2.45,.622,1.21,0,.033,()=>{},1024);
 const paint=()=>{const t=word.material.map,c=t.image.getContext('2d');c.drawImage(wordImg,0,0,t.image.width,t.image.height);t.needsUpdate=true};
 if(wordImg.complete&&wordImg.naturalWidth)paint();else wordImg.onload=paint;
 text(model,'X I N W U   P A R K',.177,1.53,.22,3.43,-3.64);
 // Product library. Each shelf has a different mix of boxed goods, players and speakers.
 const wall=group(model,3.58,0,-3.21);
 box(wall,3.82,3.61,.28,.095,silver,0,1.91,-.34);
 const range=[ivory,cobalt,orange,lilac,rubber,ivory,gold,mint];
 for(let y=0;y<4;y++){
  const level=.5+y*.75;
  box(wall,3.95,.115,1,.036,snow,0,level,0);
  box(wall,3.82,.034,.04,.01,lit,0,level-.056,.477);
  for(let j=0;j<7;j++){
   const x=(j-3)*.522,k=j+y*7,h=.378+Math.sin(k*18)*.082;
   const col=range[(k+3*y)%8];
   const p=group(wall,x,level+.06,.05);
   if(k%4===1){
    cyl(p,.186,.436,col,0,.222,0);
    cyl(p,.176,.027,rubber,0,.448,0);
    cyl(p,.067,.027,silver,0,.475,0);
   }else{
    box(p,.43,h,.32,.034,col,0,h/2,0);
    if(k%3)cyl(p,.119,.026,k%2?rubber:milk,0,h/2,.165,'z',22);
    else box(p,.26,.037,.018,.006,ivory,0,h*.64,.165);
   }
  }
 }
 box(wall,3.97,.38,.91,.05,ivory,0,.227,-.04);
 text(wall,'P A R K    /    S E L E C T',.196,2.59,0,3.52,-.17);
 // Concentric listening island.
 const table=group(model,.25,.01,.24);
 shadow(table,6.54,6.1,.16,0,.06,.66);
 cyl(table,2.02,1.02,silver,0,.54,0,'y',96);
 cyl(table,2.04,.13,red,0,.94,0,'y',96);
 cyl(table,2.095,.145,ivory,0,1.06,0,'y',96);
 cyl(table,1.26,.47,silver,0,1.35,0,'y',96);
 cyl(table,1.288,.084,red,0,1.615,0,'y',96);
 cyl(table,1.27,.043,snow,0,1.68,0,'y',96);
 const podium=group(table,0,1.71,0);
 const samples=collection(st).objects;let current=-1,since=0;
 for(const o of samples){podium.add(o);o.visible=false}
 function keyset(p,x,y,z,rot){
  let a=group(p,x,y,z);a.rotation.y=rot;
  box(a,1.19,.16,.66,.047,red,0,.08,0);
  for(let i=-6;i<=6;i++){
   box(a,.079,.071,.297,.009,ivory,i*.085,.182,.131);
   if(i%3!==0)box(a,.044,.082,.176,.008,rubber,i*.085-.04,.219,.06)
  }
  for(let i=0;i<6;i++)cyl(a,.047,.112,dark,.17*i-.42,.21,-.156);
 }
 keyset(table,0,1.14,1.64,0);keyset(table,1.56,1.14,-.51,1.83);
 function phones(root,x,y,z,col,scale=1){
  const p=group(root,x,y,z);p.scale.setScalar(scale);
  cyl(p,.29,.044,silver,0,0,0);cyl(p,.032,.89,chrome,0,.46,0);cyl(p,.108,.18,rubber,0,.89,0,'z');
  tube(p,[[-.38,.55,0],[-.3,.942,0],[0,1.08,0],[.3,.942,0],[.38,.55,0]],.077,col);
  for(const side of [-1,1]){cyl(p,.252,.192,col,.357*side,.46,0,'x');cyl(p,.234,.1,rubber,.225*side,.46,0,'x')}
 }
 phones(table,-1.38,1.17,.82,cobalt,.85);phones(table,1.45,1.17,.83,orange,.82);
 // Recessed listening nook, stools and a rack of records.
 const nook=group(model,-3.86,0,1.3);
 cyl(nook,1.53,.12,cobalt,0,.11,0);
 box(nook,.85,.87,2.56,.097,silver,-.89,.615,0);
 box(nook,1.04,.132,2.76,.06,ivory,-.89,1.087,0);
 phones(nook,-.96,1.18,.598,orange,.8);phones(nook,-.91,1.18,-.55,dark,.79);
 for(let i of [-1,1]){
   const stool=group(nook,.47,.2,.62*i);
   cyl(stool,.36,.059,silver,0,0,0);cyl(stool,.086,.54,chrome,0,.288,0);
   cyl(stool,.408,.157,orange,0,.577,0)
 }
 const rack=group(model,4.05,0,1.21);rack.rotation.y=-.26;
 box(rack,1.81,1.03,1.49,.103,cobalt,0,.571,0);
 box(rack,1.88,.111,1.55,.049,ivory,0,1.086,0);
 for(let i=0;i<6;i++)box(rack,.77,.65,.065,.025,range[i],-.415,1.417,.3-i*.138).rotation.x=-.22;
 box(rack,.66,.73,.1,.049,rubber,.46,1.503,0).rotation.x=-.27;
 box(rack,.562,.629,.051,.025,lime,.46,1.528,.071).rotation.x=-.27;
 text(rack,'P A R K',.204,1,.01,.62,.747,'white');
 // Small indoor tree, molded pots, low gallery rail.
 for(const [x,z,scale] of [[-1.5,-2.57,.91],[4.84,2.87,.69]]){
  const tree=group(model,x,.04,z);tree.scale.setScalar(scale);
  cyl(tree,.39,.65,ivory,0,.34,0);cyl(tree,.34,.035,dark,0,.67,0);
  for(let i=0;i<12;i++){
   let a=i*2.4,leaf=sphere(tree,.22,mat(i%2?0x588d3d:0x82ac46),.26*Math.cos(a),.96+i*.036,.26*Math.sin(a));
   leaf.scale.set(.69,2.03,.61);leaf.rotation.z=-Math.cos(a)*.89;leaf.rotation.x=Math.sin(a)
  }
 }
 model.traverse(o=>{if(o.isMesh&&!o.material.transparent){o.castShadow=true;o.receiveShadow=true}});
 const target=new V(0,1.65,0),eye=new V();
 let W,H;
 function resize(w,h){W=w;H=h;renderer.setPixelRatio(Math.min(devicePixelRatio,1.8,2000/w));renderer.setSize(w,h,false)}
 function draw(t,yaw,entry,choice){
  const angle=.48+yaw+.10*entry,pitch=.465;
  const ratio=W/H,span=Math.max(15.6,11.8*ratio);
  if(current!==choice){
    samples.forEach((o,i)=>o.visible=i===choice);
    current=choice;since=t;renderer.shadowMap.needsUpdate=true
  }
  podium.rotation.y=.34+.14*Math.sin(t*.86);
  podium.scale.setScalar([.78,.74,.91,.85,.82][choice]);
  podium.position.y=1.71+(t?Math.max(0,1-(t-since)*3)**2*.38:0);
  cam.left=-span/2;cam.right=span/2;cam.top=span/ratio/2;cam.bottom=-cam.top;
  eye.set(Math.sin(angle)*Math.cos(pitch),Math.sin(pitch),Math.cos(angle)*Math.cos(pitch));
  cam.position.copy(target).addScaledVector(eye,28);cam.lookAt(target);cam.updateProjectionMatrix();
  renderer.render(scene,cam);
 }
 return {resize,draw}
}
