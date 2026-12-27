/* Byte lives on the portfolio itself. All scenes use the actual page elements. */

import { createByteAudio } from '../lib/byte-audio.js';

const $ = (selector, scope = document) => scope.querySelector(selector);
const all = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (x, low, high) => Math.max(low, Math.min(x, high));
const pad = n => String(n).padStart(2, '0');

const stops = [
 {id:'welcome', name:'Portfolio tour', target:'.hero-copy h1', emphasis:'span',
  title:'Hey, I’m Byte!', text:'Come see what Avanish builds. I’ll even let you break a demo.'},
 {id:'runtime', name:'Runtime', target:'.runtime-board', emphasis:'.runtime-node b',
  title:'How does an agent work?', text:'Pick Planner, Runtime or Tools to see how a request moves through the system.'},
 {id:'impact', name:'Production', target:'.impact-strip', emphasis:'strong',
  title:'UDAY in numbers', text:'Avanish built a workspace for 10+ organisations. Its agents can use over 80 tools.'},
 {id:'flake', name:'Projects', target:'.flagship:first-child h3', end:'.report-preview',
  title:'One task, different results', text:'FlakeDx replays unreliable AI runs. Try a sample replay with one thing held steady.'},
 {id:'tell', name:'Projects', target:'.flagship:nth-child(2) h3', end:'.trace-demo',
  title:'Let’s break the demo', text:'See OK and ERR? Tap “Drop provider span” to hide the clue that separates the failures.'},
 {id:'more', name:'More projects', target:'.compact-project', emphasis:'h3',
  title:'From phone to laptop', text:'Which request will the laptop allow? Try the two sample commands.'},
 {id:'work', name:'Experience', target:'.experience-main', emphasis:'h3',
  title:'At Prossima Labs', text:'Avanish built UDAY’s agent runtime with Temporal. If a job stops halfway, it can resume from the last completed step.'},
 {id:'stack', name:'Tech stack', target:'.stack-group', emphasis:'h3',
  title:'Tools in action', text:'UDAY uses MCP to connect agents to 80+ tools. Choose a skill area to see where Avanish used it.'},
 {id:'about', name:'Background', target:'.about-copy', emphasis:'.about-achievements strong',
  title:'Beyond the code', text:'Avanish studies Mechanical Engineering at MMMUT, minors in data science and has mentored 100+ students.'},
 {id:'contact', name:'Contact', target:'.contact-actions', emphasis:'[data-schedule]',
  title:'You made it!', text:'Pick a way to reach Avanish, open his resume or ask about a project.'}
];
const runtimeTips = ['The planner decides what should happen next, like looking up a document.',
 'The runtime tracks progress and retries failed steps so a task can resume.',
 'A tool does the work, like looking up that document, and returns the result.'];
const stacks = [
 ['Agents', 'Tools in action', stops[7].text],
 ['ML', 'Spotting crop disease', 'In KrishiMitram, Avanish deployed three Keras models that classify crop photos into 49 plant health categories.'],
 ['Backend', 'Matching drivers', 'Winkget uses Redis GEO to find nearby drivers and Socket.IO to deliver trip updates.'],
 ['Cloud', 'Running on AWS', 'Avanish managed 223 Terraform resources and 12 ECS Fargate services at Prossima.']
];
const jobs = [
 ['Prossima', stops[6].title,stops[6].text],
 ['Winkget','One trip, one driver','Avanish built a driver app and worked on trip claims so two drivers couldn’t take the same job.'],
 ['arcAI','Reusable interfaces','At arcAI, Avanish built React components used across five apps and interactive 3D experiences.']
];
const more = [
 ['DevPilot',stops[5].title,stops[5].text],
 ['Monitor','Where did the tokens go?', 'Model Usage Monitor tracks requests and token use across providers so developers can see what consumed their quota.'],
 ['Avotangi','A WhatsApp assistant','Avotangi searches reference material and keeps conversation history in PostgreSQL to handle follow-up questions.']
];

export function init(host, callbacks) {
 if(!$('#home'))return {isOpen:()=>false, isMinimized:()=>false,open(){location.href='index.html?tour=1';}};
 const find = s => $(s,host);
 const scene=find('#byte-scene'), spot=find('.byte-spot'), dock=find('#byte-dock'),
  bot=find('.byte-bot'), bubble=find('.byte-bubble'), story=find('.byte-story'), title=find('h2'), text=find('#byte-text'),
  next=find('.byte-next'), back=find('.byte-back'), quick=find('.byte-quick'), pause=find('.byte-pause'),
  skip=find('.byte-skip'), choices=find('.byte-choices'), track=find('.byte-track');
 const voice=createByteAudio(scene,motion);
 const listener=new AbortController();
 const openNow=()=>!scene.hidden;
 let route=stops, index=0, variant=0, target, end, lastFocus, oldTab, oldPolicy, restoreFilter;
 let flight=0, resizeTimer, prize, placement, cue=[], focusable=[], clean=[], actions=new Set(), originalDetail;
 const current=()=>route[index];
 const active=id=>openNow()&&current().id===id;
 const animate=(el,frames,duration,options={})=>{
  if(!motion.matches) return el.animate(frames,{duration,easing:'cubic-bezier(.18,.78,.32,1)',...options});
 };
 function cheer(){
  clearTimeout(prize);
  bot.classList.add('delighted');
  prize=setTimeout(()=>bot.classList.remove('delighted'),1300);
  animate(bot.querySelector('svg'),[{transform:'scale(1)'},{transform:'translateY(-12px) rotate(-9deg) scale(1.14)',offset:.38},{transform:'scale(1)'}],560);
  if(motion.matches)return;
  for(let i=0;i<9;i++){
   const star=document.createElement('i'), a=i*2*Math.PI/9;
   star.className='byte-star';star.style.background=['#fbd368','#ceff93','#77ede3'][i%3];
   bot.append(star);
   const dx=Math.cos(a)*(60+Math.random()*35),dy=Math.sin(a)*67;
   const burst=star.animate([{transform:'translate(0,0) scale(0)'},{opacity:1,offset:.25},{transform:'translate('+dx+'px,'+dy+'px) rotate(100deg)',opacity:0}],{duration:750,easing:'ease-out'});
   burst.onfinish=()=>star.remove();
  }
 }
 bot.onclick=cheer;
 window.addEventListener('pointermove',e=>{
  if(!openNow()||motion.matches||e.pointerType==='touch')return;
  const b=bot.getBoundingClientRect();
  find('.b-gaze').style.transform='translate('+clamp((e.clientX-b.left-b.width/2)/55,-3,3)+'px,'+clamp((e.clientY-b.top-b.height/2)/55,-2,2)+'px)';
 },{passive:true,signal:listener.signal});

 function button(label,run,selected){
  const b=document.createElement('button');
  b.type='button';b.textContent=label;
  if(selected!==undefined)b.setAttribute('aria-pressed',String(selected));
  b.onclick=run;choices.append(b);return b;
 }
 function answer(message, heading, line){
  voice.prepare(line);
  if(heading)title.textContent=heading;
  text.textContent=message;cheer();
  animate(story,[{opacity:.45,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],280);
  layout(true);
 }
 function select(list,i,arr,selector){
  const place=arr[i];
  title.textContent=place[1];text.textContent=place[2];
  target=all(selector)[i];end=target;
  arr.forEach(([label],n)=>{
   const choice=button(label,()=>{
   if(n===variant)return;
   variant=n;show(false,true);choices.children[n].focus({preventScroll:true});
   actions.add(arr[n][0]);
   },n===i);
   if(list==='stack'&&label==='ML')choice.setAttribute('aria-label','ML, machine learning');
  });
  if(list==='more'&&!i){
   const trial=(allowed)=>{actions.add('Neo DevPilot');answer(allowed?'Allowed. Checking project status is on the laptop’s list of permitted actions.':'Blocked. A signed request still needs to be on the list of permitted actions.','Demo policy check',allowed?'allowed':'denied');};
   button('Check status',()=>trial(true));button('Unknown command',()=>trial(false));
  }
 }
 function content(step){
  const {id}=step;
  choices.replaceChildren();title.textContent=step.title;text.textContent=step.text;
  target=$(step.target);end=step.end?$(step.end):target;
  if(id==='flake'){
   const trial=tools=>{
    actions.add('FlakeDx');
    answer(tools?'Pass, pass, pass. In this example, fixing the tool response removed the failure. The tool is worth investigating.':'Pass, fail, pass. Even with the environment fixed, results vary. Model variability is one possible cause.','Sample replay',tools?'tool':'model');
    const report=$('.report-preview img');
    animate(report,[{objectPosition:'50% 0%'},{objectPosition:'50% 65%'},{objectPosition:'50% 0%'}],1800);
   };
   button('Fix environment',()=>trial(false));
   button('Fix tool reply',()=>trial(true));
  }
  if(id==='runtime'){
   focusable=all('.runtime-node');
   focusable.forEach((n,i)=>watch(n,()=>{actions.add('Agent runtime');answer(runtimeTips[i],['Planner','Runtime','Tools'][i],['plan','run','tools'][i]);}));
  }
  if(id==='tell'){
   focusable=all('.trace-demo [data-policy]');
   if(!oldPolicy)oldPolicy=$('.trace-demo [aria-pressed=true]');
   if($('.trace-demo').classList.contains('candidate')) focusable[0].click();
   focusable.forEach((n,i)=>watch(n,()=>{
    actions.add('TellGap');
    answer(i?'Now both look the same. TellGap flags this before a code merge. Tap Baseline to bring the clue back.':'The provider result is back. OK and ERR tell you which failure happened.',i?'You found the problem!':'Clue restored',i?'dropped':'restored');
   }));
  }
  if(id==='more')select(id,variant,more,'.compact-project');
  if(id==='work')select(id,variant,jobs,'.experience-main, .experience-list article');
  if(id==='stack')select(id,variant,stacks,'.stack-group');
  if(id==='about'){
   button('Scholarship',()=>answer('The Reliance Undergraduate Scholarship placed Avanish in the top 1% of more than 100,000 applicants.','Reliance Scholar','scholar'));
   button('Leadership',()=>answer('Avanish led a team of 10 to build the GDG website. He now organises GDG on Campus at MMMUT.','Building a community','leader'));
  }
  if(id==='contact'){
   focusable=all('a,button',target);

   for(const [id,label] of [['resume','Resume'],['chat','Ask a question']])button(label,()=>{close(false);callbacks.action(id,null,[...actions]);});
  }
  if(id==='flake')focusable=[end];
  if(id==='more')focusable=all('a',target);
  choices.hidden=!choices.children.length;
 }
 function watch(el,onClick,capture=false){
  el.addEventListener('click',onClick,capture);
  clean.push(()=>el.removeEventListener('click',onClick,capture));
 }
 function resetTarget(){
  for(const clear of clean)clear();
  clean=[];focusable=[];
  for(const item of cue)item.classList.remove('byte-emphasis');
  cue=[];
  if(target)target.classList.remove('byte-active');
  if(end)end.classList.remove('byte-active');
 }
 // Lay out the same guide beside the subject on desktop, or above/below
 // it when a narrow viewport has less room. Never scale the whole page.
 function measure(){
  const w=document.documentElement.clientWidth,h=innerHeight, margin=w<600?12:22;
  const top=getComputedStyle($('.site-header')).position==='sticky'?$('.site-header').getBoundingClientRect().height+16:12;
  const compact=active('about')&&getComputedStyle(target).display==='contents';
  const a=(compact?$('.about-copy .eyebrow'):target).getBoundingClientRect();
  const b=(compact?$('.about-achievements'):end).getBoundingClientRect();
  const photo=active('about')?$('.about-photo').getBoundingClientRect():null;
  const topEdge=Math.min(a.top,photo?.top??a.top);
  const inset=w<600?7:12;
  const left=Math.max(6,Math.min(a.left,b.left,photo?.left??a.left)-inset);
  const right=Math.min(w-6,Math.max(a.right,b.right)+inset);
  const center=(left+right)/2;
  const height=Math.max(b.bottom,photo?.bottom??b.bottom)-topEdge+inset*2;
  const side=left>w-right?'left':'right';
  const room=Math.max(left,w-right)-margin;
  const beside=room>=436;
  const size=beside?clamp(room-335,100,148):h<740?75:w<600?90:111;
  const width=beside?Math.min(room-size-7,336):Math.min(w-margin*2,370);
  bubble.style.width=width+'px';
  bubble.style.maxHeight=(beside?h-margin*2:Math.max(160,h*.48))+'px';
  bubble.classList.remove('byte-scroll');
  const bh=bubble.offsetHeight;
  bubble.classList.toggle('byte-scroll',bubble.scrollHeight>bubble.clientHeight+1);
  const short=!beside && h-top-height-bh<90;
  const gap=beside?0:short?30:70;
  const pageY=topEdge+scrollY-inset;
  const maxY=Math.max(0,document.documentElement.scrollHeight-h);
  const avail=h-top-margin;
  const balance=beside?height:height+gap+bh;
  const desired=top+Math.max(0,(avail-balance)*.46);
  const above=!beside&&pageY-maxY+balance>h-margin&&pageY>bh+gap+top;
  const targetY=above?desired+bh+gap:desired;
  let scroll=clamp(pageY-targetY,0,maxY);
  if(active('welcome')&&pageY+balance<h-margin)scroll=0;
  let y=pageY-scroll;
  let xGuide, yGuide, xBot, yBot;
  if(beside){
   const mid=y+Math.min(height,h-top)/2;
   yGuide=clamp(mid-bh/2,margin,h-bh-margin);
   xGuide=side==='right'?right+size+5:left-size-width-5;
   xBot=side==='right'?right+1:left-size-1;
   yBot=clamp(mid-size*.61,margin,h-size*1.1-margin);
   if(active('welcome')){
    // Leave Avanish's portrait and name visible on entry.
    const portrait=$('.visual-top').getBoundingClientRect().bottom+scrollY-scroll;
    yGuide=clamp(portrait+16,margin,h-bh-margin);
    yBot=clamp(Math.min(yGuide+bh*.22,y+height-size*.57),margin,h-size*1.1-margin);
   }
   bubble.dataset.side=side;
  } else {
   xGuide=clamp(center-width/2,margin,w-width-margin);
   yGuide=clamp(above?y-bh-gap:y+height+gap,margin,h-bh-margin);
   // In very short windows keep the active controls and the guide readable.
   if(!above&&y+height>yGuide-10){
    const adjust=Math.max(0, Math.min(maxY-scroll,y+height-yGuide+10,Math.max(0,y-top+height*.55)));
    y-=adjust;scroll+=adjust;
   }
   xBot=clamp(xGuide-0.28*size,2,w-size-4);
   yBot=above?yGuide+bh-size*.48:yGuide-size*.72;
   if(short&&!above)yBot=yGuide-size*.58;
   bubble.dataset.side=above?'above':'below';
  }
  return {x:left,y,sw:right-left,sh:height,scroll,xGuide,yGuide,xBot,yBot,size};
 }
 function draw(p){
  spot.style.width=p.sw+'px';spot.style.height=p.sh+'px';
  spot.style.transform='translate3d('+p.x+'px,'+p.y+'px,0)';
  bot.style.width=p.size+'px';
  bot.style.transform='translate3d('+p.xBot+'px,'+p.yBot+'px,0)';
  bubble.style.transform='translate3d('+p.xGuide+'px,'+p.yGuide+'px,0)';
  placement=p;
 }
 function layout(move=false,stepChange=false){
  if(!openNow())return;
  cancelAnimationFrame(flight);flight=0;
  const goal=measure();
  const from=placement?{...placement,scroll:scrollY}:{...goal,scroll:scrollY,xBot:innerWidth-90,yBot:innerHeight+45,size:72};
  const distance=Math.abs(goal.scroll-from.scroll);
  const duration=motion.matches||!move?0:stepChange?clamp(500+distance*.12,540,870):300;
  const t0=performance.now();
  const delta=Object.keys(goal);
  if(stepChange){
   bubble.getAnimations().forEach(a=>a.cancel());
   animate(bubble,[{opacity:0,scale:'.86'},{opacity:0,scale:'.9',offset:.46},{opacity:1,scale:'1.02',offset:.89},{opacity:1,scale:'1'}],duration,{easing:'linear'});
   animate(spot,[{opacity:.32},{opacity:1}],duration);
   animate(bot,[{rotate:'0deg'},{rotate:goal.xBot>from.xBot?'16deg':'-16deg',offset:.38},{rotate:'0deg'}],duration);
  }
  function frame(now){
   const t=duration?clamp((now-t0)/duration,0,1):1;
   const f=t<.5?4*t*t*t:1-((-2*t+2)**3)/2;
   const pos={};
   for(const key of delta)pos[key]=from[key]+(goal[key]-from[key])*f;
   if(stepChange)pos.yBot-=Math.sin(Math.PI*t)*Math.min(85,Math.max(0,goal.yBot-14));
   if(Math.abs(scrollY-pos.scroll)>.5)window.scrollTo({left:0,top:pos.scroll,behavior:'instant'});
   draw(pos);
   if(t<1)flight=requestAnimationFrame(frame);
   else {
    flight=0;
    voice.landed();
    if(stepChange){
     for(const el of cue)animate(el,[{scale:'1'},{scale:'1.055',offset:.55},{scale:'1'}],400);
     if(active('contact'))cheer();
    }
   }
  }
  frame(t0);
 }
 function show(focus=true,move=true){
  resetTarget();
  const step=current(),first=index===0,last=index===route.length-1;
  scene.dataset.step=step.id;
  voice.prepare(step.id,variant);
  content(step);
  target.classList.add('byte-active');end.classList.add('byte-active');
  cue=step.emphasis?all(step.emphasis,target):[target];
  if(step.id==='tell'||step.id==='flake')cue.push($('.project-subtitle',target.parentElement));
  for(const item of cue)item.classList.add('byte-emphasis');
  find('.byte-section').textContent=first?step.name:pad(index)+'/'+pad(route.length-1)+'  '+step.name;
  back.hidden=pause.hidden=track.hidden=first;quick.hidden=!first;skip.hidden=last;
  next.textContent=first?'Start tour':last?'Finish tour':'Next';
  track.replaceChildren();
  if(!first)route.slice(1).forEach((stop,i)=>{
   const link=document.createElement('button');
   link.type='button';link.title=stop.title;
   link.setAttribute('aria-label','Go to '+stop.title);
   if(index===i+1)link.setAttribute('aria-current','step');
   link.classList.toggle('visited',i+1<index);
   link.onclick=()=>go(i+1);track.append(link);
  });
  bubble.scrollTop=0;layout(move,true);
  if(focus)title.focus({preventScroll:true});
 }
 function go(n){
  if(n<0)return;
  if(n>=route.length){close(true);return;}
  if(n>0)voice.unlock();
  variant=0;index=n;show();
 }
 function open(resuming=false){
  if(openNow())return;
  if(!resuming){
   actions.clear();index=variant=0;route=stops;
   lastFocus=document.activeElement;
  }
  callbacks.onOpen();
  oldTab=$('.runtime-node.active-node');
  originalDetail=$('.runtime-live-detail')?.textContent;
  restoreFilter=$('.portfolio-filter [aria-pressed=true]');
  $('.portfolio-filter button')?.click();
  dock.hidden=true;scene.hidden=false;
  document.documentElement.classList.add('byte-running');
  show();
 }
 function hide(){
  voice.stop();
  cancelAnimationFrame(flight);flight=0;clearTimeout(resizeTimer);clearTimeout(prize);
  bot.classList.remove('delighted');
  scene.hidden=true;placement=null;
  document.documentElement.classList.remove('byte-running');
  resetTarget();
  restoreFilter?.click();oldPolicy?.click();oldPolicy=null;
  if(oldTab&&!oldTab.classList.contains('active-node'))oldTab.click();
  if(originalDetail)$('.runtime-live-detail').textContent=originalDetail;
  if(new URLSearchParams(location.search).has('tour')){
   const url=new URL(location.href);url.searchParams.delete('tour');history.replaceState(history.state,'',url);
  }
 }
 function close(restore=true){
  if(openNow())hide();
  dock.hidden=true;callbacks.onClose(false);
  if(!restore)return;
  const destination=index===0?lastFocus:target;
  if(destination&&destination!==document.body&&destination.isConnected){
   const eligible=destination.matches('a,button,[tabindex]');
   if(!eligible)destination.tabIndex=-1;
   destination.focus({preventScroll:true});
   if(!eligible)destination.addEventListener('blur',()=>destination.removeAttribute('tabindex'),{once:true});
  }
 }
 function minimize(){
  if(!openNow())return;
  hide();dock.hidden=false;callbacks.onClose(true);
  dock.focus({preventScroll:true});
 }
 dock.onclick=()=>{voice.unlock();open(true);};
 next.onclick=()=>{if(!index)route=stops;go(index+1);};
 back.onclick=()=>go(index-1);
 quick.onclick=()=>{route=stops.filter(s=>!['runtime','impact','more'].includes(s.id));go(1);};
 skip.onclick=()=>close(true);
 pause.onclick=minimize;
 // Scrolling away leaves the page free to explore. Resume returns to this stop.
 window.addEventListener('scroll',()=>{
  if(!openNow()||flight||!placement)return;
  const offset=placement.scroll-scrollY;
  if(Math.abs(offset)>65){minimize();return;}
  spot.style.transform='translate3d('+placement.x+'px,'+(placement.y+offset)+'px,0)';
 },{passive:true,signal:listener.signal});
 window.addEventListener('resize',()=>{
  if(!openNow())return;
  clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>layout(),60);
 },{signal:listener.signal});
 document.addEventListener('keydown',e=>{
  if(!openNow()||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='Escape'){e.preventDefault();close();return;}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(index+(e.key==='ArrowLeft'?-1:1));return;}
  if((e.key==='Enter'||e.key===' ')&&document.activeElement===title){e.preventDefault();go(index+1);return;}
  if(e.key==='Tab'){
   const controls=[...focusable,...all('button',bubble),bot].filter(el=>el.getClientRects().length);
   const p=controls.indexOf(document.activeElement), n=e.shiftKey?(p<1?controls.length-1:p-1):(p+1)%controls.length;
   e.preventDefault();controls[n].focus({preventScroll:true});
   if(bubble.contains(controls[n])){
    const box=controls[n].getBoundingClientRect(),panel=bubble.getBoundingClientRect();
    if(box.bottom>panel.bottom||box.top<panel.top)bubble.scrollTop+=box.top-panel.top-18;
   }
  }
 },{signal:listener.signal});
 // Let outside navigation, project links and meeting controls work normally.
 document.addEventListener('click',e=>{
  if(!openNow()||host.contains(e.target))return;
  if(active('tell')&&e.target.closest('.trace-demo'))return;
  if(e.target.closest('[data-tour]')){e.stopPropagation();go(index===0?1:0);return;}
  if(active('contact')&&e.target.closest('[data-schedule]')){
   e.stopPropagation();close(false);callbacks.action('schedule',null,[...actions]);return;
  }
  if(e.target.closest('.project-subtitle.byte-emphasis')||(active('about')&&e.target.closest('.about-photo')))return;
  if(!e.target.closest('.byte-active')||e.target.closest('a,[data-schedule]'))close(false);
 },{capture:true,signal:listener.signal});
 function destroy(){
  cancelAnimationFrame(flight);flight=0;clearTimeout(resizeTimer);clearTimeout(prize);
  voice.destroy();listener.abort();
  scene.hidden=true;dock.hidden=true;placement=null;
  document.documentElement.classList.remove('byte-running');
  resetTarget();
 }
 return {open,close,minimize,isOpen:openNow,isMinimized:()=>!dock.hidden,destroy};
}
