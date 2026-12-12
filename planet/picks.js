import {exhibition} from './objects.js';
const editions=[
 {
  title:['把日常，','做成一首歌。'],copy:['录下杯子轻碰的声音，','把一声清脆的「叮」，弹成一段旋律。'],
  picks:[['PO-33 K.O!','能装进口袋的采样器','https://teenage.engineering/store/po-33'],['Ableton Note','用手机把录音弹成旋律','https://www.ableton.com/en/note/']],
  interaction:['♪','听一段','点琴键，试试你的旋律','公园琴，点击琴键或用数字键 1 至 8 演奏']
 },
 {
  title:['窗外，','谁在唱歌？'],copy:['先凭鸟鸣猜猜是谁，','等它落在喂鸟器上，再看一眼特写。'],
  picks:[['Birdfy Feeder','给来访的小鸟拍张特写','https://www.birdfy.com/products/birdfy-feeder'],['Merlin Bird ID','听鸟鸣，找出可能的鸟种','https://www.merlinbirds.org/sound-id/']],
  interaction:['♪','听听鸟鸣','点点小鸟，听合成鸟鸣','新物公园的鸟屋，点按或回车听合成鸟鸣']
 },
 {
  title:['好点子，','趁热说。'],copy:['路上冒出的点子，随口记下。','回到桌前，录音变成了文字。'],
  picks:[['Plaud NotePin','别在衣服上的录音设备','https://www.plaud.ai/products/plaud-notepin'],['Notta','把录音转成可编辑的文字','https://www.notta.ai/en']],
  interaction:['✳','换个点子','公园灵感打印机 · 无需录音','公园灵感打印机，点按或回车更换纸条']
 }
];
const reasons=[
 ['一件乐器，先从听开始。内置麦克风可以把身边的声音收进这台小机器，留给两只手去重新编排。','先试试：录一声杯沿轻响，把它排进四拍节奏。'],
 ['有了旋律却没带乐器？用手机录下一声短音，就能把它变成一组可以弹奏的音高。','先试试：录下门铃声，再弹出自己的开场曲。'],
 ['把相机装进喂鸟器，鸟停下吃东西的片刻，刚好是看清羽色和喙形的机会。','先试试：对比两次来访的画面，找找是不是同一只鸟。'],
 ['在树叶后面先听见歌声，却看不到鸟。Merlin 会根据叫声给出候选鸟种，让你知道接下来该找谁。','先试试：选一段清晨的鸟鸣，听听里面有几种声音。'],
 ['夹在衣服上的录音设备，把记录这个动作留在手边。走着走着冒出的念头，可以先用自己的话讲完。','先试试：独自散步时，给明天的自己留一句话。'],
 ['录音记得完整，回听却费时间。把自己的录音转成文字，想找的那一句就容易找了。','先试试：用一段自己的语音，改出一份待办清单。']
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
   for(const [partial,gain,decay] of [[1,.115,.96],[2,.035,.61],[2.98,.02,.28],[5.01,.012,.16]]){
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
 function describe(i,control){
  const wasOpen=control.getAttribute('aria-expanded')==='true';
  document.querySelectorAll('.pickNote').forEach(n=>n.remove());
  document.querySelectorAll('#items button').forEach(b=>b.setAttribute('aria-expanded','false'));
  if(wasOpen)return;
  control.setAttribute('aria-expanded','true');
  const [why,idea]=reasons[index*2+i],out=document.createElement('div');
  out.className='pickNote';
  const p=document.createElement('p'),tip=document.createElement('p'),a=document.createElement('a');
  p.textContent=why;tip.textContent=idea;a.textContent='访问品牌官网 ↗';
  a.href=editions[index].picks[i][2];a.target='_blank';a.rel='noopener noreferrer';
  out.append(p,tip,a);control.after(out);
  if(out.getBoundingClientRect().bottom>innerHeight)out.scrollIntoView({block:'nearest'});
 }
 function switchTo(n){

  index=n;version++;playing=false;host.dataset.issue=n;
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
  const e=editions[n], [symbol,label,hint,aria]=e.interaction;
  twoLines($('#storyTitle'),e.title);twoLines($('#storyText'),e.copy);
  $('#issue').textContent='VOL. 0'+(n+1);$('#items').replaceChildren(...e.picks.map(([title,note,url],i)=>{
   const a=document.createElement('button');a.setAttribute('aria-expanded','false');a.onclick=()=>describe(i,a);
   const strong=document.createElement('strong'),sub=document.createElement('small'),arrow=document.createElement('span');
   strong.textContent=title;sub.textContent=note;arrow.textContent='＋';a.append(strong,sub,arrow);return a
  }));
  action.firstElementChild.textContent=symbol;action.lastElementChild.textContent=label;$('#hint').textContent=hint;surface.setAttribute('aria-label',aria);
  display?.switchTo(n)
 }
 function hit(n){if(n<14)perform(n);display?.hit(n)}
 function demo(){
  if(index){hit(index===1?13:14);return}
  if(playing)return;
  playing=true;const id=++version;
  const notes=[0,2,4,5,null,4,7,null,6,5,4,2,null,3,0];
  const next=()=>{if(version!==id)return;if(document.hidden||!visible){playing=false;return}
   const n=notes.shift();if(n!==null)hit(n);
   if(notes.length)setTimeout(next,148);else playing=false
  };next()
 }
 let down;
 surface.onpointerdown=e=>{down=[e.clientX,e.clientY];surface.focus({preventScroll:true})};
 surface.onpointercancel=()=>{down=null};
 surface.onpointerup=e=>{
  if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>9)return;
  down=null;if(index!==0){demo();return}
  const rect=surface.getBoundingClientRect();
  const key=display?.pick((e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height);
  if(key>=0)hit(key);else demo()
 };
 surface.onkeydown=e=>{if(e.repeat)return;if(!index&&/^[1-8]$/.test(e.key)){hit(+e.key-1)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();demo()}};
 action.onclick=demo;
 const prompts=[
  '一台采样器，谁会为它买单？',
  '拍清一只鸟，还是认出它，哪个更值钱？',
  '顾客愿意买下设备，还是按月订阅？'
 ];
 function followEdition(i){
  switchTo(i);
  $('#question').textContent=prompts[i];
  host.dispatchEvent(new CustomEvent('curate',{detail:i}))
 }
 buttons.forEach((b,i)=>b.onclick=()=>followEdition(i));switchTo(0);
 const old=location.hash.match(/^#pick\/([123])\/([12])$/);
 if(old){followEdition(+old[1]-1);const i=+old[2]-1;history.replaceState(null,'','#picks');host.scrollIntoView({behavior:'instant'});describe(i,$('#items').children[i])}
 return {draw(t){
  if(!visible||failed)return;
  if(!display){try{display=exhibition(surface);display.switchTo(index)}catch(e){failed=true;surface.hidden=true;action.hidden=true;$("#hint").hidden=true;return}}
  display.draw(t)
 }}
}
