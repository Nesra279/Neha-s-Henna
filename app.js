const opening=document.getElementById('opening');
const hero=document.getElementById('hero'), heroInner=document.getElementById('heroInner'), inside=document.getElementById('inside');
const openButton=document.getElementById('openButton'), movingCone=document.getElementById('writingCone');
const motifs=[...document.querySelectorAll('[data-motif]')];
const lines=[...document.querySelectorAll('.title-line, .ink-line')], reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let animating=false;
const motifPaths=[...document.querySelectorAll('.ink-main,.ink-detail')];
motifPaths.forEach(p=>{const length=p.getTotalLength();p.style.strokeDasharray=length;p.style.strokeDashoffset=length;});
const smooth=(x)=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function animate(ms,fn){return new Promise(resolve=>{let start=null;function frame(now){if(start===null)start=now;const t=Math.min(1,(now-start)/ms);fn(t);if(t<1)requestAnimationFrame(frame);else resolve()}requestAnimationFrame(frame)})}
function pointOnPath(path,progress){const p=path.getPointAtLength(path.getTotalLength()*progress);const pos=new DOMPoint(p.x,p.y).matrixTransform(path.getScreenCTM()),h=hero.getBoundingClientRect();return{x:pos.x-h.left,y:pos.y-h.top}}
function conePosition(x,y){movingCone.style.left=x+'px';movingCone.style.top=y+'px'}
async function glideTo(x,y,duration){const sx=parseFloat(movingCone.style.left)||x,sy=parseFloat(movingCone.style.top)||y;await animate(duration,t=>{const k=smooth(t);conePosition(sx+(x-sx)*k,sy+(y-sy)*k)})}
async function writeLine(line){const rect=line.getBoundingClientRect(), h=hero.getBoundingClientRect();const x=rect.left-h.left+rect.width*.10,y=rect.top-h.top+rect.height*.76, end=rect.right-h.left-rect.width*.10;await glideTo(x,y,260);line.style.opacity='1';await animate(line.classList.contains('title-line')?850:750,t=>{const k=smooth(t);line.style.clipPath='inset(0 '+(100*(1-k))+'% 0 0)';conePosition(x+(end-x)*k,y-Math.sin(t*Math.PI)*4)});}
async function begin(){
 if(animating||document.body.classList.contains('opened'))return;
 animating=true;openButton.blur();openButton.disabled=true;document.getElementById("invitation").scrollTo({top:0,behavior:"instant"});
 const r=openButton.querySelector('img').getBoundingClientRect(),h=hero.getBoundingClientRect();
 conePosition(r.left-h.left+r.width*.12,r.bottom-h.top-r.height*.05);
 document.body.classList.add('writing');
 if(!reduced.matches){
  movingCone.style.width=r.width+"px";movingCone.classList.add('active');requestAnimationFrame(()=>{movingCone.style.width="clamp(80px,21vw,135px)"});
  for(let i=0;i<motifs.length;i++){
   const group=motifs[i],path=group.querySelector('.ink-main'),length=path.getTotalLength(),p=pointOnPath(path,0);
   await glideTo(p.x,p.y,i===0?750:280);
   path.classList.add('ink-done');
   await animate(i===0?1250:1000,t=>{const k=smooth(t);path.style.strokeDashoffset=length*(1-k);const p=pointOnPath(path,k);conePosition(p.x,p.y)});
   group.querySelectorAll('.ink-detail').forEach(el=>{el.classList.add('ink-done');el.style.strokeDashoffset='0'});
   group.querySelectorAll('.ink-dots').forEach(el=>el.classList.add('ink-done'));
  }
  for(const line of lines){await writeLine(line)}movingCone.classList.remove('active');
 }else{
  motifPaths.forEach(p=>{p.style.strokeDashoffset='0';p.classList.add('ink-done')});document.querySelectorAll('.ink-dots').forEach(p=>p.classList.add('ink-done'));lines.forEach(line=>{line.style.opacity='1';line.style.clipPath='inset(0)'});
 }
 heroInner.inert=false;heroInner.removeAttribute('aria-hidden');inside.inert=false;inside.removeAttribute('aria-hidden');
 opening.setAttribute('aria-hidden','true');document.body.classList.add('opened');document.body.classList.remove('closed','writing');document.getElementById("invitation").scrollTo({top:0,behavior:"instant"});animating=false;
}
openButton.addEventListener('click',begin);
const reveals=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}})},{threshold:.15});reveals.forEach(e=>observer.observe(e))}else{reveals.forEach(e=>e.classList.add('visible'))}
const petals=document.querySelector('.petals');
if(!reduced.matches){for(let i=0;i<9;i++){const p=document.createElement('span');p.className='petal';p.style.setProperty('--x',Math.random()*100+'%');p.style.setProperty('--s',11+Math.random()*15+'px');p.style.setProperty('--d',17+Math.random()*13+'s');p.style.setProperty('--delay',-Math.random()*28+'s');p.style.setProperty('--drift',-85+Math.random()*170+'px');p.style.setProperty('--tilt',70+Math.random()*180+'deg');p.style.setProperty('--shade',0.8+Math.random()*0.25);petals.appendChild(p)}}
const form=document.getElementById('rsvpForm'),guestSection=document.getElementById('guestSection'),guests=document.getElementById('guests'),status=document.getElementById('formStatus');
form.querySelectorAll('input[name="attending"]').forEach(r=>r.addEventListener('change',()=>{guestSection.hidden=r.value!=='yes';guests.querySelectorAll('input').forEach(input=>input.disabled=r.value!=='yes');status.hidden=true}));
let guestCount=0;document.getElementById('addGuest').addEventListener('click',()=>{if(guests.children.length>=30){status.textContent='Please enter up to 30 additional family members.';status.hidden=false;return;}const row=document.createElement('div');row.className='guest-row';const input=document.createElement('input');input.className='name-input';input.type='text';input.name='additionalGuest';input.placeholder='Full name';input.setAttribute('aria-label','Family member '+(++guestCount));input.required=true;input.maxLength=120;const remove=document.createElement('button');remove.type='button';remove.textContent='×';remove.setAttribute('aria-label','Remove family member');remove.addEventListener('click',()=>row.remove());row.append(input,remove);guests.appendChild(row);input.focus()});
// Static GitHub Pages -> Google Apps Script. Each response is confirmed using
// its random receipt ID. Guest names are transmitted only in the POST body.
let pendingRSVP=null, submitting=false;
const submitButton=form.querySelector('.submit-button');
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function setFormStatus(message,success=false){
 status.textContent=message;
 status.hidden=false;
 status.dataset.state=success?'success':'notice';
}
function getReceipt(endpoint,requestId){
 return new Promise((resolve)=>{
  const callback='mendhiAck_'+crypto.randomUUID().replace(/-/g,'');
  const url=new URL(endpoint);
  url.searchParams.set('action','receipt');
  url.searchParams.set('requestId',requestId);
  url.searchParams.set('callback',callback);
  url.searchParams.set('_',Date.now().toString());
  const script=document.createElement('script');
  let timer,finished=false;
  const finish=value=>{
   if(finished)return;finished=true;clearTimeout(timer);
   script.remove();delete window[callback];resolve(value);
  };
  window[callback]=result=>finish(Boolean(result&&result.ok===true&&result.requestId===requestId));
  script.onerror=()=>finish(false);
  script.src=url.href;
  timer=setTimeout(()=>finish(false),5000);
  document.head.appendChild(script);
 });
}
async function sendToGoogle(endpoint,payload){
 // Google Apps Script may respond with an opaque cross-origin redirect.
 // Never interpret that as success; wait for an actual saved-receipt check.
 const abort=new AbortController();
 const timer=setTimeout(()=>abort.abort(),20000);
 const post=fetch(endpoint,{
  method:'POST',mode:'no-cors',credentials:'omit',redirect:'follow',
  headers:{'Content-Type':'text/plain;charset=UTF-8'},
  body:JSON.stringify(payload),signal:abort.signal
 }).catch(()=>null).finally(()=>clearTimeout(timer));
 // Even if the browser cannot read Google's POST response, receipt confirmation
 // determines whether the sheet write succeeded.
 try{
  for(let attempt=0;attempt<7;attempt++){
   await pause(attempt===0?1450:1800);
   if(await getReceipt(endpoint,payload.requestId))return true;
  }
  return false;
 }finally{clearTimeout(timer);abort.abort();void post;}
}
form.addEventListener('submit',async e=>{
 e.preventDefault();
 if(submitting||!form.reportValidity())return;
 const endpoint=window.MENDHI_RSVP_URL;
 if(typeof endpoint!=='string'||!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint)){
  setFormStatus('The RSVP connection is not active yet. Please check back soon.');return;
 }
 const attending=form.querySelector('input[name="attending"]:checked')?.value;
 const name=document.getElementById('guestName').value.trim();
 const additionalGuests=attending==='yes'?[...guests.querySelectorAll('input')].map(input=>input.value.trim()):[];
 if(!name||!attending||additionalGuests.some(n=>!n)){
  setFormStatus('Please enter a full name in each box.');return;
 }
 const data={attending,name,additionalGuests,website:form.elements.website.value};
 const fingerprint=JSON.stringify(data);
 if(!pendingRSVP||pendingRSVP.fingerprint!==fingerprint)pendingRSVP={fingerprint,id:crypto.randomUUID()};
 submitting=true;
 const controls=[...form.querySelectorAll('button,input')];
 const disabled=controls.map(control=>control.disabled);
 controls.forEach(control=>control.disabled=true);
 form.setAttribute('aria-busy','true');submitButton.textContent='Sending…';
 setFormStatus('Sending your RSVP…');
 try{
  // Check first when retrying: an earlier submission may have saved.
  if(!await getReceipt(endpoint,pendingRSVP.id)&&!await sendToGoogle(endpoint,{...data,requestId:pendingRSVP.id})){
   throw new Error('Receipt not confirmed');
  }
  setFormStatus(attending==='yes'?'Thank you! Your RSVP has been received.':'Thank you for letting us know.',true);
  submitButton.textContent='RSVP received';
 }catch(error){
  setFormStatus('We could not confirm your RSVP. Please try again. Your names are still here.');
  controls.forEach((control,i)=>control.disabled=disabled[i]);
  submitButton.textContent='Submit RSVP';submitting=false;
 }finally{form.removeAttribute('aria-busy');}
});
