import * as T from './vendor/three.module.js';

import {studio} from './stage.js';

export function sculpture(el){
 const st=studio(el);
 const {renderer,scene,cam,group,create,mat,box,cyl,sphere,key,edge,silver,chrome,ivory,dark,orange,blue,navy,shadow,pi,tau}=st;
 const root=group(scene);
 
 const talking=true;
 const motion=conversation();
 key.position.set(-4,8,6);key.intensity=1.8;edge.intensity=1.9;
 let span,width,height;
 function resize(w,h){
  width=w;height=h;
  renderer.setPixelRatio(Math.min(devicePixelRatio,2,1900/w));
  renderer.setSize(w,h,false);
  span=Math.max(talking?9.65:10.5,(talking?10.7:12.25)*h/w);
  cam.left=-span*w/h/2;cam.right=-cam.left;cam.top=span/2;cam.bottom=-cam.top;
  cam.position.set(0,1.8,24);cam.lookAt(0,0,0);cam.updateProjectionMatrix();
 }
 function draw(t,angle,entry,...args){
   motion(t,angle,entry,...args);
   renderer.render(scene,cam)
 }
 function conversation(){
  const porcelain=mat(0xfdfbf8,.095,.225),red=mat(0xff4300,.1,.235);
  function solid(shape,depth,bevel,p,material){
   const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:14,curveSegments:38});
   g.translate(0,0,-depth/2);
   return create(p,g,material)
  }
  // Tangent curves roll into a soft tail, leaving room for the bevel.
  const bubble=new T.Shape();
  bubble.moveTo(-2.72,.12);
  bubble.bezierCurveTo(-2.72,1.39,-1.45,2.04,0,2.04);
  bubble.bezierCurveTo(1.56,2.04,2.72,1.2,2.72,.12);
  bubble.bezierCurveTo(2.72,-1.11,1.37,-1.84,-.09,-1.84);
  bubble.bezierCurveTo(-.5,-1.84,-.59,-1.74,-.9,-1.93);
  bubble.bezierCurveTo(-1.33,-2.18,-1.85,-2.29,-2.07,-2.31);
  bubble.bezierCurveTo(-1.93,-2.071,-1.57,-1.59,-1.89,-1.36);
  bubble.bezierCurveTo(-2.38,-1.02,-2.72,-.59,-2.72,.12);
  const a=group(root,-1.08,1.32,-.49),b=group(root,1.63,-1.39,1.12);
  solid(bubble,.45,.32,a,red);
  const other=solid(bubble,.46,.32,b,porcelain);other.scale.x=-1;
  b.scale.setScalar(.777);
  const dots=[-1,0,1].map(i=>sphere(a,.38,porcelain,i*1.23,.12,.545));
  const heart=new T.Shape();
  heart.moveTo(0,-1.01);
  heart.bezierCurveTo(-.36,-.73,-1.22,-.1,-1.22,.49);
  heart.bezierCurveTo(-1.22,1.17,-.38,1.42,0,.81);
  heart.bezierCurveTo(.38,1.42,1.22,1.17,1.22,.49);
  heart.bezierCurveTo(1.22,-.1,.36,-.73,0,-1.01);
  const heartMark=solid(heart,.12,.13,b,blue);heartMark.position.z=.62;
  const bead=sphere(root,.48,orange,3.42,1.74,.09);
  const bead2=sphere(root,.28,chrome,-3.24,-1.99,0);
  const shade=shadow(scene,9,6,.23,.1,-4.03,.27);
  shade.rotation.x=-1.36;
  return (t,angle,y)=>{
   root.rotation.y=angle+.075*Math.sin(t*.98)+y*.6;
   a.rotation.set(-.13,.34,.158+.045*Math.sin(t*.88));
   b.rotation.set(.08,-.39,-.176+.045*Math.cos(t*.94));
   a.position.y=1.31+.15*Math.sin(t*1.6);
   b.position.y=-1.38+.14*Math.sin(t*1.6+1.46);
   dots.forEach((dot,i)=>{dot.position.y=.12+.29*Math.pow(Math.max(0,Math.cos(t*3.15-i*.92)),4)});
   bead.position.y=1.73+.21*Math.sin(t*1.33);bead2.position.y=-1.89+.14*Math.cos(t*1.9);
   heartMark.scale.setScalar(1+.094*Math.max(0,Math.sin(t*3.15+2))**6);
  }
 }
 return {resize,draw}
}
