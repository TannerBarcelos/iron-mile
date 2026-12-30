// The streak card on You and the streak screen with its four views. All the training here is made up.
// It shares $, icon, plural, art and paintAll with app.js and themes.js. Everything else stays inside.
const You=(()=>{
/* ---------- made-up year: Monday Dec 29, 2025 to today, Wednesday Dec 30, 2026 ---------- */
const START=Date.UTC(2025,11,29),DAY=864e5,TODAY=366,LAST=51; // LAST = newest finished week
const dateOf=i=>new Date(START+i*DAY);
const fmt=(i,o)=>dateOf(i).toLocaleDateString('en-US',{timeZone:'UTC',...o});
const rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const PLAN='lrlrlrp'; // the week as planned: 3 lifts, 3 runs, Sunday rest
const NAMES=['Squat day','Easy run','Deadlift day','Tempo run','Bench day','Long run','Planned rest'];
const HARD=[3,1,3,3,2,2,0];
const LOST={0:[1,3,4],2:[0,2],5:[2,3,5],7:[4,5],10:[0,1,3],13:[1,2],14:[0,3,4],4:[3],9:[5],12:[1],17:[3],20:[4],23:[1],27:[5],31:[3],35:[0],41:[1],46:[2]};
const days=[];
for(let i=0;i<TODAY+5;i++){
 const w=Math.floor(i/7),d=i%7;let k=PLAN[d],name=NAMES[d],e=HARD[d];
 if(LOST[w]?.includes(d)){k='x';e=0}
 if(i>=37*7&&i<38*7+2){k='s';e=0}
 if(k=='l'&&w>8&&rnd(i)<.13){k='b';name+=' and easy run'}
 if(e==2&&rnd(i+9)<.3)e=3;if(e==3&&rnd(i+5)<.3)e=2;
 if(i>=TODAY)k=i==TODAY?'n':'f';
 const grow=1+w/130;
 const lift=k=='l'||k=='b'?Math.round((40+e*5+rnd(i+3)*8)*(1+w/400)):0;
 const miles=k=='r'?+([,2.6,0,3.1,0,4.6][d]*grow+rnd(i+2)*.6).toFixed(1):k=='b'?+(1.6+rnd(i)*4).toFixed(1):0;
 const run=miles?Math.round(miles*(d==3?8.6:9.9)):0;
 days.push({k,name,e,lift,run,miles,plan:PLAN[d]});
}
/* ---------- the rules: these are the part to argue about ---------- */
const needed=(w,list)=>{let n=0;for(let d=0;d<7;d++){const x=list[w*7+d];if(x.k!='s'&&(x.plan!='p'))n++}return n?Math.max(1,n-1):0}; // one spare session every week
const done=(w,list)=>{let n=0;for(let d=0;d<7;d++)if('lrb'.includes(list[w*7+d].k))n++;return n};
const weekState=(w,list)=>{const n=needed(w,list);return !n?'pause':done(w,list)>=n?'kept':'missed'};
const hist=[];{let row=0,lb=45,kept=0,missed=0,paused=0;for(let w=0;w<=LAST;w++){const s=weekState(w,days);if(s=='kept'){row++;kept++;lb+=5}else if(s=='missed'){row=0;missed++;lb=Math.max(45,lb-5)}else paused++;hist.push({s,row,lb,kept,missed,paused})}}
const state={view:'bar',range:'month',day:TODAY-1,week:LAST,hike:LAST,span:'streak',bal:LAST};
const VIEWS={map:['Map'],bar:['Bar'],climb:['Climb'],balance:['Balance']};
const md=i=>fmt(i,{month:'short',day:'numeric'}),hours=m=>(m/60).toFixed(1);
const cls=d=>d.k=='l'?'l'+(d.e||1):d.k=='r'?'r'+(d.e||1):d.k;
const mins=w=>{let l=0,r=0;for(let d=0;d<7;d++){const x=days[w*7+d];l+=x.lift;r+=x.run}return [l,r]};
/* feet climbed on runs: made up, hillier on long runs */
days.forEach((d,i)=>d.up=Math.round(d.miles*([45,78,60,58,45,128,0][i%7]+rnd(i+41)*30)));
const miles=w=>days.slice(w*7,w*7+7).reduce((s,d)=>s+d.miles,0);
const climbed=w=>days.slice(w*7,w*7+7).reduce((s,d)=>s+d.up,0);
/* real heights in feet. El Capitan and Half Dome count from the valley floor, Everest from sea level. x,y points in a 390 wide picture, 280 is the foot and 40 the top */
const PEAKS=[
{name:'El Capitan',ft:3000,label:'3,000 ft',from:'valley floor to top',land:'-20 250 60 230 92 214 116 70 140 48 196 40 236 52 262 74 300 92 330 180 410 226 410 400 -20 400',shade:'196 40 236 52 262 74 300 92 330 180 410 226 410 400 230 400 214 240 206 140',snow:'',path:[[150,280],[180,234],[138,200],[182,164],[142,130],[186,96],[164,66],[196,40]]},
{name:'Half Dome',ft:5000,label:'5,000 ft',from:'valley floor to top',land:'-20 262 70 240 120 214 150 120 168 72 198 46 226 40 250 50 262 78 270 200 330 232 410 250 410 400 -20 400',shade:'226 40 250 50 262 78 270 200 330 232 410 250 410 400 240 400 236 220 228 120',snow:'',path:[[90,280],[156,246],[134,210],[196,176],[158,140],[210,110],[184,78],[226,40]]},
{name:'Everest',ft:29032,label:'29,032 ft',from:'sea level to top',land:'-20 290 40 236 84 206 128 150 160 124 206 40 238 84 262 96 306 160 340 190 410 262 410 400 -20 400',shade:'206 40 238 84 262 96 306 160 340 190 410 262 410 400 250 400 262 270 222 200 236 140 204 96',snow:'160 124 206 40 238 84 262 96 254 114 236 104 222 130 204 108 188 138 176 118',path:[[60,280],[136,252],[88,222],[180,192],[132,164],[204,138],[176,106],[212,74],[206,40]]}];
/* the bar chart that both the card and the Balance screen use */
function mirror(from,to,W,H,on,k){const n=to-from+1,step=W/n,bw=step*.7,mid=H/2,r=Math.min(6,bw/3);let h='';
 for(let i=from;i<=to;i++){const [a,b]=mins(i),x=(i-from)*step+(step-bw)/2,o=on<0||i==on?1:.4;
  if(!a&&!b){h+=`<circle cx="${x+bw/2}" cy="${mid}" r="3.500" fill="var(--ring)" opacity="${o}"/>`;continue}
  if(a)h+=`<rect x="${x}" y="${mid-2-a*k}" width="${bw}" height="${a*k}" rx="${r}" fill="var(--l2)" opacity="${o}"/>`;
  if(b)h+=`<rect x="${x}" y="${mid+2}" width="${bw}" height="${b*k}" rx="${r}" fill="var(--r2)" opacity="${o}"/>`}
 return h}
const last=hist[LAST];
let since=LAST;while(since>0&&hist[since-1].s!='missed')since--;
const doneNow=done(52,days),needNow=needed(52,days);
const swap=(where,cls='')=>`<button class="swap ${cls}" data-y-menu aria-haspopup="menu" aria-expanded="false" aria-label="Change the streak view">${icon('filter',24,'',1.3)}</button><div class="menu glass ${where}" role="menu" aria-label="Streak view" hidden>${Object.entries(VIEWS).map(([k,v])=>`<button role="menuitemradio" data-y-view="${k}"><span>${icon('ok',18)}</span>${v[0]}</button>`).join('')}</div>`;
const card=`<div class="streak"><button class="open" data-y-open aria-label="Streak, ${last.row} weeks in a row. Open"></button><div class="face" data-y-facebox></div><h3>Training streak${icon('next',13)}</h3><b>${last.row}</b><span class="un">weeks in a row</span><small>${plural(needNow-doneNow,'session')} to go</small>${swap('oncard')}</div>`;
const streak=`<div class="floor"></div>
<div class="v" data-y-v="map"><div class="intro"><p class="kick">Since ${fmt(since*7,{month:'long',day:'numeric'})}</p><h2>Weeks in a row</h2><div class="num tight"><b>${last.row}</b></div></div><div class="when"><h3 data-y-when aria-live="polite"></h3><button class="yr" data-y-year></button><button data-y-shift="-1" aria-label="Month before">${icon('prev')}</button><button data-y-shift="1" aria-label="Month after">${icon('next')}</button></div><div data-y-grid tabindex="0" role="group" aria-label="Training days. Use the arrow keys to move."></div><p class="note" style="top:700px" data-y-dayinfo aria-live="polite"></p><div class="key" data-y-key></div></div>
<div class="v" data-y-v="bar"><div class="intro"><p class="kick" data-y-wk></p><h2>On the bar</h2><div class="num tight"><b data-y-built></b><span>lb</span></div></div>${art('w45','plate','data-y-plate')}<div class="row scrub glass"><button class="play" data-y-play="bar"></button><div><p data-y-row></p><small data-y-wkinfo aria-live="polite"></small><input type="range" id="week" data-y-week min="0" max="${LAST}" aria-label="Week of the year"></div></div><p class="note" style="top:752px">Miss a week and only 5 lb comes off.</p></div>
<div class="v" data-y-v="climb"><div class="intro"><p class="kick" data-y-hikekick></p><h2>Feet climbed</h2><div class="num tight"><b data-y-feet></b><span>ft</span></div></div><div class="when"><h3 data-y-peak aria-live="polite"></h3><button class="yr" data-y-span></button></div><svg class="peak" data-y-peakart viewBox="0 0 390 400" aria-hidden="true"></svg><div class="row scrub glass"><button class="play" data-y-play="climb"></button><div><p data-y-hikerow></p><small data-y-hikeinfo></small><input type="range" id="hike" data-y-hike min="${since}" max="${LAST}" aria-label="Week of your streak"></div></div><p class="note" style="top:752px" data-y-hikenote></p></div>
<div class="v" data-y-v="balance"><div class="intro"><p class="kick" data-y-balkick></p><h2 data-y-balhead></h2><div class="two"><div><b data-y-lh></b><span><i class="d l2"></i>hours lifting</span></div><div><b data-y-rh></b><span><i class="d r2"></i>hours running</span></div></div></div><div class="bal"><svg data-y-bal viewBox="0 0 342 430" aria-hidden="true"></svg><input type="range" id="balance" data-y-balance min="${LAST-15}" max="${LAST}" aria-label="Week"></div><p class="note" style="top:728px" data-y-balinfo></p></div>
<button class="back glass" data-y-close aria-label="Back to You">${icon('close',20)}</button>${swap('onpage','glass')}${status}`;
$('[data-y-card]').innerHTML=card;$('[data-kind=streak]').innerHTML=streak;

const set=(s,v)=>{const e=$(s);v=''+v;if(e.textContent!==v)e.textContent=v};
function monthDays(y,m){return [Math.round((Date.UTC(y,m,1)-START)/DAY),new Date(Date.UTC(y,m+1,0)).getUTCDate()]}
function drawFace(){
 const v=state.view,b=$('[data-y-facebox]');let h='';
 if(v=='bar')h=art('w'+last.lb)+`<div class="heat">${days.slice(TODAY-27,TODAY+1).map(d=>'lrb'.includes(d.k)?`<i style="opacity:${[.3,.3,.6,1][d.e||1]}"></i>`:'<i class="none"></i>').join('')}</div>`; // the last four weeks, brighter for harder days
 if(v=='map'){for(let i=48*7;i<53*7;i++)h+=`<i class="d ${cls(days[i])}"></i>`;h=`<div class="wk">${h}</div>`}
 if(v=='climb')h=`<svg class="peakart" viewBox="0 0 390 400">${peakArt(hikeFeet(LAST,'streak'),false)}</svg>`;
 if(v=='balance')h=`<svg class="bars" viewBox="0 0 146 132">${mirror(LAST-6,LAST,146,132,-1,63/205)}</svg>`;
 b.innerHTML=h;paintAll(b)}
function drawMap(){
 const g=$('[data-y-grid]'),D=dateOf(state.day),yr=state.range=='year';let h='',seen='';
 const one=(i,t='')=>{const d=days[i]||{k:'f'},before=i<3;if(!before)seen+=d.k;return `<i data-y-i="${i}" class="d ${before?'f':cls(d)}${!yr&&i==state.day?' sel':''}">${t}</i>`};
 if(yr){for(let m=0;m<12;m++){const [a,n]=monthDays(2026,m);h+=`<button data-y-month="${m}">${fmt(a+3,{month:'long'})}<span class="m">${'<i></i>'.repeat(a%7)}${Array.from({length:n},(_,k)=>one(a+k)).join('')}</span></button>`}}
 else{const [a,n]=monthDays(D.getUTCFullYear(),D.getUTCMonth());h=[...'MTWTFSS'].map(c=>`<em>${c}</em>`).join('')+'<b></b>'.repeat((a%7+7)%7);for(let k=0;k<n;k++)h+=one(a+k,k+1);
  $('[data-y-shift="-1"]').disabled=D.getUTCMonth()==0;$('[data-y-shift="1"]').disabled=D.getUTCMonth()==11}
 g.className=yr?'year':'month';g.innerHTML=h;
 set('[data-y-when]',yr?'2026':fmt(state.day,{month:'long'}));set('[data-y-year]',yr?'Month':'Year');$$('[data-y-shift]').forEach(b=>b.hidden=yr);
 const x=days[state.day],what=x.name.replace(/ and.*/,'').toLowerCase(),len=[x.lift?x.lift+' min':'',x.miles?x.miles.toFixed(1)+' mi':''].filter(Boolean).join(' and ');
 const say={x:`missed ${what}. Every week has one to spare.`,s:'paused. It doesn’t count against you.',p:'planned rest. It keeps your streak.',n:'deadlift day, still to do.',f:x.name.toLowerCase()+' planned.'}[x.k]||`${x.name.toLowerCase()}, ${len}.`;
 set('[data-y-dayinfo]',yr?`You trained on ${days.slice(3,TODAY+1).filter(d=>'lrb'.includes(d.k)).length} days this year.`:fmt(state.day,{weekday:'long',month:'long',day:'numeric'})+': '+say);
 $('[data-y-dayinfo]').style.top=yr?'724px':'704px';
 $('[data-y-key]').innerHTML=[['l2','Lift','l'],['r2','Run','r'],['b','Both','b'],['p','Rest','p'],['x','Missed','x'],['s','Paused','s']].filter(k=>seen.includes(k[2])).map(([c,t])=>`<span><i class="d ${c}"></i>${t}</span>`).join('');
}
let shown=null,playing=0;
function drawBar(){
 const w=state.week,x=hist[w],p=$('[data-y-plate]');
 set('[data-y-wk]','Week of '+fmt(w*7,{month:'long',day:'numeric'}));set('[data-y-built]',x.lb);
 p.dataset.art='w'+x.lb;paintAll(p.parentNode);if(shown!==null&&shown!==x.lb){p.classList.remove('pop');void p.offsetWidth;p.classList.add('pop')}shown=x.lb;
 const diff=x.lb-(w?hist[w-1].lb:45);
 set('[data-y-row]',x.row?plural(x.row,'week')+' in a row':'Starting again');
 set('[data-y-wkinfo]',x.s=='pause'?'Paused, so the bar waits':x.s=='kept'?'Kept this week, 5 lb on':diff?'Missed this week, 5 lb off':'Missed this week');
 const r=$('[data-y-week]');r.value=w;r.style.setProperty('--at',w/LAST*100+'%');r.setAttribute('aria-valuetext',`${$('[data-y-wk]').textContent}, ${x.lb} pounds, ${x.row} weeks in a row`);
 playIcon('bar');
}
function playIcon(k){const b=$(`[data-y-play=${k}]`),s=playing&&state.view==k?'pause':'play';if(b.dataset.icon!==s){b.dataset.icon=s;b.innerHTML=icon(s);b.setAttribute('aria-label',s=='pause'?'Pause':k=='bar'?'Play the year':'Play the streak')}}
const much=n=>n>=1?`${n.toFixed(1)} times`:Math.round(n*100)+'%';
const hikeFeet=(w,span)=>{let t=0;for(let i=span=='week'?w:since;i<=w;i++)t+=climbed(i);return t};
const peakFor=ft=>PEAKS.find(p=>ft<=p.ft)||PEAKS[PEAKS.length-1];
function peakArt(ft,label){
 const pk=peakFor(ft),n=ft/pk.ft;
 /* the trail: height on the picture is true to the height climbed */
 const lap=Math.floor(n),part=n-lap,y=280-part*240,P=pk.path,at=[P[0]];let k=1;
 while(k<P.length&&P[k][1]>=y)at.push(P[k++]);
 if(k<P.length){const [a,b]=P[k-1],[c,d]=P[k],t=(b-y)/(b-d);at.push([a+(c-a)*t,y])}
 const [mx,my]=at[at.length-1],top=P[P.length-1],ln=p=>'M'+p.map(q=>q.map(v=>v.toFixed(1)).join(' ')).join('L');
 return `<path d="M-10 250L30 206 66 224 110 168 150 200 290 190 330 142 366 176 400 150V400H-10Z" fill="var(--floor)" opacity=".7"/><polygon points="${pk.land}" fill="var(--m1)"/><polygon points="${pk.shade}" fill="var(--m2)"/>${pk.snow?`<polygon points="${pk.snow}" fill="var(--snow)"/>`:''}<path d="${ln(P)}" fill="none" stroke="#fff" stroke-width="${lap?6:4}" stroke-linejoin="round" stroke-linecap="round" opacity="${lap?.95:.5}"/><path d="${ln(at)}" fill="none" stroke="#151515" stroke-width="11" stroke-linejoin="round" stroke-linecap="round" opacity=".7"/><path d="${ln(at)}" fill="none" stroke="var(--r2)" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M${top[0]} ${top[1]}v-30" stroke="var(--ink)" stroke-width="2.500" stroke-linecap="round"/><path d="M${top[0]} ${top[1]-31}h20l-5 7 5 7h-20z" fill="${lap?'var(--r2)':'var(--sub)'}"/>${label?`<text x="${top[0]+28}" y="${top[1]-15}">${pk.label}</text>`:''}<circle cx="${mx}" cy="${my}" r="10" fill="var(--btn)" stroke="#fff" stroke-width="4"/>`;
}
function drawClimb(){
 const w=state.hike,one=state.span=='week',list=one?[w]:Array.from({length:w-since+1},(_,i)=>since+i);
 const ft=hikeFeet(w,state.span),mi=list.reduce((s,i)=>s+miles(i),0),pk=peakFor(ft),n=ft/pk.ft,rest=hist[w].s=='pause'&&one;
 set('[data-y-hikekick]',one?'Week of '+fmt(w*7,{month:'long',day:'numeric'}):'Since '+fmt(since*7,{month:'long',day:'numeric'}));
 set('[data-y-feet]',ft.toLocaleString('en-US'));set('[data-y-span]',one?'Whole streak':'One week');
 set('[data-y-peak]',rest?'A paused week':n>=1.05?`Up ${pk.name} ${much(n)}`:n>.995?`To the top of ${pk.name}`:Math.abs(n-.5)<.05?`Halfway up ${pk.name}`:`${much(n)} up ${pk.name}`);
 set('[data-y-hikerow]',plural(hist[w].row,'week')+' in a row');
 const runs=days.slice(w*7,w*7+7).filter(d=>d.miles).length;
 set('[data-y-hikeinfo]',hist[w].s=='pause'?'Paused, so the climb waits':`${plural(runs,'run')}, ${climbed(w).toLocaleString('en-US')} ft up`);
 set('[data-y-hikenote]',rest?'No runs this week. Your climb is still here.':one?`You ran ${mi.toFixed(1)} miles. That’s ${mi/26.2>=1?(mi/26.2).toFixed(1)+' marathons':much(mi/26.2)+' of a marathon'}.`:`You ran ${Math.round(mi)} miles. That’s ${much(mi/211)}${mi>=211?' the length':''} of the John Muir Trail.`);
 $('[data-y-peakart]').innerHTML=peakArt(ft,true);
 const r=$('[data-y-hike]');r.value=w;r.style.setProperty('--at',(w-since)/(LAST-since)*100+'%');r.setAttribute('aria-valuetext',`${$('[data-y-hikerow]').textContent}, ${ft.toLocaleString('en-US')} feet, ${$('[data-y-peak]').textContent}`);
 playIcon('climb');
}
function drawBalance(){
 const w=state.bal,[l,r]=mins(w),from=LAST-15;
 $('[data-y-bal]').innerHTML=mirror(from,LAST,342,398,w,188/205)+`<text x="0" y="428">${md(from*7)}</text><text x="342" y="428" text-anchor="end">Last week</text>`;
 set('[data-y-balkick]','Week of '+fmt(w*7,{month:'long',day:'numeric'}));set('[data-y-lh]',hours(l));set('[data-y-rh]',hours(r));
 const pc=Math.round(l/(l+r)*100);
 set('[data-y-balhead]',!l&&!r?'A paused week':Math.abs(pc-50)<=6?'Close to even':pc>50?'More lifting':'More running');
 let a=0,b=0,n=0;for(let i=w;i>=0&&n<4;i--){const [p,q]=mins(i);if(!p&&!q)continue;a+=p;b+=q;n++}
 set('[data-y-balinfo]',`Over 4 training weeks, ${Math.round(a/(a+b)*100)}% of your time went to lifting.`);
 const i=$('[data-y-balance]');i.value=w;i.setAttribute('aria-valuetext',`Week of ${md(w*7)}, ${hours(l)} hours lifting, ${hours(r)} hours running`);
}
function drawView(){
 $$('[data-y-v]').forEach(e=>{const on=e.dataset.yV==state.view;if(on&&e.hidden){e.classList.remove('in');void e.offsetWidth;e.classList.add('in')}e.hidden=!on});
 $$('[data-y-view]').forEach(b=>b.setAttribute('aria-checked',b.dataset.yView==state.view));drawFace();
 
 if(playing&&playing.view!=state.view)stop();
}
function draw(){drawFace();drawMap();drawBar();drawClimb();drawBalance();drawView()}
function stop(){if(playing){clearInterval(playing.id);playing=0;drawBar();drawClimb()}}
function play(view){
 if(playing)return stop();
 const [k,from,paint]=view=='bar'?['week',0,drawBar]:['hike',since,drawClimb];
 if(state[k]>=LAST)state[k]=from;
 if(still.matches){state[k]=Math.min(LAST,state[k]+4);return paint()}
 playing={view,id:setInterval(()=>{state[k]++;if(state[k]>=LAST){state[k]=LAST;stop()}paint()},170)};paint();
}
function goDay(i){i=Math.min(TODAY+1,Math.max(3,i));if(i!==state.day){state.day=i;drawMap()}}
function goMonth(m){const [a,n]=monthDays(2026,m);state.range='month';state.day=Math.min(TODAY,a+n-1);drawMap()}
document.addEventListener('click',e=>{
 const b=e.target.closest('.yo button');if(!b)return;const d=b.dataset;
 if('yOpen' in d)open('streak');
 else if('yClose' in d)open('you');
 else if('yMenu' in d)menu(b);
 else if(d.yView){const m=b.closest('.menu').previousElementSibling;state.view=d.yView;drawView();menu(null);m.focus({preventScroll:true})}
 else if('yYear' in d){state.range=state.range=='year'?'month':'year';drawMap()}
 else if(d.yMonth){goMonth(+d.yMonth);$('[data-y-year]').focus({preventScroll:true})}
 else if(d.yShift)goMonth(dateOf(state.day).getUTCMonth()+ +d.yShift);
 else if(d.yPlay)play(d.yPlay);
 else if('ySpan' in d){state.span=state.span=='week'?'streak':'week';drawClimb()}
});
document.addEventListener('input',e=>{const d=e.target.dataset;if('yWeek' in d){stop();state.week=+e.target.value;drawBar()}if('yHike' in d){stop();state.hike=+e.target.value;drawClimb()}if('yBalance' in d){state.bal=+e.target.value;drawBalance()}});
{const g=$('[data-y-grid]');let on=false;const at=e=>{const c=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.month [data-y-i]');if(c)goDay(+c.dataset.yI)};
 g.onpointerdown=e=>{on=state.range=='month';if(on)at(e)};g.onpointermove=e=>{if(on)at(e)};addEventListener('pointerup',()=>on=false);addEventListener('pointercancel',()=>on=false);
 g.onkeydown=e=>{const n={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];if(n&&state.range=='month'){e.preventDefault();goDay(state.day+n)}}}
{const p=$('[data-y-plate]');let x=null,w;
 p.onpointerdown=e=>{stop();x=e.clientX;w=state.week;try{p.setPointerCapture(e.pointerId)}catch{}};
 p.onpointermove=e=>{if(x===null)return;const v=Math.min(LAST,Math.max(0,w+Math.round((e.clientX-x)/7)));if(v!==state.week){state.week=v;drawBar()}};
 p.onpointerup=p.onpointercancel=()=>x=null}
/* the view menu: opens from the filter icon, closes on a pick, a tap outside or Escape */
function menu(b){$$('[data-y-menu]').forEach(x=>{const m=x.nextElementSibling,on=x==b&&m.hidden;m.hidden=!on;x.setAttribute('aria-expanded',on);if(on)$('[aria-checked=true]',m).focus({preventScroll:true})})}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.menu,[data-y-menu]'))menu(null)});
document.addEventListener('keydown',e=>{const m=e.target.closest?.('.menu');if(e.key=='Escape'){const o=$('[data-y-menu][aria-expanded=true]');menu(null);o?.focus({preventScroll:true})}
 const n={ArrowDown:1,ArrowUp:-1}[e.key];if(m&&n){e.preventDefault();const l=$$('button',m);l[(l.indexOf(e.target)+n+l.length)%l.length].focus()}});
return {state,stop,draw,restore(v){for(const k in state)if(v&&k in v)state[k]=v[k];if(state.hike<since)state.hike=LAST;if(!VIEWS[state.view])state.view='bar'}}})();
