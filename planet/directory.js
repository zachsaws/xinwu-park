import data from './channels.json' with {type:'json'};
const $=q=>document.querySelector(q);
const groups={'experience': '智玩店 INNO100 Z·Pilot 陶朱新造局', 'professional': '柏斯音乐 雅登乐器 长秦城 雷电音频', 'family': '孩子王 爱婴室 TOP_TOY 玩具反斗城', 'living': '三夫户外 上海锐能体育 上海天授', 'people': '少数派 爱范儿 极客公园 什么值得买', 'office': '科力普 神州数码 英迈中国 欧菲斯', 'ecosystem': '飞书应用目录 阿里云云市场 华为云云商店', 'community': 'WaytoAGI Datawhale 稀土掘金 站酷', 'creation': '少数派 新片场 极客公园 数字尾巴', 'enterprise': '神州数码 英迈中国 创业邦 创业黑马'};
const offers={
 '入店选品':['发来产品链接或一段演示视频，','聊聊你想让谁先用上它。','产品名称和链接、目前售价、能否提供样机或试用账号'],
 '上市前验证':['带上样机或测试版，','说说上市前最想确定的一件事。','产品阶段、目标人群、上市前最想确认的问题'],
 '渠道发行':['告诉我们产品在哪儿卖得好，','下一步想走进哪些渠道。','产品链接、现有销售渠道、希望拓展的市场'],
 '渠道合作':['经营门店、社区或内容平台？','聊聊你的顾客最近想试什么。','机构名称、经营场景、感兴趣的产品品类']
};
function el(tag,txt){let e=document.createElement(tag);e.textContent=txt;return e}
const stories=[
 ['把顾客一试就懂的体验，','连同新品一起，带到更多集合店。'],
 ['让采样器走进乐器店，','让想写歌的人，现场弹出第一段旋律。'],
 ['把编程玩具带进亲子门店。','孩子自己搭，家长在一旁看懂玩法。'],
 ['把运动相机带到户外店。背上登山包，','试试装在哪儿，拍起来最顺手。'],
 ['把样机交给创作者，用上一整天，','拍下最让人想试的那一刻。'],
 ['让一个团队先用上新设备，','再把试用反馈带给负责采购的人。'],
 ['把会议助手放到团队常用的应用市场，','下一场例会就能试。'],
 ['去专业社群找第一批使用者。','带上自己的作品，试试新工具。'],
 ['把剪辑工具交给创作者，','让读者跟着剪出第一条视频。'],
 ['从一个小组开始试用。再和服务商','一起，把好用的软件带给更多团队。']
];
export function directory(){
 const globe=$('#world'),query=$('#query'),filter=$('#group'),results=$('#results');
 const titles=Object.fromEntries(data.map(x=>[x.group,x.groupTitle]));
 let facet='',limit=12,selected=0,mode='hardware';
 const records=new Map();
 for(const x of data){
  let r=records.get(x.name);
  if(!r){r={name:x.name,url:x.url,related:x.related,tags:new Set(),keys:new Set()};records.set(x.name,r)}
  r.tags.add(x.subcategory);r.keys.add(x.group);
 }
 for(const [key,title] of Object.entries(titles))filter.add(new Option(title,key));
 const normalize=s=>s.toLowerCase().replace(/[\s·._/-]/g,'');
 function fill(reset=true){
  if(reset===true||reset?.type)limit=12;
  const key=filter.value,q=normalize(query.value),items=data.filter(x=>(!key||key===x.group)&&(!facet||x.subcategory===facet));
  const hits=[...new Set(items.map(x=>x.name))].map(n=>records.get(n)).filter(r=>normalize([r.name,...r.related.map(t=>t.name),...r.tags,...[...r.keys].map(k=>titles[k])].join(' ')).includes(q));
  $('#amount').textContent=hits.length+' 条';
  const fragment=document.createDocumentFragment();
  $('#more').hidden=hits.length<=limit;
  for(const r of hits.slice(0,limit)){
   let row=el('div',''),name=el('div','');
   const link=x=>{let a=el('a',x.name);a.href=x.url;a.target='_blank';a.rel='noopener noreferrer';a.title='查看公开资料 · '+new URL(x.url).hostname;a.append(el('span','↗'));return a};
   name.append(link(r));for(const child of r.related)name.append(link(child));
   const cats=items.filter(x=>x.name===r.name).map(x=>x.subcategory);
   row.append(name,el('small',[...new Set(cats)].join(' / ')));fragment.append(row)
  }
  if(!hits.length){const b=el('button',key||facet?'没有匹配项，试试搜索全部渠道 ↗':'没有匹配项，清空搜索 ↗');b.onclick=()=>{if(!key&&!facet)query.value='';chooseGroup('',true);query.focus()};fragment.append(b)}
  results.replaceChildren(fragment);results.scrollTop=0
 }
 function chooseGroup(key,keep=false){
  if(!keep)query.value='';
  facet='';filter.value=key;
  const categories=key?[...new Set(data.filter(x=>x.group===key).map(x=>x.subcategory))]:[];
  const filters=$('#facets');filters.replaceChildren();
  if(categories.length>1){
   for(const c of ['',...categories]){
    const b=el('button',c||'全部');b.setAttribute('aria-pressed',String(!c));
    b.onclick=()=>{facet=c;for(const e of filters.children)e.setAttribute('aria-pressed',String(e===b));fill()};
    filters.append(b)
   }
  }
  fill()
 }
 const keys=Object.keys(groups),sets=[keys.slice(0,6),keys.slice(6)],stops=$('#stops');
 const archive=$('#archive'),browse=$('#browse');
 function active(){return sets[+(mode==='software')]}
 function select(i){
  selected=i;
  const key=active()[i],names=groups[key].split(' ').map(n=>n.replaceAll('_',' '));
  globe.dataset.mode=mode;globe.dataset.index=i;globe.dispatchEvent(new CustomEvent('turn',{detail:[mode==='software',i]}));
  const length=active().length;
  [...stops.children].forEach((b,j)=>{
   const distance=(j-i+length*1.5)%length-length/2;
   b.setAttribute('aria-pressed',String(j===i));b.tabIndex=Math.abs(distance)<=1?0:-1;
   b.style.setProperty('--pos',distance);b.style.opacity=Math.abs(distance)>1?0:distance?.56:1;
   b.style.pointerEvents=Math.abs(distance)>1?'none':'auto'
  });
  const bird=focused===1&&key==='living',voice=focused===2&&key==='office',music=focused===0&&key==='creation';
  const [a,b]=music?['邀请音乐创作者录下街头的声音，','带着读者，用手机做出第一首歌。']:bird?['把智能喂鸟器带进户外店，','让观鸟爱好者看看镜头下的羽毛细节。']:voice?['把录音夹交给经常外出的团队，','试试在拜访后口述要点，整理成笔记。']:stories[keys.indexOf(key)];
  $('#routeCopy').replaceChildren(a,document.createElement('br'),b);
  $('#surfaceNames').replaceChildren(...names.map(name=>el('span',name)));
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   for(const node of [$('#routeCopy'),$('#surfaceNames')])node.animate([{opacity:.25,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:350})
  }
  if((!archive.hidden||filter.value)&&filter.value!==key)chooseGroup(key)
 }
 function display(next,i=0){
  mode=next;
  document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
  stops.replaceChildren(...active().map((key,j)=>{const b=el('button',titles[key]);b.onclick=()=>select(j);return b}));
  select(i)
 }
 let focused=-1;
 $('#picks').addEventListener('curate',e=>{
  focused=e.detail;const [kind,index]=[['software',2],['hardware',3],['hardware',5]][focused];
  display(kind,index)
 });
 let press;
 stops.onpointerdown=e=>{press=e.clientX};
 stops.onpointercancel=()=>press=null;
 stops.onpointerup=e=>{
  if(press!=null && Math.abs(press-e.clientX)>18){
   select((active().length+selected+Math.sign(press-e.clientX))%active().length);
   const swallow=ev=>ev.stopImmediatePropagation();stops.addEventListener('click',swallow,true);setTimeout(()=>stops.removeEventListener('click',swallow,true),240)
  }
  press=null
 };
 const old=location.hash.startsWith('#channels/')?location.hash.slice(10):'';
 const oldMode=sets[1].includes(old)?1:0;
 display(oldMode?'software':'hardware',old?Math.max(0,sets[oldMode].indexOf(old)):1);
 if(location.hash.startsWith('#channels/')){history.replaceState(null,'','#network');$('#network').scrollIntoView({behavior:'instant'})}
 document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{if(mode!==b.dataset.mode)display(b.dataset.mode)});
 globe.addEventListener('visit',e=>select(e.detail));
 filter.onchange=()=>{
  const key=filter.value;
  chooseGroup(key);
  if(key){const modeIndex=Number(sets[1].includes(key));display(modeIndex?'software':'hardware',sets[modeIndex].indexOf(key))}
 };query.oninput=fill;
 function toggle(on){
  archive.hidden=!on;browse.setAttribute('aria-expanded',String(on));browse.firstChild.textContent=on?'收起索引 ':'全部渠道 ';
  if(on){chooseGroup('');archive.scrollIntoView({block:'start'})}
  else {$('#network').scrollIntoView({block:'start'});browse.focus({preventScroll:true})}
 }
 chooseGroup('');
 browse.onclick=()=>toggle(archive.hidden);$('#fold').onclick=()=>toggle(false);
 $('#more').onclick=()=>{limit+=24;fill(false)};
 const talk=()=>choose('渠道发行',[titles[active()[selected]],filter.value===active()[selected]?facet:''].filter(Boolean).join(' · '));
 $('#discuss').onclick=talk;
 $('#byCategory').onclick=()=>{if(filter.value)talk();else choose('渠道发行')};
 const mail=$('#email').textContent.trim();
 let summaryText='',notice;
 const who=$('#who'),note=$('#note'),states={},intents=Object.keys(offers);
 let current='',area='';
 const colors=['#ff5816','#244efa','#145a43','#802d8d'];
 const questions=['最想让顾客试什么？','上市前，最想确认什么？','下一步想走进哪些渠道？','顾客最近想试什么？'];
 function update(){
  const lines=['新物公园，你好！','','我想聊聊'+current+'。'];
  if(area)lines.push('渠道方向：'+area);
  lines.push((current==='渠道合作'?'机构名称':'产品名称或链接')+'：'+who.value.trim());
  const topic=['希望顾客体验的功能','上市前想确认的问题','希望拓展的渠道','顾客想体验的产品'][intents.indexOf(current)];
  lines.push(topic+'：'+note.value.trim(),'','联系人与联系方式：');
  summaryText=lines.join('\n');
  const subject=['新物公园',current,area,Array.from(who.value.trim()).slice(0,30).join('')].filter(Boolean).join('｜');
  $('#draft').href='mailto:'+mail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(summaryText);
  $('#manualCopy').hidden=true;
  $('#copyNote').firstChild.textContent='复制合作意向 '
 }
 function choose(k,interest=''){
  if(current)states[current]=[who.value,note.value,area];
  current=k;area=interest;const n=intents.indexOf(k);
  [who.value,note.value]=states[k]||['',''];
  const [a,b]=offers[k];
  $('#purpose').textContent=k;$('#num').textContent='0'+(n+1);
  $('#fieldNote').textContent=questions[n];$('#fieldName').textContent=n===3?'你的门店或平台':'你的新品';
  who.placeholder=n===3?'机构名称（选填）':'产品名或链接（选填）';
  $('#brief').replaceChildren(a,document.createElement('br'),b);
  const mark=$('#interest');mark.hidden=!area;
  if(area){const reset=el('button','×');reset.ariaLabel='清除渠道方向';reset.onclick=()=>{area='';mark.hidden=true;update()};mark.replaceChildren(area,reset)}
  $('#ticket').style.setProperty('--print',colors[n]);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#ticket').animate([{transform:'translateY(12px) rotate(3deg)',opacity:.68},{transform:'translateY(0px) rotate(0)',opacity:1}],{duration:380,easing:'ease-out'});
  document.querySelectorAll('#intents button').forEach(x=>x.setAttribute('aria-pressed',String(x.textContent===k)));
  update()
 }
 who.oninput=note.oninput=update;
 for(const k of intents){const b=el('button',k);b.onclick=()=>choose(k,k===current?area:(states[k]?.[2]||''));$('#intents').append(b)}
 document.querySelectorAll('[data-intent]').forEach(a=>a.onclick=()=>choose(a.dataset.intent));
 choose('入店选品');
 $('#copyMail').onclick=async e=>{
  const button=e.currentTarget;
  try{await navigator.clipboard.writeText(mail);button.textContent='已复制'}
  catch{const selection=window.getSelection();selection.selectAllChildren($('#email'));button.textContent='已选中，请复制'}
  setTimeout(()=>button.textContent='复制邮箱',2200)
 };
 $('#copyNote').onclick=async()=>{
  clearTimeout(notice);
  const c=$('#copyNote').firstChild;
  try{
   await navigator.clipboard.writeText(summaryText);
   c.textContent='已复制，可直接粘贴 ';
   notice=setTimeout(()=>{c.textContent='复制合作意向 '},2500)
  }catch{
   const manual=$('#manualCopy');manual.hidden=false;manual.value=summaryText;manual.focus();manual.select();c.textContent='已选中，请手动复制 '
  }
 };
}
