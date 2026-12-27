/* Every line is a region of one compressed recording. Only fetch on demand. */

 const clips = {
  welcome: [0.0, 3.2277],
  runtime: [3.4177, 3.4654],
  impact: [7.0731, 4.0409],
  flake: [11.304, 4.0453],
  tell: [15.5393, 4.1662],
  more: [19.8955, 3.2599],
  work: [23.3454, 3.8846],
  stack: [27.742, 3.2997],
  about: [31.2317, 4.1517],
  contact: [35.5734, 2.8046],
  monitor: [38.568, 2.9895],
  avotangi: [41.7476, 3.2862],
  winkget: [45.2238, 3.1543],
  arcai: [48.5681, 3.1054],
  backend: [51.8635, 2.8373],
  cloud: [54.8908, 3.2573],
  plan: [58.338, 2.7594],
  run: [61.2875, 3.0928],
  tools: [64.5703, 2.9022],
  dropped: [67.6625, 2.7964],
  restored: [70.6489, 2.3256],
  allowed: [73.1645, 1.794],
  denied: [75.1484, 2.1157],
  tool: [77.4541, 2.5727],
  model: [80.2168, 2.5475],
  scholar: [82.9543, 2.6994],
  leader: [85.8436, 2.8919],
  ml: [88.9256, 4.5433]
 };
 const variants={more:['more','monitor','avotangi'],work:['work','winkget','arcai'],stack:['stack','ml','backend','cloud']};
export function createByteAudio(scene, reduced) {
  const toggle=scene.querySelector('.byte-voice'), label=toggle.querySelector('span');
  const replay=scene.querySelector('.byte-replay'), warning=scene.querySelector('.byte-warning');
  const mouth=scene.querySelector('.b-talking');
  const AudioEngine=window.AudioContext||window.webkitAudioContext;
  let context, recording, ready, activeSource, analyser, data, frame=0;
  const life=new AbortController();
  let enabled=true, unlocked=false, key='welcome', revision=0, queued=false;
  try{enabled=localStorage.getItem('byte-sound')!=='off';}catch{}
  function update(){
   label.textContent=enabled?'Voice on':'Voice off';
   toggle.setAttribute('aria-pressed',String(enabled));
   toggle.title=enabled?'Mute Byte':'Hear Byte';
   replay.hidden=!enabled;
  }
  function quiet() {
   cancelAnimationFrame(frame);frame=0;
   scene.classList.remove('byte-speaking');
   if(activeSource){
    activeSource.onended=null;
    try{activeSource.stop();}catch{}
    activeSource.disconnect();activeSource=null;
   }
  }
  function stop(){
   revision++;queued=false;quiet();warning.hidden=true;
  }
  function unavailable(){
   stop();enabled=false;update();
   warning.hidden=false;warning.textContent='Sound unavailable. Tap the speaker to retry.';
  }
  // Activate the audio context during a user gesture, before the flight starts.
  function unlock(){
   if(!enabled)return;
   try{
    if(!context){
     context=new AudioEngine();
     analyser=context.createAnalyser();analyser.fftSize=512;
     data=new Uint8Array(analyser.fftSize);analyser.connect(context.destination);
    }
    unlocked=true;update();
    ready=context.state==='running'||context.resume().then(()=>true,()=>false);
    if(!recording){
     recording=fetch('assets/byte.mp3').then(response=>{
      if(!response.ok)throw Error('Unavailable');
      return response.arrayBuffer();
     }).then(bytes=>context.decodeAudioData(bytes)).catch(()=>{
      recording=null;return null;
     });
    }
   }catch{unavailable();}
  }
  function animateMouth(){
   if(!activeSource||reduced.matches)return;
   analyser.getByteTimeDomainData(data);
   let energy=0;
   for(const value of data)energy+=(value-128)**2;
   const level=Math.min(1,Math.sqrt(energy/data.length)/15);
   mouth.setAttribute('ry',String(.9+level*3.2));
   mouth.setAttribute('rx',String(4.8-level*1.7));
   frame=requestAnimationFrame(animateMouth);
  }
  async function play(){
   if(!unlocked||!enabled||scene.hidden||document.hidden||!clips[key])return;
   const ticket=++revision;
   quiet();
   const [buffer,resumed]=await Promise.all([recording,ready]);
   if(ticket!==revision||scene.hidden||document.hidden)return;
   if(!buffer||!resumed||context.state!=='running'){unavailable();return;}
   const [offset,duration]=clips[key];
   const source=context.createBufferSource();
   source.buffer=buffer;source.connect(analyser);
   source.onended=()=>{if(source===activeSource){source.disconnect();activeSource=null;quiet();}};
   activeSource=source;source.start(0,offset,duration);
   scene.classList.add('byte-speaking');
   animateMouth();
  }
  function prepare(id,variant){
   stop();key=variants[id]?.[variant]||id;queued=true;
  }
  function landed(){
   if(!queued)return;
   queued=false;play();
  }
  function repeat(){
   unlock();
   if(!queued)play();
  }
  toggle.onclick=()=>{
   enabled=!enabled;warning.hidden=true;
   try{localStorage.setItem('byte-sound',enabled?'on':'off');}catch{}
   update();
   if(enabled)repeat();else stop();
  };
  replay.onclick=repeat;
  // A new line can supersede a pending load, a demo answer, or a previous landing.
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();},{signal:life.signal});
 addEventListener('pagehide',stop,{signal:life.signal});
  if(!AudioEngine){enabled=false;toggle.hidden=true;}
  update();
 function destroy(){stop();life.abort();}
 return {unlock,prepare,landed,stop,destroy};
}
