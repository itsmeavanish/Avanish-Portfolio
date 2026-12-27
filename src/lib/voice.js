/* Explicit user-initiated dictation and accessible browser narration. */

const root = globalThis;

const digits={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,first:1,second:2,third:3,fourth:4,fifth:5,sixth:6,seventh:7,eighth:8,ninth:9,tenth:10,eleventh:11,twelfth:12,thirteenth:13,fourteenth:14,fifteenth:15,sixteenth:16,seventeenth:17,eighteenth:18,nineteenth:19,twentieth:20,'thirtieth':30};
const numeric=s=>s.toLowerCase().replace(/\b(twenty|thirty|forty|fifty)[ -](one|two|three|four|five|six|seven|eight|nine|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)\b/g,(_,a,b)=>String(digits[a]+digits[b])).replace(/\b[a-z]+\b/g,x=>Object.prototype.hasOwnProperty.call(digits,x)?String(digits[x]):x);
const pad=v=>String(v).padStart(2,'0');
function timeValue(text){
 let q=numeric(text).replace(/\b(a|p)\s*\.?\s*m\.?\b/g,'$1m').replace(/\bo clock\b|\bo’clock\b/g,'').trim();
 const m=q.match(/\b(\d{1,2})(?:\s*[:. ]\s*(\d{1,2}))?\s*(am|pm)?\b/);
 if(/\bnoon\b/.test(q))return '12:00';if(/\bmidnight\b/.test(q))return '00:00';
 if(!m)return '';let h=+m[1],min=m[2]?+m[2]:0;
 if(m[3]){if(h<1||h>12)return '';if(h===12)h=0;if(m[3]==='pm')h+=12;}
 return h<24&&min<60?pad(h)+':'+pad(min):'';
}
function dateValue(text,now=new Date()){
 let q=text.toLowerCase().trim().replace(/\b(?:of|on|the)\b/g,' ').replace(/\s+/g,' ');
 q=numeric(q).replace(/\b(\d+)(st|nd|rd|th)\b/g,'$1');
 let d;
 if(/\btomorrow\b/.test(q)){d=new Date(now);d.setDate(d.getDate()+1);}
 else if(/\btoday\b/.test(q))d=new Date(now);
 else{
 const iso=q.match(/\b(\d{4})[-/](\d{1,2})[-/](\d{1,2})\b/); 
 if(iso){d=new Date(+iso[1],+iso[2]-1,+iso[3]);if(d.getMonth()!==+iso[2]-1||d.getDate()!==+iso[3])return '';}
 else{
 const months=['january','february','march','april','may','june','july','august','september','october','november','december'];
 const i=months.findIndex(m=>new RegExp('\\b'+m+'\\b').test(q));if(i<0)return '';
 const yearly=q.match(/\b(20\d{2})\b/),year=yearly?+yearly[1]:now.getFullYear();
 const day=q.replace(/\b20\d{2}\b/,'').match(/\b(\d{1,2})\b/);if(!day)return '';
 d=new Date(year,i,+day[1]);if(d.getMonth()!==i||d.getDate()!==+day[1])return '';
 if(!yearly && d<new Date(now.getFullYear(),now.getMonth(),now.getDate()))d.setFullYear(year+1);
 }
 }
 return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
}
function emailValue(text){return text.toLowerCase().replace(/\b(at sign|at)\b/g,'@').replace(/\b(dot|period)\b/g,'.').replace(/\b(underscore)\b/g,'_').replace(/\b(hyphen|dash)\b/g,'-').replace(/\s+/g,'').replace(/[.,]$/,'');}
function zoneValue(text,options){
 const q=text.toLowerCase().replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim();
 const map=[['Asia/Kolkata','india|kolkata|ist|indian standard time'],['Asia/Singapore','singapore'],['Asia/Dubai','dubai|uae'],['Europe/London','london|gmt|uk|british'],['Europe/Berlin','berlin|central europe|germany'],['America/New_York','new york|eastern|est|edt'],['America/Chicago','chicago|central time|cst|cdt'],['America/Los_Angeles','los angeles|pacific|pst|pdt|california'],['Australia/Sydney','sydney|australia'],['UTC','utc|coordinated universal']];
 const hit=map.find(x=>new RegExp('\\b('+x[1]+')\\b').test(q));if(hit && [...options].some(x=>x.value===hit[0]))return hit[0];
 const opt=[...options].find(x=>x.textContent.toLowerCase().includes(q));return opt?.value||'';
}
function applyTranscript(field,text){
 let val=text.trim();
 if(field.type==='email')val=emailValue(val);
 else if(field.type==='date')val=dateValue(val);
 else if(field.type==='time')val=timeValue(val);
 else if(field.tagName==='SELECT')val=zoneValue(val,field.options);
 else if(field.tagName==='TEXTAREA')val=(field.value.trim()?field.value.trim()+' ':'')+val;
 if(!val)return false;
 if(field.maxLength>0)val=val.slice(0,field.maxLength);
 field.value=val;field.dispatchEvent(new Event('input',{bubbles:true}));field.dispatchEvent(new Event('change',{bubbles:true}));return !!field.value;
}
let active=null;
const supported=()=>typeof root.SpeechRecognition==='function'||typeof root.webkitSpeechRecognition==='function';
function statusFor(field){return field.closest('form')?.querySelector('[data-voice-status]')||document.querySelector('#voice-global-status');}
function show(field,text){const e=statusFor(field);if(e){e.textContent=text;e.hidden=!text;}}
function cancel(){if(!active)return;const a=active;active=null;try{a.rec.abort();}catch{}a.button.classList.remove('recording');a.button.setAttribute('aria-pressed','false');a.button.setAttribute('aria-label',a.label);show(a.field,'Dictation stopped.');}
function attach(scope=document){
 const fields=[...scope.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=checkbox]):not([type=radio]), textarea, select')];
 for(const field of fields){if(field.dataset.voiceReady)continue;field.dataset.voiceReady='true';
 const originalLabel=field.closest('label');if(originalLabel&&!field.getAttribute('aria-label')){const labelText=[...originalLabel.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent.trim()).join(' ').trim();if(labelText)field.setAttribute('aria-label',labelText);}
 // A React-rendered field already sits in its .voice-field wrapper with a mic button; reuse those.
 let wrap=field.parentElement?.classList.contains('voice-field')?field.parentElement:null;
 if(!wrap){wrap=document.createElement('span');wrap.className='voice-field';field.before(wrap);wrap.append(field);}
 const existing=wrap.querySelector(':scope>.mic-control'),b=existing||document.createElement('button');b.type='button';b.className='mic-control';
 const label=(field.getAttribute('aria-label')||field.name||field.placeholder||'field').replace(/[-_]/g,' ');b.setAttribute('aria-label','Dictate '+label);b.title='Dictate '+label;b.setAttribute('aria-pressed','false');
 if(!existing){b.innerHTML='<span class="mic-glyph" aria-hidden="true"></span>';wrap.append(b);}

 if(!supported()){b.disabled=true;b.title='Voice input is unavailable in this browser. You can type instead.';continue;}
 b.addEventListener('click',()=>{
 if(active?.field===field){cancel();return;}cancel();stopSpeaking();
 const Recognition=root.SpeechRecognition||root.webkitSpeechRecognition;const rec=new Recognition();const item={field,button:b,rec,label:'Dictate '+label};active=item;
 let transcript='',failed=false;rec.lang=navigator.language?.startsWith('en')?navigator.language:'en-IN';rec.continuous=false;rec.interimResults=true;rec.maxAlternatives=1;
 b.classList.add('recording');b.setAttribute('aria-pressed','true');b.setAttribute('aria-label','Stop dictation for '+label);show(field,'Listening… speak now.');
 rec.onresult=e=>{let partial='';for(let i=e.resultIndex;i<e.results.length;i++){const result=e.results[i];if(result.isFinal)transcript+=result[0].transcript+' ';else partial+=result[0].transcript;}
 show(field,(transcript+partial).trim()?'Heard: '+(transcript+partial).trim():'Listening…');};
 rec.onerror=e=>{if(active!==item)return;failed=true;show(field,e.error==='not-allowed'?'Microphone permission was denied. You can type instead.':e.error==='no-speech'?'No speech detected. Try dictating again.':'Speech recognition unavailable. Please type instead.');};
 rec.onend=()=>{if(active!==item)return;active=null;b.classList.remove('recording');b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',item.label);
 if(failed)return;
 if(transcript.trim()){const good=applyTranscript(field,transcript);show(field,good?'Transcribed. Review and edit before submitting.':'Could not interpret “'+transcript.trim()+'”. Please try again or type.');if(good)field.focus({preventScroll:true});}
 else show(field,'No speech detected. Try again.');};
 try{rec.start();}catch{active=null;b.classList.remove('recording');b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',item.label);show(field,'Could not access the microphone in this browser.');}
 });
 }
}
let current=null;
function availableVoices(){return root.speechSynthesis?.getVoices?.()||[];}
function preferredVoice(){const list=availableVoices();return list.find(v=>/natural|premium|neural|online/i.test(v.name)&&/^en[-_]IN/i.test(v.lang))||list.find(v=>/natural|premium|neural|online/i.test(v.name)&&/^en[-_]/i.test(v.lang))||list.find(v=>/^en[-_]IN/i.test(v.lang))||list.find(v=>/^en[-_]/i.test(v.lang));}
function stopSpeaking(){if(root.speechSynthesis){root.speechSynthesis.cancel();if(current?.done)current.done();}current=null;}
function speak(text,{onEnd}={}){
 if(!root.speechSynthesis||!root.SpeechSynthesisUtterance)return false;
 cancel();stopSpeaking();const u=new root.SpeechSynthesisUtterance(text);const v=preferredVoice();if(v){u.voice=v;u.lang=v.lang;}else u.lang='en-IN';u.rate=0.95;u.pitch=1;u.volume=1;
 const item={u,done:onEnd};current=item;
 const done=()=>{if(current===item){current=null;onEnd?.();}};u.onend=done;u.onerror=done;
 root.speechSynthesis.speak(u);return true;
}

export { timeValue, dateValue, emailValue, zoneValue, applyTranscript, attach, cancel, speak, stopSpeaking, supported };
