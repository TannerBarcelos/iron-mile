// Ironmile workout timer, rest mode and new top weights. app.js calls it from the few lines that say Timers.
// Nothing here is stored twice: the times come from state.began and state.until, and a top weight
// comes from the ticked sets, so undoing or lowering a set takes it back by itself.
const Timers=(()=>{
// The heaviest you had lifted before today. All sample numbers. An exercise that isn't here has no history.
const TOPS={deadlift:[315,'November 18'],backsquat:[255,'December 5'],bench:[205,'October 22'],
 frontsquat:[155],rdl:[185],straight:[60],swing:[44],goblet:[60],lunge:[40],split:[40],legpress:[300],legcurl:[100],legext:[130],thrust:[245],calf:[55],
 dbbench:[70],incline:[60],row:[155],pulldown:[140],press:[115],dbpress:[50],lateral:[25],curl:[30],bbcurl:[75],pushdown:[60]};
const EDIT=1200,SHOW=7000; // ms: wait this long after changing a finished set, and keep the top weight screen up this long once the plates have landed
const FIRST=.25,NEXT=.3; // seconds: when the first weight drops, and the gap between weights
const LONGEST=599000,GUARD=450; // ms: the longest rest, and how long taps are ignored after Log and the rest buttons trade places
const name=id=>LIB[id][0],hands=id=>LIB[id][1]=='dumbbells';

/* ---------- workout timer ---------- */
function clock(ms){const s=Math.max(0,Math.floor(ms/1000)),h=Math.floor(s/3600),two=n=>String(n).padStart(2,'0'),m=Math.floor(s/60)%60;return h?`${h}:${two(m)}:${two(s%60)}`:`${m}:${two(s%60)}`}
function tick(){if(state.began)set('[data-clock]',clock(Date.now()-state.began))}
let row=null,heardTop=null,heardRest=null;
const voice=()=>{const e=document.createElement('div');e.className='unseen';e.setAttribute('role','status');document.body.append(e);return e};
const BAR='<div class="restbar" aria-hidden="true"><i></i></div>';
function build(){
 // The workout time sits in the top row, between the two round buttons.
 const line=$('#s-load .restline');row=document.createElement('div');row.className='times';
 row.innerHTML=`<span class="elapsed" role="timer">${icon('clock',16)}<span class="unseen">Workout time </span><span data-clock></span></span>`;
 line.before(row);row.append(line);heardTop=voice();heardRest=voice();setInterval(tick,500);
 // Rest takes over the big number on the set screens, and the place of the Log button wherever there is one.
 $$('.setintro .num').forEach(e=>e.insertAdjacentHTML('afterend','<div class="num resting-num"><b data-left></b><span>rest</span></div>'));
 $$('.setintro').forEach(e=>e.insertAdjacentHTML('beforeend',BAR));
 $$('[data-go],[data-main]').forEach(e=>e.insertAdjacentHTML('afterend',`<div class="dock" role="group" aria-label="Rest timer"><p><small>Rest</small><b data-left></b></p><button data-do="addrest" data-a="-15" aria-label="Take 15 seconds off the rest">−15 s</button><button data-do="addrest" data-a="15" aria-label="Add 15 seconds of rest">+15 s</button><button class="end" data-do="endrest">Skip rest</button>${BAR}</div>`));
 doing.addrest=by=>{if(fresh(restFrom))return;state.until=Math.min(Date.now()+LONGEST,state.until+by*1000);buzz(6);
  if(!resting())return doing.skiprest();draw();heardRest.textContent=inTime(left())+' of rest left.'};
 doing.endrest=()=>{if(!fresh(restFrom))doing.skiprest()};
 document.addEventListener('keydown',e=>{if(e.key=='Escape')hide(true)})}

/* ---------- rest mode: no logging until the rest ends or you stop it ---------- */
let wasResting=false,restFrom=0,restEnd=0,due=0,full=1;
const resting=()=>state.going&&state.until>Date.now()&&!allDone(),left=()=>Math.ceil((state.until-Date.now())/1000),fresh=t=>Date.now()-t<GUARD;
const inTime=s=>[s>59&&plural(Math.floor(s/60),'minute'),s%60&&plural(s%60,'second')].filter(Boolean).join(' ');
// Draws the rest and says whether it has the big number. While you fix a finished set, that set keeps the number.
function rest(){
 if(!row)build();
 const u=state.undoSet;if(state.until&&u&&!state.work.ex.some(e=>e.id==u.id&&e.log[u.i]?.[2]))state.until=0; // the set you were resting from was unticked or removed
 const on=resting(),big=on&&!sets()[state.cur]?.[2],started=on&&!wasResting,ended=!on&&wasResting;
 if(started){restFrom=Date.now();full=1;heardRest.textContent=`Resting for ${inTime(left())}. You can log the next set when it ends, or skip the rest.`}
 if(ended){restEnd=Date.now();heardRest.textContent=restEnd>=due&&state.going&&ex()?`Rest is over. ${name(ex().id)}, set ${state.cur+1}.`:''}
 wasResting=on;due=on?state.until:0;
 const swapped=(started||ended)&&document.activeElement?.closest(started?'.go':'.dock')?.parentNode;
 $$('.setscreen').forEach(p=>p.classList.toggle('resting',big));$('#s-lift .phone').classList.toggle('resting',on);
 $$('#s-lift [data-tick]').forEach(b=>b.disabled=on&&!sets()[b.dataset.tick]?.[2]);
 if(swapped)$(started?'.dock .end':'.go',swapped).focus({preventScroll:true}); // the button you were on was swapped, so go to the new one
 if(on){const ms=state.until-Date.now();full=Math.max(full,ms);set('[data-left]',clock(left()*1000));$$('.restbar i').forEach(e=>e.style.transform=`scaleX(${(ms/full).toFixed(4)})`)}
 return big}

/* ---------- top weights ---------- */
const ticked=e=>e.log.map((l,i)=>({id:e.id,i,lb:l[0],on:l[2]})).filter(s=>s.on);
const heaviest=a=>a.reduce((a,b)=>b.lb>a.lb?b:a);
// Before this workout: the sample numbers, plus workouts finished today.
function before(id){const a=state.finished.flatMap(f=>f.ex).filter(e=>e[0]==id).flatMap(e=>e[1]).map(([lb])=>({lb,when:'Today'}));
 if(TOPS[id])a.unshift({lb:TOPS[id][0],when:TOPS[id][1]});return a.length?heaviest(a):null}
// New top weights in this workout, one for each exercise. With no history, the first set is only the starting point.
const tops=()=>!state.going?[]:state.work.ex.flatMap(e=>{const a=ticked(e);if(!a.length)return [];
 const was=before(e.id)?.lb??a[0].lb,top=heaviest(a);return top.lb>was?[{...top,was}]:[]});
let seen={},waiting=null,timer=0; // ticked sets at the last look, and a changed set that may be a new top
let up=null,said=null; // the alert on screen, and the last one read out
const same=(a,b)=>a.id==b.id&&a.lb==b.lb;
// What that much weighs, near enough: one lift, and then everything lifted today.
const ONE=[[5,'a bag of flour'],[10,'a house cat'],[15,'a bowling ball'],[20,'a car tire'],[30,'a mountain bike'],[35,'a big bag of dog food'],[40,'a full water cooler jug'],[50,'a packed suitcase'],[60,'a bag of concrete'],[70,'a golden retriever'],[80,'a German shepherd'],[95,'a bag of cement'],[110,'a Great Dane'],[135,'a St. Bernard'],[160,'a full beer keg'],[175,'a washing machine'],[200,'a refrigerator'],[230,'a giant panda'],[270,'a lioness'],[310,'a gorilla']];
const ALL=[[1000,'a grand piano'],[1500,'a dairy cow'],[2000,'a walrus'],[2600,'a small car'],[4500,'a half-ton truck'],[7000,'an elephant'],[11000,'an ambulance'],[25000,'a school bus']];
const like=(list,lb)=>list.filter(x=>x[0]<=lb).pop()?.[1],each=id=>hands(id)?2:1;
const moved=()=>state.work.ex.reduce((t,e)=>t+e.log.reduce((s,l)=>s+(l[2]?l[0]*l[1]*each(e.id):0),0),state.finished.reduce((t,f)=>t+f.lb,0));
// Close it. Focus and taps go back to the rest buttons, which ignore the second half of a double tap.
function hide(slow){if(!up)return;const {box,later,inert}=up,phone=box.parentNode,had=box.contains(document.activeElement);later.forEach(clearTimeout);up=null;
 inert.forEach(e=>e.inert=false);restFrom=Date.now();if(had)[...phone.querySelectorAll('.dock .end,.go')].find(e=>e.offsetParent)?.focus({preventScroll:true});
 if(slow!==true||still.matches||!box.animate)return box.remove();
 const a=box.animate([{opacity:1},{opacity:0}],{duration:260,fill:'forwards'});a.onfinish=a.oncancel=()=>box.remove()}
// The plates that make a weight, heaviest first. All of them together weigh exactly what you lifted.
const platesFor=lb=>{const out=[];for(const d of SIZES)while(lb>=d){out.push(d);lb-=d}return out};
const WIDE={45:116,35:108,25:94,10:78,5:62,2.5:52};

/* ---------- falling weights: small rigid bodies, so where one lands decides how the next one lies ---------- */
const GRAVITY=4000,STEP=1/240,PASSES=12,BOUNCE=.24,GRIP=.5,DRAG=2.6; // pixels and seconds. DRAG is how fast a weight stops rolling once it touches something
const WALL={x:0,y:0,vx:0,vy:0,w:0,im:0,ii:0},shapes={};
// The outline of a picture, its middle and how hard it is to spin, all read from its pixels: what you see is what bumps. Measured in widths of the picture.
function shape(c){const k=c.dataset.art;if(shapes[k])return shapes[k];
 const n=120,m=Math.max(1,Math.round(n*c.height/c.width)),s=document.createElement('canvas');s.width=n;s.height=m;
 const g=s.getContext('2d',{willReadFrequently:true});g.drawImage(c,0,0,n,m);
 const px=g.getImageData(0,0,n,m).data,on=[];
 for(let y=0;y<m;y++)for(let x=0;x<n;x++)if(px[(y*n+x)*4+3]>140)on.push([x+.5,y+.5]);
 if(!on.length)return {ring:[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]],cx:.5,cy:.5,spin:.16};
 const mean=f=>on.reduce((t,p)=>t+f(p),0)/on.length,cx=mean(p=>p[0]),cy=mean(p=>p[1]),ring=[];
 for(let i=0;i<28;i++){const a=i/14*Math.PI,ux=Math.cos(a),uy=Math.sin(a),p=on.reduce((b,q)=>q[0]*ux+q[1]*uy>b[0]*ux+b[1]*uy?q:b);
  if(p!=ring[ring.length-1]&&p!=ring[0])ring.push(p)}
 return shapes[k]={ring:ring.map(p=>[(p[0]-cx)/n,(p[1]-cy)/n]),cx:cx/n,cy:cy/n,spin:mean(p=>(p[0]-cx)**2+(p[1]-cy)**2)/n/n}}
// Works out where the corners are now, and which way each side faces.
function place(b){const c=Math.cos(b.a),s=Math.sin(b.a);b.pts=b.ring.map(([x,y])=>[b.x+x*c-y*s,b.y+x*s+y*c]);
 b.out=b.pts.map((p,i)=>{const q=b.pts[(i+1)%b.pts.length],x=q[0]-p[0],y=q[1]-p[1],l=Math.hypot(x,y)||1;return [y/l,-x/l]})}
// How far B is outside A, and the side of A that says so. Below zero they overlap.
function gap(A,B){let best=-Infinity,side=0;
 for(let i=0;i<A.pts.length;i++){const [nx,ny]=A.out[i],[x,y]=A.pts[i];let d=Infinity;
  for(const p of B.pts)d=Math.min(d,(p[0]-x)*nx+(p[1]-y)*ny);
  if(d>best){best=d;side=i;if(d>0)break}}
 return [best,side]}
// The points where two weights touch, and the direction that pushes b away from a.
function touch(A,B){if(Math.hypot(A.x-B.x,A.y-B.y)>A.r+B.r)return [];
 const p=gap(A,B);if(p[0]>0)return [];
 const q=gap(B,A);if(q[0]>0)return [];
 const [a,b,i]=q[0]>p[0]+.05?[B,A,q[1]]:[A,B,p[1]],[nx,ny]=a.out[i],o=a.pts[i],e=a.pts[(i+1)%a.pts.length],long=Math.hypot(e[0]-o[0],e[1]-o[1]);
 const dig=v=>-((v[0]-o[0])*nx+(v[1]-o[1])*ny),along=v=>(v[1]-o[1])*nx-(v[0]-o[0])*ny;
 let j=0,facing=Infinity;b.out.forEach((n,k)=>{const f=n[0]*nx+n[1]*ny;if(f<facing){facing=f;j=k}});
 const u=b.pts[j],v=b.pts[(j+1)%b.pts.length],s=along(u),t=along(v);
 const cut=d=>{const f=Math.max(0,Math.min(1,(d-s)/(t-s||1)));return [u[0]+(v[0]-u[0])*f,u[1]+(v[1]-u[1])*f]};
 let hits=[s,t].map(d=>cut(Math.max(0,Math.min(long,d)))).filter(h=>dig(h)>0);
 if(!hits.length)hits=[b.pts.reduce((m,h)=>dig(h)>dig(m)?h:m)];
 return hits.map(h=>({a,b,nx,ny,x:h[0],y:h[1],deep:dig(h)}))}
// A box with a floor and two walls. add drops a weight in, step moves everything on by one tick, and hit(weight, speed) hears every bump.
function tumble(W,floor,hit){const all=[];let calm=0;
 const speed=(c,x,y)=>(c.b.vx-c.b.w*c.by-c.a.vx+c.a.w*c.ay)*x+(c.b.vy+c.b.w*c.bx-c.a.vy-c.a.w*c.ax)*y;
 const push=(c,x,y)=>{const {a,b}=c;a.vx-=x*a.im;a.vy-=y*a.im;a.w-=(c.ax*y-c.ay*x)*a.ii;b.vx+=x*b.im;b.vy+=y*b.im;b.w+=(c.bx*y-c.by*x)*b.ii};
 const mass=(c,x,y)=>1/(c.a.im+c.b.im+(c.ax*y-c.ay*x)**2*c.a.ii+(c.bx*y-c.by*x)**2*c.b.ii);
 return {all,still:()=>calm>60,
 add(b){place(b);all.push(b);calm=0},
 step(){
  const on=[],bumps=new Map();
  all.forEach((b,i)=>{b.vy+=GRAVITY*STEP;
   for(const [x,y] of b.pts){
    if(y>floor)on.push({a:WALL,b,nx:0,ny:-1,x,y,deep:y-floor});
    if(x<4)on.push({a:WALL,b,nx:1,ny:0,x,y,deep:4-x});
    if(x>W-4)on.push({a:WALL,b,nx:-1,ny:0,x,y,deep:x-W+4})}
   for(let k=0;k<i;k++)on.push(...touch(all[k],b))});
  for(const c of on){
   c.ax=c.x-c.a.x;c.ay=c.y-c.a.y;c.bx=c.x-c.b.x;c.by=c.y-c.b.y;c.mn=mass(c,c.nx,c.ny);c.mt=mass(c,-c.ny,c.nx);c.jn=c.jt=0;
   const v=-speed(c,c.nx,c.ny);c.go=Math.max(v>120?v*BOUNCE:0,Math.min(160,.12/STEP*Math.max(0,c.deep-.4))); // bounce back, or ease apart
   for(const b of [c.a,c.b])if(b.im)bumps.set(b,Math.max(bumps.get(b)||0,v))}
  for(let n=0;n<PASSES;n++)for(const c of on){
   const j=Math.max(0,c.jn+(c.go-speed(c,c.nx,c.ny))*c.mn),d=j-c.jn;c.jn=j;push(c,c.nx*d,c.ny*d);
   const most=GRIP*j,f=Math.max(-most,Math.min(most,c.jt-speed(c,-c.ny,c.nx)*c.mt)),e=f-c.jt;c.jt=f;push(c,-c.ny*e,c.nx*e)}
  let fast=0;
  for(const b of all){if(bumps.has(b)){b.w*=1-DRAG*STEP;b.vx*=1-.5*STEP}
   b.x+=b.vx*STEP;b.y+=b.vy*STEP;b.a+=b.w*STEP;place(b);fast=Math.max(fast,Math.hypot(b.vx,b.vy),Math.abs(b.w)*b.r)}
  calm=fast<14?calm+1:0;bumps.forEach((v,b)=>hit(b,v))}}}

/* ---------- the new top weight screen ---------- */
// The whole screen. What you lifted falls in from the top, and the number adds it up as it lands.
function say(t){clearTimeout(timer);waiting=null;hide();(state.told[t.id]||=[]).push(t.lb);
 const rk=rackFor(t.id),plates=rk?[]:platesFor(t.lb),things=rk?Array.from({length:each(t.id)},()=>({k:rk+t.lb,w:rk=='d'?186:150,lb:t.lb})):plates.map(d=>({k:'t'+d,w:WIDE[d],lb:d}));
 const one=like(ONE,t.lb*each(t.id)),sum=moved(),all=like(ALL,sum);
 const box=document.createElement('div'),phone=phoneOn();box.className='newtop';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','New top weight');
 const {btn}=look.vars;box.style.setProperty('--hot',lum(btn)<.04?'#a9adb4':btn);box.style.setProperty('--spark',state.look=='ember'?'#ffc27d':'#ffffff'); // Titanium's button is black in light mode, and black can't glow
 box.innerHTML=`<div class="glow"></div><div class="pile" aria-hidden="true">${things.map(x=>art(x.k)).join('')}</div><div class="brag"><p>New top weight</p><div class="sum" aria-hidden="true"><b>${t.lb}</b><i>lb</i></div><small>${name(t.id)}${hands(t.id)?'<br>In each hand':''}, up ${t.lb-t.was} lb from ${t.was}</small><div class="compare"><h4>That’s like lifting ${one}!</h4>${all?`<small>${sum.toLocaleString('en-US')} lb so far today. That’s ${all}!</small>`:''}</div></div><button class="ok">Keep lifting</button>`;
 const inert=[...phone.children].filter(e=>!e.inert);inert.forEach(e=>e.inert=true);phone.append(box);
 const born=Date.now(),later=[];up={box,later,inert};said=t;box.onclick=()=>{if(Date.now()-born>GUARD)hide(true)};$('.ok',box).focus({preventScroll:true});
 heardTop.textContent=`New top weight. ${name(t.id)}, ${t.lb} pounds${hands(t.id)?' in each hand':''}, up from ${t.was}. That’s like lifting ${one}.`;
 const move=!still.matches&&!!box.animate;
 if(move){$('.sum b',box).textContent='0';box.classList.add('counting')}else box.style.setProperty('--heat',1);
 Promise.all($$('canvas',box).map(paintArt)).then(()=>{if(up?.box===box)drop(box,things,t.lb,move,()=>later.push(setTimeout(()=>hide(true),SHOW)))})}
// Lets the weights go one by one. When one first hits something, it goes on the number. landed() runs when they are all in.
function drop(box,things,lb,move,landed){
 const stage=$('.pile',box),big=$('.sum b',box),els=$$('canvas',stage),W=stage.clientWidth,floor=stage.clientHeight,brag=$('.brag',box),beside=brag.offsetLeft+brag.offsetWidth<=stage.offsetLeft;
 const room=W*(floor-(beside?40:brag.offsetTop+brag.offsetHeight)),fit=Math.min(1,Math.sqrt(room*.56/things.reduce((s,x)=>s+x.w*x.w*.785,0))); // a lot of plates come out a little smaller
 let seed=Math.round(lb*7919)+things.length;const luck=()=>(seed=seed*16807%2147483647)/2147483647-.5; // the same weight always falls the same way
 let total=0,down=0,quiet=0;
 const world=tumble(W,floor,(b,v)=>{const now=performance.now();
  if(b.down){if(move&&v>260&&now>quiet){quiet=now+90;buzz(5)}return} // a weight that is already in gets knocked
  b.down=true;down++;if(!move)return;
  const end=down==things.length;quiet=now+(end?200:90);total=end?lb:total+b.lb;big.textContent=total;box.style.setProperty('--heat',down/things.length);
  if(state.sound)BARS[0]?.tick();buzz(end?[30,50,70]:10+Math.round(b.lb/2)); // the sound has a small buzz of its own, so ours goes last
  if(end){box.classList.remove('counting');landed()}
  big.animate([{transform:`scale(${end?1.12:1.05})`},{transform:'none'}],{duration:end?420:170,easing:'cubic-bezier(.2,.9,.3,1)'});
  stage.animate([{translate:'0 0'},{translate:`0 ${end?4:b.lb/18}px`},{translate:'0 0'}],{duration:end?260:170,easing:'ease-out'})});
 const bodies=things.map((x,i)=>{const s=shape(els[i]),w=x.w*fit,ring=s.ring.map(p=>[p[0]*w,p[1]*w]),r=Math.max(...ring.map(p=>Math.hypot(...p))),ox=s.cx*w,oy=s.cy*w;
  Object.assign(els[i].style,{width:w+'px',transformOrigin:`${ox}px ${oy}px`});
  return {e:els[i],ring,r,ox,oy,lb:x.lb,im:1/x.lb,ii:1/(x.lb*s.spin*w*w),x:W/2+luck()*W*.34,y:-r-20,a:luck()*.9,vx:luck()*160,vy:500,w:luck()*5}});
 let ticks=0;const n=()=>world.all.length,done=()=>n()==bodies.length&&world.still()||ticks>3600;
 const step=()=>{if(n()<bodies.length&&ticks*STEP>=FIRST+n()*NEXT)world.add(bodies[n()]);world.step();ticks++};
 const show=()=>{bodies.forEach(b=>b.e.style.transform=`translate(${(b.x-b.ox).toFixed(2)}px,${(b.y-b.oy).toFixed(2)}px) rotate(${b.a.toFixed(4)}rad)`);if(done())stage.dataset.still=''};
 if(!move){while(!done())step();show();buzz([30,50,70]);return landed()}
 let last=performance.now(),owed=0;show();
 requestAnimationFrame(function frame(now){if(up?.box!==box)return;
  owed+=Math.min(.05,Math.max(0,now-last)/1000);last=now;while(owed>=STEP&&!done()){step();owed-=STEP}
  show();if(!done())requestAnimationFrame(frame)})}
function check(){
 const now=tops(),was=seen;seen={};if(up&&!phoneOn().contains(up.box))hide();
 if(state.going)state.work.ex.flatMap(ticked).forEach(s=>seen[s.id+s.i]=s.lb);
 if(said&&!now.some(t=>same(t,said))){hide();said=null;heardTop.textContent=''}
 for(const t of now){const k=t.id+t.i;
  if(was[k]===t.lb||state.told[t.id]?.includes(t.lb))continue; // only a set that was just ticked or changed, and each weight once
  if(!(k in was))return say(t);
  clearTimeout(timer);waiting=t;timer=setTimeout(()=>{if(waiting)say(waiting)},EDIT)}
 if(!waiting)return;
 if(!now.some(t=>same(t,waiting))){clearTimeout(timer);waiting=null}
 else if(ex()?.id!=waiting.id||state.cur!=waiting.i)say(waiting)} // you moved on from the set, so its weight is final

/* ---------- what app.js calls ---------- */
return {
rest,
locked:()=>resting()||fresh(restEnd), // no logging while you rest, or right after
knows:id=>!!before(id),
sync(){if(!row)build();
 if(!state.going){state.began=0;state.told={}}else state.began||=Date.now();
 $('.elapsed',row).hidden=!state.going;tick();check()},
// On the finish sheet: the total time, then the new top weights.
sheet(){const a=tops();return `<div class="total"><b data-clock></b><span>Workout time</span></div>`+(a.length?`<h4>New top weight${a.length>1?'s':''}</h4><div class="list newtops">${a.map(t=>`<div><span class="what"><b>${name(t.id)}</b><small>Up from ${t.was} lb</small></span><em><b>${t.lb}</b> lb${hands(t.id)?'<br>each hand':''}</em></div>`).join('')}</div>`:'')},
// Personal bests: today's first, then the three main lifts.
bests(){const live=state.going?state.work.ex.flatMap(ticked):[];
 const all=Object.keys(LIB).flatMap(id=>{const old=before(id),mine=live.filter(s=>s.id==id),top=mine.length&&heaviest(mine);
  const b=top&&!(old?.lb>=top.lb)?{lb:top.lb,when:'Today'}:old;return b?.when?[[name(id),b.when,`${b.lb} lb${hands(id)?' each hand':''}`]]:[]});
 return [...all.filter(b=>b[1]=='Today'),...all.filter(b=>b[1]!='Today')]},
best(){const [n,,lb]=this.bests()[0];return `${n}, ${lb}`}};
})();
