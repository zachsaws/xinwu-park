import {exhibition} from './objects.js';
const editions=[
 {
  title:['把一声叮，','弹成一首歌。'],copy:['想写歌，手边却没有乐器？','用手机录下杯子轻碰的声音，就有了自己的乐器。'],
  product:'Ableton Note　/　音乐创作应用',url:'https://www.ableton.com/en/note/',
  why:'同一个杯子，怎么敲出八个音？录一次就够了。Note 能把同一段声音放到不同音高上。',
  interaction:['♪','敲一下杯子','再点琴键，听它变成旋律','公园琴，点琴键或按数字键 1 至 8 演奏']
 },
 {
  title:['你上班时，','谁来过阳台？'],copy:['想看鸟，又没空守在窗边？','小鸟一来，喂鸟器就自动录像，发来手机提醒。'],
  product:'Birdfy Feeder　/　智能喂鸟器',url:'https://www.birdfy.com/products/birdfy-feeder',
  why:'隔着窗拍鸟，常常只拍到一个小黑点。把镜头挪到食槽边，连鸟嘴衔起的那粒籽都能凑近看。',
  interaction:['◉','看看谁来了','模拟来访特写','点击喂鸟器，模拟鸟儿来访并查看特写']
 },
 {
  title:['灵感来了，','不用掏手机。'],copy:['散步时想到一句好开头，按下衣领上的录音夹。','说完继续走，回到桌前就能把录音转成文字。'],
  product:'Plaud NotePin　/　穿戴式 AI 录音设备',url:'https://www.plaud.ai/products/plaud-notepin',
  why:'少了掏手机、解锁、找应用的几步。想法还没来得及溜走，第一句话已经记下来了。',
  interaction:['✳','记个点子','模拟语音转写，无需录音','点击录音夹，查看灵感转写示例']
 }
];
const $=q=>document.querySelector(q);
let context;
export function perform(index,delay=0){
 try{
  context??=new AudioContext();
  if(context.state==='suspended')context.resume().catch(()=>{});
  const t=context.currentTime+delay;
  if(index===13){
   for(const [a,f,end,d] of [[0,1750,2500,.094],[.123,2550,1960,.15],[.3,1780,3350,.115],[.46,2550,1620,.17]]){
    const o=context.createOscillator(),v=context.createGain();
    o.frequency.setValueAtTime(f,t+a);o.frequency.exponentialRampToValueAtTime(end,t+a+d);
    v.gain.setValueAtTime(0,t+a);v.gain.linearRampToValueAtTime(.034,t+a+.025);v.gain.exponentialRampToValueAtTime(.0001,t+a+d);
    o.connect(v).connect(context.destination);o.start(t+a);o.stop(t+a+d+.01)
   }
  }else{
   const f=[261.63,293.66,329.63,349.23,392,440,493.88,523.25,277.18,311.13,369.99,415.30,466.16][index];
   for(const [partial,gain,decay] of [[2,.103,1.45],[4.72,.024,.67],[6.08,.015,.38],[8.43,.008,.093]]){
    const o=context.createOscillator(),v=context.createGain();o.frequency.value=f*partial;
    v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(gain,t+.007);v.gain.exponentialRampToValueAtTime(.00005,t+decay);
    o.connect(v).connect(context.destination);o.start(t);o.stop(t+decay+.01)
   }
  }
 }catch{$('#hint').textContent='此浏览器未启用声音，可继续浏览选品'}
}
export function picks(){
 const host=$('#picks'),surface=$('#exhibit'),buttons=[...$('#topics').children],action=$('#tryIt');
 let index=0,display,failed=false,playing=false,version=0,visible=false;
 new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(!visible){version++;playing=false}},{rootMargin:'60px'}).observe(host);
 function twoLines(el,pair){el.replaceChildren(pair[0],document.createElement('br'),pair[1])}
 function switchTo(n){

  index=n;version++;playing=false;host.dataset.issue=n;
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
  const e=editions[n], [symbol,label,hint,aria]=e.interaction;
  $('#editionName').textContent=['SOUND PLAY','BIRD WATCHING','FIELD NOTES'][n];
  $('#editionNo').textContent='Nº 0'+(n+1);
  $('#editionLabel').textContent=buttons[n].textContent;
  twoLines($('#storyTitle'),e.title);twoLines($('#storyText'),e.copy);
  $('#issue').textContent='VOL. 0'+(n+1);$('#brandLink').textContent=e.product+' ↗';$('#brandLink').href=e.url;
  $('#why').textContent=e.why;
  document.querySelectorAll('.storeIndex button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
  action.firstElementChild.textContent=symbol;action.lastElementChild.textContent=label;$('#hint').textContent=hint;surface.setAttribute('aria-label',aria);
  display?.switchTo(n)
 }
 function hit(n){if(n<14)perform(n);display?.hit(n)}
 function demo(){
  if(index){hit(index===1?13:14);return}
  if(playing)return;
  playing=true;const id=++version;
  const notes=[0,null,null,null,null,0,2,4,5,null,4,7,null,6,5,4,2,null,3,0];
  const next=()=>{if(version!==id)return;if(document.hidden||!visible){playing=false;return}
   const n=notes.shift();if(n!==null)hit(n);
   if(notes.length)setTimeout(next,148);else playing=false
  };next()
 }
 let down;
 surface.onpointerdown=e=>{down=[e.clientX,e.clientY];surface.setPointerCapture(e.pointerId);surface.classList.add('usingPointer')};
 surface.onblur=()=>surface.classList.remove('usingPointer');
 surface.onpointercancel=()=>{down=null};
 surface.onpointerup=e=>{
  if(!down)return;
  const dx=e.clientX-down[0],dy=e.clientY-down[1];
  if(Math.abs(dx)>30&&Math.abs(dx)>Math.abs(dy)*1.25){down=null;followEdition((index+3-Math.sign(dx))%3);return}
  if(Math.hypot(dx,dy)>9){down=null;return}
  down=null;if(index!==0){demo();return}
  const rect=surface.getBoundingClientRect();
  const deg=-6*Math.PI/180,dx0=e.clientX-rect.left-rect.width/2,dy0=e.clientY-rect.top-rect.height/2;
  const key=display?.pick(.5+(Math.cos(deg)*dx0-Math.sin(deg)*dy0)/surface.offsetWidth,.5+(Math.sin(deg)*dx0+Math.cos(deg)*dy0)/surface.offsetHeight);
  if(key>=0)hit(key);else demo()
 };
 surface.onkeydown=e=>{surface.classList.remove('usingPointer');if(e.repeat)return;if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();followEdition((index+(e.key==='ArrowRight'?1:2))%3);return}if(!index&&/^[1-8]$/.test(e.key)){hit(+e.key-1)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();demo()}};
 let wheel=-1000;
 surface.addEventListener('wheel',e=>{
  if(e.ctrlKey||Math.abs(e.deltaX)<=Math.max(3,Math.abs(e.deltaY)*1.6))return;
  e.preventDefault();if(e.timeStamp-wheel>300)followEdition((index+3+Math.sign(e.deltaX))%3);wheel=e.timeStamp
 },{passive:false});
 action.onclick=demo;
 function followEdition(i){
  if(i===index)return;
  const cover=$('.cover');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const dir=(i-index+3)%3===1?1:-1;
   cover.animate([{transform:'translateX('+(dir*16)+'%) rotateY('+(dir*30)+'deg) rotateZ('+(dir*9)+'deg)',opacity:.52},{transform:'rotateZ(6deg)',opacity:1}],{duration:500,easing:'cubic-bezier(.21,.76,.22,1)'});
   $('#editorial').animate([{transform:'translateY(10px)',opacity:.35},{transform:'translateY(0)',opacity:1}],{duration:390});
  }
  switchTo(i);
  host.dispatchEvent(new CustomEvent('curate',{detail:i}))
 }
 buttons.forEach((b,i)=>b.onclick=()=>followEdition(i));switchTo(0);
 document.querySelectorAll('.storeIndex button').forEach((b,i)=>b.onclick=()=>{
  if(i!==index)followEdition(i);
  host.dispatchEvent(new CustomEvent('playShop',{detail:i}))
 });
 if(!location.hash.startsWith('#channels/'))host.dispatchEvent(new CustomEvent('curate',{detail:0}));
 return {select:followEdition,draw(t){
  if(!visible||failed)return;
  if(!display){try{display=exhibition(surface);display.switchTo(index)}catch(e){console.warn('Display unavailable',e.message);failed=true;surface.hidden=true;action.hidden=true;$("#hint").hidden=true;return}}
  display.draw(t)
 }}
}
