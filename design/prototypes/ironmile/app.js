// Ironmile prototype. Sections: samples, icons, screens, drawing, slide-up platters, reordering, actions, bar and plates, events, page.
const TRAVEL=[0.0013, 0.0058, 0.0103, 0.0217, 0.0341, 0.0512, 0.07, 0.0918, 0.1155, 0.1408, 0.168, 0.196, 0.2255, 0.2552, 0.2858, 0.3161, 0.3468, 0.3764, 0.4054, 0.4329, 0.4588, 0.4828, 0.5042, 0.5233, 0.5391, 0.5518, 0.5603, 0.5648, 0.5676]; // bar height above the floor position, in meters, one value per lifter picture
const ROUTE=[[86.0,318.0,474.0],[83.1,316.1,484.0],[80.1,314.4,494.0],[77.1,312.6,502.0],[74.2,310.9,509.0],[71.3,309.0,514.0],[68.5,307.0,518.0],[66.0,304.5,523.0],[64.5,301.5,530.0],[64.4,298.1,539.0],[65.4,294.7,549.0],[66.6,291.5,560.0],[67.7,288.2,570.0],[68.1,284.8,580.0],[67.0,281.6,591.0],[64.8,278.9,602.0],[62.3,276.5,613.0],[59.9,274.1,625.0],[58.2,271.1,638.0],[58.3,267.7,652.0],[59.9,264.6,665.0],[62.0,261.9,677.0],[64.3,259.3,689.0],[66.6,256.7,699.0],[68.8,254.1,708.0],[70.8,251.2,715.0],[72.4,248.2,719.0],[73.5,244.9,720.0],[74.3,241.6,718.0],[75.0,238.2,713.0],[75.7,234.8,706.0],[76.4,231.4,697.0],[77.2,228.1,688.0],[78.3,224.8,680.0],[80.1,221.9,673.0],[83.1,220.3,669.0],[86.6,220.0,669.0],[90.0,220.4,671.0],[93.4,220.8,674.0],[96.9,220.7,676.0],[98.8,218.1,675.0],[98.2,214.7,671.0],[97.3,211.4,665.0],[96.9,207.9,657.0],[97.7,204.6,650.0],[99.6,201.8,646.0],[101.9,199.2,646.0],[104.3,196.7,651.0],[106.8,194.3,658.0],[109.5,192.1,666.0],[112.2,190.1,674.0],[115.2,188.2,681.0],[118.2,186.7,690.0],[121.5,185.7,700.0],[125.0,185.7,713.0],[128.4,186.4,726.0],[131.6,187.5,738.0],[134.9,188.6,750.0],[138.2,189.6,760.0],[141.6,190.2,769.0],[145.0,189.6,778.0],[147.7,187.5,785.0],[149.7,184.7,791.0],[151.5,181.7,798.0],[153.4,178.9,805.0],[156.0,176.6,812.0],[159.3,176.1,818.0],[162.6,177.1,822.0],[165.7,178.7,823.0],[168.6,180.6,824.0],[171.4,182.6,826.0],[174.1,184.7,830.0],[176.9,186.7,835.0],[179.7,188.7,840.0],[182.7,190.6,844.0],[185.7,192.2,846.0],[189.0,193.2,846.0],[192.4,193.8,845.0],[195.8,194.1,842.0],[199.3,193.9,840.0],[202.7,193.4,837.0],[206.0,192.5,836.0],[209.2,191.1,835.0],[212.0,189.1,836.0],[213.6,186.1,838.0],[214.4,182.7,841.0],[215.0,179.3,846.0],[215.7,175.9,853.0],[216.8,172.7,862.0],[219.0,170.0,873.0],[221.6,167.7,883.0],[224.4,165.7,894.0],[227.4,164.0,902.0],[230.6,162.7,908.0],[233.9,162.0,913.0],[237.4,162.1,915.0],[240.6,163.3,916.0],[243.5,165.2,914.0],[246.2,167.3,911.0],[248.8,169.6,909.0],[251.5,171.8,907.0],[254.3,173.8,905.0],[257.3,175.4,903.0],[260.7,176.2,899.0],[264.1,176.0,894.0],[267.4,175.0,889.0],[270.6,173.8,884.0],[273.9,172.7,879.0],[277.3,171.9,874.0],[280.7,172.0,869.0],[284.1,172.6,863.0],[287.5,173.5,858.0],[290.8,174.5,853.0],[294.0,175.6,848.0],[297.2,176.9,842.0],[300.3,178.4,837.0],[303.3,180.2,832.0],[305.9,182.5,829.0],[307.3,185.5,827.0],[306.5,188.8,827.0],[304.7,191.8,827.0],[302.7,194.6,829.0],[300.7,197.4,831.0],[298.9,200.3,835.0],[297.7,203.6,838.0],[298.5,206.8,842.0],[301.1,209.1,843.0],[304.1,210.7,843.0],[307.3,212.0,840.0],[310.6,213.2,836.0],[313.8,214.4,831.0],[317.0,215.7,826.0],[320.1,217.2,821.0],[323.0,219.1,818.0],[325.5,221.5,815.0],[328.0,223.9,811.0],[330.4,226.4,804.0],[332.6,229.0,792.0],[334.8,231.7,776.0],[336.8,234.5,757.0],[338.4,237.6,737.0],[339.7,240.8,719.0],[340.2,244.2,704.0],[339.5,247.6,693.0],[338.0,250.6,685.0],[336.0,253.5,681.0],[333.8,256.1,678.0],[331.4,258.6,675.0],[328.9,260.9,672.0],[326.2,263.2,668.0],[323.5,265.3,662.0],[320.7,267.3,655.0],[317.7,269.1,645.0],[314.7,270.7,632.0],[311.4,271.7,620.0],[307.9,271.8,611.0],[304.6,271.2,605.0],[301.3,270.1,602.0],[298.0,268.9,601.0],[294.8,267.7,600.0],[291.4,267.0,600.0],[288.0,267.2,600.0],[284.6,267.8,603.0],[281.3,268.9,605.0],[278.4,270.8,607.0],[275.8,273.1,606.0],[273.7,275.8,603.0],[272.0,278.8,599.0],[270.5,281.9,597.0],[269.2,285.1,596.0],[267.8,288.3,596.0],[266.4,291.4,597.0],[264.8,294.5,598.0],[262.9,297.4,599.0],[260.4,299.7,600.0],[257.2,300.7,604.0],[253.7,300.3,609.0],[250.4,299.3,615.0],[247.2,298.1,620.0],[244.0,296.7,623.0],[240.8,295.5,625.0],[237.4,294.9,627.0],[234.2,295.9,629.0],[232.3,298.7,632.0],[231.0,302.0,634.0],[229.8,305.2,634.0],[227.8,308.0,633.0],[224.7,309.1,630.0],[221.3,308.5,627.0],[218.0,307.3,625.0],[214.8,306.0,625.0],[211.6,304.7,628.0],[208.4,303.6,631.0],[205.0,303.1,632.0],[201.7,304.2,631.0],[199.8,307.0,628.0],[198.7,310.3,622.0],[197.9,313.7,615.0],[197.3,317.1,608.0],[196.7,320.5,602.0],[196.1,323.9,598.0],[195.4,327.2,598.0],[194.2,330.5,601.0],[191.6,332.6,606.0],[188.3,332.0,610.0],[185.3,330.3,613.0],[182.4,328.4,613.0],[179.5,326.6,612.0],[176.1,325.8,609.0],[173.1,327.2,605.0],[170.9,329.9,601.0],[169.1,332.8,596.0],[167.4,335.9,590.0],[165.7,338.9,581.0],[163.7,341.7,572.0],[161.1,343.9,561.0],[157.9,345.2,550.0],[154.5,345.7,540.0],[151.0,345.5,532.0],[147.6,344.9,524.0],[144.3,343.9,517.0],[141.2,342.6,510.0],[138.4,340.6,502.0],[135.8,338.2,496.0],[133.5,335.7,491.0],[131.1,333.2,487.0],[128.6,330.8,482.0],[126.0,328.6,475.0],[122.9,327.0,466.0],[119.5,326.6,454.0],[116.1,327.2,442.0],[112.8,328.3,432.0],[109.6,329.4,425.0],[106.2,330.1,420.0],[102.8,329.9,420.0],[99.6,328.7,423.0],[96.7,326.8,429.0],[94.0,324.6,438.0],[91.4,322.3,447.0],[88.7,320.1,456.0],[86.0,318.0,474.0]]; // x, y on the map and elevation in feet
const MILES=4.2,MIN=45,MAX=315;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// Exercises: name, what you lift, weight, reps, sets, and its 3D demo in form.html if it has one. All sample numbers.
// What you lift decides which picker the set screen shows. There is no switch for it.
const LIB={
deadlift:['Deadlift','bar',225,5,5,'deadlift'],backsquat:['Back squat','bar',205,5,3,'squat'],frontsquat:['Front squat','bar',135,6,3,'front'],rdl:['Romanian deadlift','bar',155,8,3,'rdl'],
straight:['Straight-leg deadlift','dumbbells',50,8,3],swing:['Kettlebell swing','kettlebell',35,10,3],goblet:['Goblet squat','dumbbell',50,10,3,'goblet'],lunge:['Walking lunge','dumbbells',35,10,3],split:['Split squat','dumbbells',35,10,3,'split'],
legpress:['Leg press','machine',270,10,3],legcurl:['Leg curl','machine',90,12,3],legext:['Leg extension','machine',110,12,3,'legext'],thrust:['Hip thrust','bar',205,8,3,'thrust'],calf:['Calf raise','dumbbells',45,12,4,'calf'],
bench:['Bench press','bar',155,6,4,'bench'],dbbench:['Dumbbell bench press','dumbbells',60,8,3,'dbbench'],incline:['Incline dumbbell press','dumbbells',50,10,3],row:['Barbell row','bar',135,8,3,'row'],pulldown:['Lat pulldown','machine',120,10,3,'pulldown'],
press:['Overhead press','bar',95,6,3,'press'],dbpress:['Seated dumbbell press','dumbbells',45,8,3,'dbpress'],lateral:['Lateral raise','dumbbells',20,12,3,'lateral'],
curl:['Dumbbell curl','dumbbells',25,12,3],bbcurl:['Barbell curl','bar',65,10,3,'curl'],hammer:['Hammer curl','dumbbells',30,10,3,'hammer'],pushdown:['Triceps pushdown','machine',50,12,3,'pushdown']};
const GEAR={bar:['Barbell','lb'],dumbbells:['Dumbbells','lb each hand'],dumbbell:['Dumbbell','lb'],kettlebell:['Kettlebell','lb'],machine:['Machine','lb']};
const BELLS={d:Array.from({length:20},(_,i)=>5+i*5),k:[9,13,18,26,35,44,53,62,70,80,88]};
const rackFor=id=>({dumbbells:'d',dumbbell:'d',kettlebell:'k'})[LIB[id][1]];
const RUNS={ridge:['Ridge loop run',4.2,'easy pace','about 42 min, 410 ft of hills'],easy:['Easy run',3,'easy pace','about 30 min, mostly flat'],long:['Long run',8,'steady pace','about 1 h 20 min, mostly flat']};
const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],TODAY=(new Date().getDay()+6)%7;
const newEx=(id,n)=>({id,log:Array.from({length:n||LIB[id][4]},()=>[LIB[id][2],LIB[id][3],false])});
const ROUTINES={
lower:{name:'Lower body',ex:[['deadlift',5],['frontsquat',3],['straight',3],['swing',3],['legcurl',3]]},
upper:{name:'Upper body',ex:[['bench',4],['row',3],['press',3],['pulldown',3],['curl',3]]},
full:{name:'Full body',ex:[['backsquat',3],['bench',3],['row',3],['lunge',3]]}};
const WEEK=[['upper',null],[null,'easy'],[null,null],['full',null],[null,'easy'],['upper',null],[null,null]].map(([lift,run])=>({lift,run}));WEEK[TODAY]={lift:'lower',run:'ridge'};
const state={kit:false,wall:false,feel:null,until:0,undoSet:null,sound:true,own:[45,35,25,10,5,2.5],alt:false,look:'ember',likes:[false,false],plan:null,chat:[],lab:{page:'lib',k:'deadlift'},weight:225,reps:5,frame:13,going:false,cur:0,routines:ROUTINES,weeks:[WEEK,[null,null,null,null,null,null,null]],work:{k:'lower',at:0,ex:ROUTINES.lower.ex.map(e=>newEx(...e))},finished:[],made:0,mile:52,run:'idle',theme:'system',study:'today'};
try{state.theme=localStorage.getItem('ironmile-theme')||'system';state.look=localStorage.getItem('ironmile-look')||'ember'}catch{}
if(!THEMES[state.look])state.look='ember';
const P={prev:'M15 5l-7 7 7 7',filter:'M4 7.500h16M7.500 12.500h9M10.500 17.500h3',ok:'M5 12.500l4.500 4.500L19 7.500',

info:'M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v5.5M12 7.6v.01',grip:'M5 9h14M5 15h14',up:'M6 15l6-6 6 6',down:'M6 9l6 6 6-6',back:'M15 5l-7 7 7 7',bin:'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
next:'M9 5l7 7-7 7',close:'M6 6l12 12M18 6L6 18',check:'M5 12.5l5 5L19 7',play:'M8 5l11 7-11 7z',pause:'M8 5v14M16 5v14',
Home:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',Workout:'M3 10v4M6 6v12M9 8v8M9 12h6M15 8v8M18 6v12M21 10v4',Feed:'M4 5h16v9H9l-5 4zM8 9h8M12 18h4l4 3v-3',Coach:'M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z',
gear:'M9.93 5.31L10.22 2.77L13.78 2.77L14.07 5.31L15.27 5.81L17.27 4.22L19.78 6.73L18.19 8.73L18.69 9.93L21.23 10.22L21.23 13.78L18.69 14.07L18.19 15.27L19.78 17.27L17.27 19.78L15.27 18.19L14.07 18.69L13.78 21.23L10.22 21.23L9.93 18.69L8.73 18.19L6.73 19.78L4.22 17.27L5.81 15.27L5.31 14.07L2.77 13.78L2.77 10.22L5.31 9.93L5.81 8.73L4.22 6.73L6.73 4.22L8.73 5.81ZM12 9a3 3 0 100 6 3 3 0 000-6z',more:'M5 12h.1M12 12h.1M19 12h.1',minus:'M5 12h14',plus:'M5 12h14M12 5v14',form:'M10 8.500v7l5.500-3.500zM3 12a9 9 0 1118 0 9 9 0 01-18 0',send:'M12 20V5M5 11l7-7 7 7',lock:'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3',hill:'M3 19l7-14 4 8 2-4 6 10zM7 12l3 2 2-3',clock:'M21 12a9 9 0 11-18 0 9 9 0 0118 0M12 7v5l4 2',You:'M12 12a4 4 0 100-8 4 4 0 000 8zM5 20c1-4 4-5 7-5s6 1 7 5'};
Object.assign(P,{moon:'M20.5 15.5A9 9 0 0 1 8.500 3.500a9 9 0 1 0 12 12Z',scale:'M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3zM8 8q4-3 8 0M12 11l2-3',cube:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10',cal:'M4 6.500q0-1.500 1.500-1.500h13Q20 5 20 6.500v12q0 1.500-1.500 1.500h-13Q4 20 4 18.500zM4 10h16M8.500 3v4M15.500 3v4',photo:'M5.500 4h13Q21 4 21 6.500v11Q21 20 18.500 20h-13Q3 20 3 17.500v-11Q3 4 5.500 4zM3 16l5-5 5 5 3-3 5 4M15.500 9h.01'});
const icon=(n,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${n=='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const tabs=now=>`<nav class="tabs glass" aria-label="App tabs">${['Home','Workout','Feed','Coach','You'].map(t=>`<button data-tab="${t}"${t==now?' aria-current="page"':''}>${icon(t)}${t}</button>`).join('')}</nav>`;
const status=`<div class="status" aria-hidden="true"><span>9:41</span><i></i><svg width="72" height="14" viewBox="0 0 72 14" fill="currentColor"><path d="M0 9h3v4H0zm5-2h3v6H5zm5-3h3v9h-3zm5-3h3v12h-3zM24 5q9-9 18 0l-2 2q-7-7-14 0zm3 3q6-6 12 0l-2 2q-4-4-8 0zm3 3q3-3 6 0l-3 3z"/><rect x="48" y="1" width="21" height="12" rx="3.5" stroke="currentColor" fill="none" opacity=".5"/><rect x="50" y="3" width="17" height="8" rx="2"/><path d="M71 5v4q2-2 0-4"/></svg></div><div class="home"></div>`;
const head=(k)=>`<button class="back l glass" data-open="lift" aria-label="Every exercise in this workout">${icon('back',22)}</button><div class="restline" data-rest></div>${k=='duo'?'':`<button class="back m glass" data-do="setmenu" aria-label="More for this set">${icon('more',24)}</button>`}<div class="intro setintro"><div class="sethead"><h2 data-exname></h2><span data-setname></span></div><div class="num"><b data-weight></b><span>lb</span></div><p class="onend" data-onend aria-live="polite"></p></div>`;
const stepBox=(k,field,label)=>`<div class="field"><label for="${k}-${field}">${label}${field=='weight'?', <span data-unit="weight">lb</span>':''}</label><div class="stepbox"><button data-do="bump" data-a="${field}" data-b="-1" aria-label="Less ${label.toLowerCase()}">${icon('minus',20)}</button><input id="${k}-${field}" data-field="${field}" inputmode="${field=='reps'?'numeric':'decimal'}" autocomplete="off" enterkeyhint="done"><button data-do="bump" data-a="${field}" data-b="1" aria-label="More ${label.toLowerCase()}">${icon('plus',20)}</button></div></div>`;
const go='<button class="go" data-go></button>';
const rack=[45,35,25,10,5,2.5].map(d=>`<button class="p${Math.floor(d)}" data-add="${d}" aria-label="Add a ${d} to each end">${art('t'+d)}<b aria-hidden="true">${d}</b></button>`).join('');
const load=k=>`<div class="shade"></div>${art('w45','plate','data-plate')}<button class="peel" data-do="kit" aria-label="Load plates on the bar"></button><div class="grab" data-grab></div><div class="traybed glass"></div><canvas class="bar3" data-bar3 role="img" aria-label="3D bar with the plates for this set"></canvas><div class="row sides glass"><div class="ends"><p data-side aria-live="polite"></p><button class="off" data-off aria-label="Take off the outside plate on each end">Take off</button></div><div class="rack" role="group" aria-label="Plates">${rack}</div></div><div class="chips"><button data-do="scan" style="color:var(--link)">Scan bar</button><button data-do="plates">My plates</button><button data-do="strip">Take all off</button></div><div class="bells" data-bells role="group" aria-label="Weights on the rack"></div><div class="pins" data-pins aria-hidden="true">${'<i></i>'.repeat(15)}</div><div class="setstrip" data-strip role="group" aria-label="Sets"></div><div class="adjust">${stepBox(k,'weight','Weight')}${stepBox(k,'reps','Reps')}</div><div class="foot"><button class="cube glass" data-do="kit" aria-label="Load plates on the bar">${icon('cube',24)}</button>${k=='duo'?'':`<button class="formb glass" data-do="form" aria-label="See how it should move">${icon('form',25)}</button>`}${go}</div>`;
const lifter=k=>`<div class="body" role="img" aria-label="3D lifter doing a deadlift"><img data-man alt="">${art("p225","","data-bar")}</div><div class="height"><b data-inches></b>inches off<br>the floor</div><div class="row scrub glass"><button class="play" data-play></button><div><p data-cue></p><small data-cue2></small><input type="range" id="${k}-lift" data-lift min="0" max="28" aria-label="Lift position"></div></div>`;
/* Sample body numbers. Each list ends with today. */
const READY=[88,91,79,84,93,90,74,82,89,94,85,92,88];
/* Readiness, from the proposed formula in the Ironmile readiness score page. Start at 100 and take points off.
   The points each part can take are a choice still to be tested. */
const POINTS={lift:{feel:45,training:30,sleep:15,heart:10},run:{feel:35,training:20,sleep:20,heart:25}};
const part01=x=>Math.min(1,Math.max(0,x)),avg=a=>a.reduce((s,v)=>s+v,0)/a.length;
const spread=a=>{const m=avg(a);return Math.sqrt(a.reduce((s,v)=>s+(v-m)**2,0)/(a.length-1))};
const nightsLoss=(n,up)=>!n||n.baseline.length<14?undefined:part01(((up?1:-1)*(n.now-avg(n.baseline))/Math.max(spread(n.baseline),n.minSd)-.5)/2);
function readiness(m){
 const heart=[nightsLoss(m.heart,true),nightsLoss(m.hrv,false)].filter(x=>x!==undefined);
 const past=m.sessions?.filter(s=>!m.areas.length||s.areas.some(a=>m.areas.includes(a))).map(s=>({s,x:part01(1-s.hoursAgo/s.recovery)*Math.min(1.5,s.size)})).sort((a,b)=>b.x-a.x);
 const loss={feel:m.feel&&part01((Math.max(6,m.feel.usual??7)-m.feel.today)/4),training:past&&part01(past[0]?.x||0),
  sleep:m.sleep&&part01((Math.min(9,Math.max(7,m.sleep.usual??7))-Math.min(m.sleep.hours,m.sleep.last3))/3),heart:heart.length?avg(heart):undefined};
 const days=m.plan.length?m.plan:['lift','run'],most=p=>avg(days.map(d=>POINTS[d][p])),known=Object.keys(loss).filter(p=>loss[p]!==undefined),can=known.reduce((s,p)=>s+most(p),0);
 if(can<50)return {score:null,known,lost:[]};
 const lost=known.map(p=>({part:p,points:100*most(p)*loss[p]/can})).sort((a,b)=>b.points-a.points);
 return {score:Math.round(100-lost.reduce((s,l)=>s+l.points,0)),known,lost,from:past?.[0]?.s}}
const POUNDS=[185,184.6,185.2,184.4,184.8,184.2,184.6,184.4,184,184.2,183.6,184,183.2,183.4];
const NIGHT=[['Core',22],['Deep',38],['Core',40],['REM',14],['Core',46],['Deep',30],['Core',38],['Awake',4],['REM',24],['Core',52],['Awake',6],['REM',30],['Core',50],['REM',38],['Core',40],['Awake',4]]; // minutes, 10:52 PM to 6:48 AM
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length,week=mean(POUNDS.slice(7)),before=mean(POUNDS.slice(0,7));
const day=n=>{const d=new Date();d.setDate(d.getDate()-n);return d};
const dateOf=(w,i)=>day(TODAY-i-7*w).toLocaleDateString('en-US',{month:'short',day:'numeric'});
const ends=(a,b)=>`<text x="0" y="126">${a}</text><text x="342" y="126" text-anchor="end">${b}</text>`;
const from=day(13).toLocaleDateString('en-US',{month:'short',day:'numeric'});
const NIGHTS=[7.1,6.4,7.5,8,6.9,7.2,6.3,6.1,7.4,7.9,6.8,6.2,6.2,7.7];
// A small trend line that fades out under itself, like the ones in Apple's Health app.
function spark(vals,W=165,H=30,cls='spark'){const lo=Math.min(...vals),hi=Math.max(...vals),d='M'+vals.map((v,i)=>`${(i/(vals.length-1)*W).toFixed(1)} ${(H-5-(v-lo)/(hi-lo)*(H-10)).toFixed(1)}`).join('L');
 return `<svg class="${cls}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}V${H}H0Z" fill="url(#fade)"/><path d="${d}" fill="none" stroke="var(--link)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`}
const metrics={
ready:{tab:'Readiness',unit:'of 100',get value(){return asking()?'?':''+today().score},get sub(){return asking()?'1 tap':'of 100'},
 get title(){const s=today().score;return asking()?'How recovered do you feel?':s>74?'Go as planned':s>49?'Ease in':'Take it lighter'},get note(){return because()},get alt(){return `Readiness for the last 14 days, ${today().score} today`},
 chart:()=>[...READY,today().score].map((v,i)=>`<rect x="${(i*25.2).toFixed(1)}" y="${104-v}" width="14.4" height="${v}" rx="5" fill="var(--link)"${i<13?' opacity=".32"':''}/>`).join('')+ends(from,'Today')},
sleep:{tab:'Sleep',value:'88',sub:'7 h 42 min',unit:'of 100',title:'Slept well',note:'7 hours 42 minutes asleep, with 1 hour 8 minutes of deep sleep. You woke up twice.',alt:'Sleep stages from 10:52 PM to 6:48 AM',
 chart:()=>{const lanes=['Awake','REM','Core','Deep'],all=NIGHT.reduce((s,n)=>s+n[1],0);let t=0;
  return lanes.map((l,i)=>`<text x="0" y="${i*26+15}">${l}</text><path d="M52 ${i*26+10}H342" stroke="var(--hair)"/>`).join('')+NIGHT.map(([l,m])=>{const x=52+t/all*290,i=lanes.indexOf(l);t+=m;return `<rect x="${x.toFixed(1)}" y="${i*26+1}" width="${(m/all*290).toFixed(1)}" height="18" rx="${Math.min(5,m/all*145).toFixed(1)}" fill="${l=='Awake'?'var(--sub)':'var(--link)'}" opacity="${{Awake:1,REM:.6,Core:.36,Deep:1}[l]}"/>`}).join('')+'<text x="52" y="126">10:52 PM</text><text x="342" y="126" text-anchor="end">6:48 AM</text>'}},
weight:{tab:'Weight',value:'183.4',sub:'lb',unit:'lb',title:'Slowly coming down',note:`Your average this week is ${week.toFixed(1)} lb, down ${(before-week).toFixed(1)} lb from last week.`,alt:'Body weight for the last 14 days, 183.4 pounds today',
 chart:()=>{const p=POUNDS.map((v,i)=>[(4+i*25.5).toFixed(1),(92-(v-183)/2.4*76).toFixed(1)]),l='M'+p.map(q=>q.join(' ')).join('L'),e=p[13];
  return `<path d="${l}V104H4Z" fill="url(#fade)"/><path d="${l}" fill="none" stroke="var(--link)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${e[0]}" cy="${e[1]}" r="6.5" fill="var(--link)" stroke="var(--bg)" stroke-width="3"/><text x="0" y="8">${POUNDS[0]} lb</text>`+ends(from,'Today')}}};
const views={
today:()=>`<div class="floor"></div><div class="intro"><p class="kick">${day(0).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</p><h2 data-title></h2></div><button class="pill said" data-do="askagain"></button>
<div class="dial" data-dial><button class="ring" data-do="ready" data-ring><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="90"/><circle cx="100" cy="100" r="90" pathLength="100" data-arc/></svg><strong data-hero></strong><span data-ringword></span></button>
<div class="ask" role="group" aria-label="How recovered you feel, from 0 to 10">${Array.from({length:11},(_,i)=>{const t=(i*29-145)*Math.PI/180;return `<button data-do="feel" data-a="${i}" style="left:${(Math.sin(t)*126).toFixed(1)}px;top:${(-Math.cos(t)*126).toFixed(1)}px">${i}</button>`}).join('')}<button class="skip" data-do="feel" data-a="skip">Skip</button><i style="left:-84px">Worn out</i><i style="left:84px">Recovered</i></div></div>
<p class="note" data-note aria-live="polite"></p><div class="metrics"><button class="metric" data-do="sleep"><span>${icon('moon',17)}Sleep</span><b>7<i>h</i> 42<i>min</i></b>${spark(NIGHTS)}</button><button class="metric" data-do="weight"><span>${icon('scale',17)}Weight</span><b>183.4<i>lb</i></b>${spark(POUNDS)}</button></div><h3 class="sect">On your schedule</h3><div class="day list" data-daylist></div><button class="go" data-begin></button>${status}${tabs('Home')}`,
workout:()=>`<div class="floor"></div><div class="flow"><div class="intro low"><div class="sethead"><h2>This week</h2><span>${dateOf(0,0)} to ${dateOf(0,6)}</span></div></div><div class="week"><div><b data-weekmi></b>miles run</div><div><b data-weeklb></b>pounds lifted</div></div><div class="list days" data-week></div><h3 class="sec">Today</h3><div data-today></div><h3 class="sec">Routines</h3><div class="list" data-routines></div></div><div class="lid"></div><button class="back l glass" data-do="plan" data-a="0" aria-label="Plan your week">${icon('cal',22)}</button><button class="back m glass" data-do="more" aria-label="New routine, empty lift and exercises">${icon('plus',23)}</button><div class="under"></div><button class="go" data-begin></button>${status}${tabs('Workout')}`,
lift:()=>`<div class="floor"></div><div class="sheet"><div class="intro"><p class="kick" data-workkick></p><h2 class="name" data-workname></h2></div><div data-exlist></div><button class="wide1" data-do="add" data-a="work">Add exercise</button></div><div class="lid"></div><button class="done glass" data-do="finish">Finish</button><button class="back glass" data-tab="Workout" aria-label="Back to the Workout tab">${icon('close',20)}</button><div class="under"></div><button class="go" data-main></button>${status}`,
load:()=>`<div class="floor"></div>${head('load')}${load('load')}${status}`,
form:()=>`<div class="floor"></div><div class="intro"><p class="kick">How it should move</p><h2>Deadlift</h2></div>${lifter('form')}<div class="links"><button data-do="lab" data-a="det" data-b="deadlift">How to do it</button><button data-do="lab" data-a="rev">Your last set</button></div><button class="go" data-do="backtoset">Back to the lift</button>${status}`,
trail:()=>`<div class="map"><img src="${IMAGES.hill}" alt=""></div><svg class="track" viewBox="0 0 390 455" aria-hidden="true"><path d="${line(ROUTE)}" fill="none" stroke="#151515" stroke-width="8" stroke-linejoin="round" opacity=".75"/><path d="${line(ROUTE)}" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path data-done fill="none" stroke="var(--route)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><circle data-dot r="10" fill="var(--btn)" stroke="#fff" stroke-width="4"/></svg><div class="intro"><p class="kick" data-runkick></p><h2>Ridge loop</h2><div class="num"><b data-dist></b><span data-distunit></span></div></div><button class="back glass" data-tab="Workout" aria-label="Back to the Workout tab">${icon('close',20)}</button><div class="row trace glass"><dl><div><dt>At mile</dt><dd data-mile></dd></div><div><dt>Elevation</dt><dd data-elev></dd></div><div><dt>Slope</dt><dd data-slope></dd></div></dl><div class="profile"><svg viewBox="0 0 240 72" preserveAspectRatio="none" aria-hidden="true"><path d="${hills(240)}" fill="var(--hair)"/><path data-hills fill="var(--link)" opacity=".32"/><path d="${ridge(240)}" fill="none" stroke="var(--link)" stroke-width="2.4" vector-effect="non-scaling-stroke"/><path data-cursor stroke="var(--ink)" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg><input type="range" id="trail-mile" data-trail min="0" max="240" aria-label="Place along the route"></div></div><button class="go" data-run></button>${status}`,
duo:()=>`<div class="floor"></div><div class="clock" aria-hidden="true">9:41</div>${head('duo')}${load('duo')}<h3 class="rtitle">One deadlift</h3>${lifter('duo')}<div class="fold"></div>${tabs('Workout')}<div class="home"></div>`,
feed:()=>`<div class="floor"></div><div class="flow"><div class="intro"><p class="kick">Friends</p><h2>Feed</h2></div><div data-feed></div></div><div class="lid"></div>${status}${tabs('Feed')}`,
coach:()=>`<div class="floor"></div><div class="flow"><div class="intro"><p class="kick">${day(0).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</p><h2>Coach</h2></div><div data-coach></div></div><div class="lid"></div><div class="under"></div><form class="asker glass" data-ask><input id="ask-coach" autocomplete="off" maxlength="300" placeholder="Ask Coach" aria-label="Ask Coach"><button aria-label="Send">${icon('send',20)}</button></form>${status}${tabs('Coach')}`,
you:()=>`<div class="floor"></div><div class="flow"><div class="intro"><p class="kick">Your progress</p><h2>You</h2></div><div data-y-card></div><h3 class="sec">Insights</h3><div data-yougrid></div></div><div class="lid"></div><button class="back glass" data-open="prefs" aria-label="Settings">${icon('gear',23)}</button>${status}${tabs('You')}`,
streak:()=>'',
prefs:()=>`<div class="floor"></div><div class="flow"><div class="intro"><p class="kick">You</p><h2>Settings</h2></div><div data-prefs></div></div><div class="lid"></div><button class="back glass" data-open="you" aria-label="Back to You">${icon('close',20)}</button>${status}`,
lab:()=>'<iframe class="labframe" data-lab title="Exercise library and form review"></iframe>'};
const ROUTELINE=line(ROUTE);
function line(a){return 'M'+a.map(p=>p[0]+' '+p[1]).join('L')}
function y(i){return (66-(ROUTE[i][2]-420)/410*60).toFixed(1)}
function ridge(n){let s='M0 '+y(0);for(let i=1;i<=n;i++)s+='L'+i+' '+y(i);return s}
function hills(n){return ridge(n)+`L${n} 72L0 72Z`}
$$('.phone').forEach(p=>{const k=p.dataset.kind;p.innerHTML=views[k]();p.classList.toggle('full',['lift','form','trail'].includes(k));p.classList.toggle('setscreen',k=='load'||k=='duo');p.classList.toggle('withcta',k=='workout');p.classList.toggle('flowing',['workout','feed','coach','you','prefs'].includes(k));p.classList.toggle('yo',k=='you'||k=='streak')});

const SIZES=[45,35,25,10,5,2.5];
const greedy=(w,sizes)=>{let rem=(w-45)/2,out=[];for(const d of sizes)while(rem>=d){out.push(d);rem-=d}return [out,rem]};
const canMake=w=>!greedy(w,state.own)[1]; // with the plates you said you have
function eachSide(w){const [a,rem]=greedy(w,state.own);return rem?greedy(w,SIZES)[0]:a}
// The plates you put on a set stay in the order you put them on. A typed weight gets the fewest plates.
const onEnd=l=>{const p=l[3];return p&&45+2*p.reduce((t,d)=>t+d,0)==l[0]?p:eachSide(l[0])};
function inWords(a){ // [45,45,2.5] reads "Two 45s and a 2.5"
 const n={};a.forEach(d=>n[d]=(n[d]||0)+1);
 const t=[...new Set(a)].map(d=>n[d]>1?`${['two','three','four','five','six','seven','eight','nine','ten'][n[d]-2]||n[d]} ${d}s`:`a ${d}`);
 const s=t.length>1?t.slice(0,-1).join(', ')+' and '+t[t.length-1]:t[0]||'nothing, just the bar';
 return s[0].toUpperCase()+s.slice(1)}
const cues=[[0,'Set up','Bar over mid-foot, back flat.'],[3,'Off the floor','Push the floor away.'],[12,'Past the knee','Keep the bar close to your legs.'],[19,'Drive the hips','Push your hips to the bar.'],[26,'Lockout','Stand tall. Don’t lean back.']];
const set=(s,v)=>$$(s).forEach(e=>{if(e.textContent!==v)e.textContent=v});
let turn=null; // the number under your finger on the recovery dial
let carry=null,moving=''; // the exercise in your hand, and the one with its up and down buttons showing
const grip=(list,id,i)=>`<button class="grip" data-do="grip" data-a="${list}" data-b="${i}" aria-expanded="${moving==list+id}" aria-label="Move ${LIB[id][0]}">${icon('grip',20)}</button>`;
const movers=(list,id,i,n)=>moving!=list+id?'':`<button class="round" data-do="up" data-a="${list}" data-b="${i}" aria-label="Move ${LIB[id][0]} up"${i?'':' disabled'}>${icon('up',19)}</button><button class="round" data-do="down" data-a="${list}" data-b="${i}" aria-label="Move ${LIB[id][0]} down"${i<n-1?'':' disabled'}>${icon('down',19)}</button>`;
let warning='',swapped=false,shown=null,barWeight=225;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// This morning, from sample body numbers, the week so far and today's plan.
const LEGS=['deadlift','backsquat','frontsquat','rdl','straight','swing','goblet','split','thrust','legpress','legcurl','legext','calf','lunge'];
const areasOf=k=>[...new Set(liftsIn(k).map(e=>LEGS.includes(e[0])?'legs':'upper'))];
const asking=()=>state.feel===null;
function today(){const {lift,run}=sameDay(),sessions=[];
 state.weeks[0].slice(0,TODAY).forEach((d,i)=>{const h=(TODAY-i)*24;if(d?.lift){const a=areasOf(d.lift);sessions.push({day:DAYS[i],what:'lift',hoursAgo:h-2,recovery:a.includes('legs')?48:24,areas:a,size:1})}if(d?.run)sessions.push({day:DAYS[i],what:low(RUNS[d.run][0]),hoursAgo:h-9,recovery:d.run=='long'?48:24,areas:['legs'],size:1})});
 return readiness({plan:[lift&&'lift',run&&'run'].filter(Boolean),areas:[...new Set([...(lift?areasOf(lift):[]),...(run?['legs']:[])])],
  feel:typeof state.feel=='number'?{today:state.feel,usual:7}:undefined,sleep:{hours:7.7,last3:6.7,usual:7.4},heart:{now:52,baseline:[51,53,52,52,50,53,52,51,54,52,52,53,51,52],minSd:1.5},sessions})}
// The one or two biggest reasons, straight from the points that were taken off.
function because(){const {lost,from}=today(),say={feel:()=>'you feel less recovered than usual',training:()=>`your ${from.areas.includes('legs')?'legs are':'upper body is'} still tired from ${from.day}’s ${from.what}`,sleep:()=>'you’ve slept less than usual lately',heart:()=>'your heart rate was higher than usual overnight'};
 const skipped=state.feel=='skip',why=lost.filter(l=>l.points>=1.5).slice(0,skipped?1:2).map(l=>say[l.part]()).join(', and ');
 return (why?why[0].toUpperCase()+why.slice(1):'Nothing is holding you back today')+'.'+(skipped?' Tell us how you feel for a better score.':'')}
// Write into a box only when it changed. Pictures are named and filled in after, so the text stays short.
function put(e,html){if(!e||e.html===html)return false;e.html=html;e.innerHTML=html;return true}
function pics(){$$('[data-pic]').forEach(e=>{const s=IMAGES[e.dataset.pic];if(e.now!==e.dataset.pic){e.now=e.dataset.pic;e.setAttribute(e.tagName.toLowerCase()=='image'?'href':'src',s)}});paintAll()}
const spare=[[45,5,false]]; // stands in when a workout has no exercises yet
const ex=()=>state.work.ex[state.work.at],sets=()=>ex()?ex().log:spare;
const onABar=()=>!ex()||LIB[ex().id][1]=='bar',bells=()=>ex()&&BELLS[rackFor(ex().id)],least=()=>onABar()?MIN:bells()?bells()[0]:5;
const routine=k=>state.routines[k],workName=()=>routine(state.work.k)?.name||'New workout';
const left=e=>e.log.filter(l=>!l[2]).length;
const nextEx=()=>{const {ex:x,at}=state.work;for(let n=1;n<=x.length;n++){const i=(at+n)%x.length;if(left(x[i]))return i}return -1};
// The numbers on screen belong to one set, state.cur.
function pick(i){state.fixing=false;state.cur=Math.max(0,i);[state.weight,state.reps]=sets()[state.cur];warning='';swapped=false}
function show(i){state.work.at=i;pick(active())}
function loadWork(k){state.work={k,at:0,ex:routine(k)?routine(k).ex.map(e=>newEx(...e)):[]};pick(active())}
const count=()=>sets().filter(l=>l[2]).length;
const now=()=>sets().findIndex(l=>!l[2]); // the first set not logged yet, -1 when all are
const active=()=>now()<0?sets().length-1:now();
// Logging fills the next set with what you just did, unless you already changed it. Then the rest timer starts.
function logSet(i){if(!ex())return;const l=sets()[i],e=ex();l[2]=true;state.going=true;state.undoSet={id:e.id,i};state.until=Date.now()+90000;buzz(14);
 const n=sets()[i+1];if(n&&!n[2]&&!n[4]){[n[0],n[1]]=l;n[3]=l[3]}
 if(now()<0){const n=nextEx(),was=LIB[e.id][0];if(n>=0){show(n);toast(phoneOn(),`${was} done. Next, ${LIB[ex().id][0]}.`)}else state.until=0}
 pick(active())}
const phoneOn=()=>$(`#s-${state.study} .phone`);
// Sample numbers from the last time you did this lift.
const last=(id,i)=>id=='deadlift'?[[215,5],[215,5],[215,5],[215,5],[215,4]][i]:i<LIB[id][4]?[rackFor(id)?BELLS[rackFor(id)][Math.max(0,BELLS[rackFor(id)].indexOf(LIB[id][2])-1)]:LIB[id][2]-5,LIB[id][3]]:null;
const row=i=>{const id=ex().id,l=last(id,i),eq=LIB[id][1];return `<div class="set" data-row="${i}"><button class="last" data-last="${i}"${l?` aria-label="Set ${i+1}. Last time ${l[0]} pounds for ${l[1]}. Copy it"`:' disabled'}><b>Set ${i+1}</b>${l?l.join(' × '):'New'}</button><input class="lb" id="set-${i}-weight" data-field="weight" data-k="${i}" inputmode="decimal" autocomplete="off" aria-label="Set ${i+1} weight in pounds">${eq=='bar'?`<button class="plates" data-set="${i}"></button>`:`<button class="eq" data-set="${i}" aria-label="Set ${i+1}, open the set screen">${{dumbbells:'each hand',machine:'machine'}[eq]||'one bell'}</button>`}<input class="rp" id="set-${i}-reps" data-field="reps" data-k="${i}" inputmode="numeric" autocomplete="off" aria-label="Set ${i+1} reps"><button class="tick" data-tick="${i}" aria-label="Set ${i+1} done"><i>${icon('check',19)}</i></button></div>`};
// The plates on one end of the bar, inside plate first, the way they sit on the bar.
function stack(s){
 const n=s.length,step=n>5?34/(n-1):n>4?8:n>3?10:12,left=(74-40-step*(n-1))/2;
 if(!n)return `<span class="stack bare">${art('w45')}</span>`;
 return '<span class="stack">'+s.map((d,i)=>{const z=d>=10?40:d==5?31:28;return art('t'+d,'',`style="width:${z}px;height:${z}px;left:${left+i*step+(40-z)/2}px;top:${1+(40-z)/2}px"`)}).join('')+'</span>'}
function plates(i,s){const b=$(`.plates[data-set="${i}"]`);if(!b||b.dataset.w==s.join())return;b.dataset.w=s.join();b.innerHTML=stack(s);b.setAttribute('aria-label',`Set ${i+1} plates on each end: ${inWords(s)}. Open the bar`)}
function draw(){
 sets()[state.cur]=[state.weight,state.reps,...sets()[state.cur].slice(2)];
 drawLists();
 const SETS=sets().length,rows=$('[data-rows]'),bar=onABar(),lift=ex()?LIB[ex().id][0]:'New workout';
 if(rows&&rows.key!==ex().id+SETS){rows.key=ex().id+SETS;rows.innerHTML=sets().map((l,i)=>row(i)).join('')}
 $$('.setscreen').forEach(p=>{p.classList.toggle('bells-on',!!bells());p.classList.toggle('kit',bar&&state.kit);p.classList.toggle('empty',state.weight<=MIN);p.classList.toggle('pins-on',!bar&&!bells());p.classList.toggle('hasform',!!ex()&&!!LIB[ex().id][5]&&p.dataset.kind=='load')});$$('.cube').forEach(b=>b.setAttribute('aria-pressed',state.kit));$('.formb').hidden=!ex()||!LIB[ex().id][5];
 const {weight:w,frame:f}=state,sides=onEnd(sets()[state.cur]);
 $$('[data-weight]').forEach(e=>{if(!(bar&&barIn(e))&&e.textContent!==''+w)e.textContent=w});
 $$('[data-plate]').forEach(e=>{if(!bar)return;e.dataset.art='w'+w;if(shown!==null&&shown!==w){e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}});
 shown=w;
 const words=warning||inWords(sides),odd=bar&&[...sides].sort((a,b)=>b-a).join()!=greedy(w,SIZES)[0].join(); // the pictures only know the usual plates for a weight
 $$('.setscreen').forEach(p=>p.classList.toggle('odd',odd));
 $$('[data-side]').forEach(e=>{const h=(warning?'Check the numbers':swapped?'Same weight, fewer plates':'On each end')+'<strong>'+words+'</strong>';if(e.dataset.h!==h){e.dataset.h=h;e.innerHTML=h}e.classList.toggle('long',words.length>22)});
 $$('[data-add]').forEach(b=>b.disabled=!state.own.includes(+b.dataset.add)||!barIn(b)&&w+2*b.dataset.add>MAX);
 $$('[data-off]').forEach(b=>b.disabled=!sides.length);if(bar)BARS.forEach(b=>b.sync(sides));
 $$('[data-field]').forEach(e=>{const {k,field}=e.dataset,v=k?sets()[k][field=='reps'?1:0]:state[field];if(e!==document.activeElement)e.value=v});
 $$('[data-grab]').forEach(e=>e.classList.toggle('bare',!sides.length));
 const n=count(),going=state.going,c0=state.cur,cur=now(),mine=sets()[c0][2];
 set('[data-exname]',lift);$$('[data-exname]').forEach(e=>e.classList.toggle('long',lift.length>17));
 set('[data-setname]',mine?`Editing set ${c0+1}`:`Set ${c0+1} of ${SETS}`);drawSet(bar,w,cur,c0);
 $$('[data-go]').forEach(b=>{const t=!ex()?'Add an exercise':allDone()&&!state.fixing?'Finish workout':!going?`Start with ${w} × ${state.reps}`:c0==cur?`Log ${w} × ${state.reps}`:`Save set ${c0+1}`;if(b.textContent!==t)b.textContent=t});
 const X=state.work.ex,more=nextEx(),W=X.length;
 set('[data-workname]',workName());$('[data-do=finish]').hidden=!going;
 set('[data-workkick]',!W?'No exercises yet':going?(n==SETS&&more<0?'All sets done':`Lift ${state.work.at+1} of ${W}, set ${Math.min(cur<0?SETS:cur+1,SETS)} of ${SETS}`):`${W} lift${W>1?'s':''}, about ${minutes(X.map(e=>e.log.length))} min`);
 const next=$('.ex [data-next]');if(next&&bar)next.dataset.art='w'+sets()[active()][0];
 $$('[data-row]').forEach((b,k)=>{plates(k,onEnd(sets()[k]));if(going&&k==cur)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');$('.tick',b).setAttribute('aria-pressed',sets()[k][2])});
 if(rows){$('[data-addset]').disabled=SETS>=8;$('[data-dropset]').disabled=SETS<2||sets()[SETS-1][2]}
 set('[data-main]',!W?'Add an exercise':going&&n==SETS?(more<0?'Finish workout':`Next, ${LIB[X[more].id][0]}`):going?`Log set ${cur+1}: ${sets()[cur][0]} lb × ${sets()[cur][1]}`:'Start workout');
 if(bar)barWeight=w;
 $$('[data-man]').forEach(e=>e.src=IMAGES['b'+f]);
 $$('[data-bar]').forEach(e=>{e.dataset.art='p'+barWeight;e.style.transform=`translateY(${-(TRAVEL[f]*321.2/654*100).toFixed(3)}%)`});
 set('[data-inches]',(Math.max(0,TRAVEL[f]-TRAVEL[0])*39.37).toFixed(1));
 const c=cues.filter(c=>c[0]<=f).pop();set('[data-cue]',c[1]);set('[data-cue2]',c[2]);
 $$('[data-lift]').forEach(e=>{e.value=f;e.style.setProperty('--at',f/28*100+'%');e.setAttribute('aria-valuetext',c[1])});
 $$('[data-play]').forEach(b=>{const s=playing?'pause':'play';if(b.dataset.s!==s){b.dataset.s=s;b.innerHTML=icon(s);b.setAttribute('aria-label',playing?'Pause the lift':'Play the lift')}});
 const m=state.mile,at=m/240*MILES,a=Math.max(0,m-4),b=Math.min(240,m+4),r=ROUTE[m];
 const slope=Math.round((ROUTE[b][2]-ROUTE[a][2])/((b-a)/240*MILES*5280)*100);
 set('[data-mile]',at.toFixed(1));set('[data-elev]',r[2]+' ft');set('[data-slope]',(slope>0?'+':slope<0?'−':'')+Math.abs(slope)+'%');
 $('[data-dot]').setAttribute('cx',r[0]);$('[data-dot]').setAttribute('cy',r[1]);
 $('[data-done]').setAttribute('d',line(ROUTE.slice(0,m+1)));
 $('[data-hills]').setAttribute('d',hills(m));$('[data-cursor]').setAttribute('d',`M${m} 0V72`);
 $('[data-trail]').value=m;$('[data-trail]').setAttribute('aria-valuetext',`Mile ${at.toFixed(1)}, ${r[2]} feet`);
 const ask=asking(),hm=metrics.ready;$('#s-today .phone').classList.toggle('asking',ask);
 set('.said',state.feel=='skip'?'Answer':`You said ${state.feel}`);set('[data-title]',hm.title);if(!ask)set('[data-note]',hm.note);
 set('[data-hero]',ask?turn==null?'':''+turn:hm.value);set('[data-ringword]',ask?turn==null?'Tap a number, or drag around the ring':'of 10':'Readiness');
 {const arc=$('[data-arc]'),none=ask&&turn==null;arc.classList.toggle('zero',none);arc.style.strokeDasharray=`${ask?(turn||0)*8.06:today().score} 100`;const r=$('[data-ring]');r.inert=ask;r.setAttribute('aria-label',ask?'':`Readiness ${hm.value} of 100. See why`)}
 $$('.ask [data-a]').forEach(b=>b.classList.toggle('on',ask&&turn!=null&&b.dataset.a==turn));
 const on=state.run!='idle';
 set('[data-dist]',on?at.toFixed(1):''+MILES);set('[data-distunit]',on?`of ${MILES} mi`:'mi');
 set('[data-runkick]',{idle:'Today, easy run',on:'Running, sped up for the demo',done:'Run finished'}[state.run]);
 set('[data-run]',{idle:'Start',on:'End run',done:'Start over'}[state.run]);
 pics();
}
const allDone=()=>state.going&&state.work.ex.length&&state.work.ex.every(e=>!left(e));
// The parts of the set screen that depend on what you lift: the sets, the rack, the pin and the words under the number.
function drawSet(bar,w,cur,c0){
 const rk=bells(),eq=ex()?LIB[ex().id][1]:'bar';
 $$('[data-strip]').forEach(e=>{if(put(e,sets().map((l,i)=>{const at=i==c0;return `<button data-do="toset" data-a="${i}"${at?' aria-current="step"':''} aria-label="Set ${i+1}, ${l[2]?`${l[0]} pounds, ${l[1]} reps, done`:i==cur?'now':'next'}"><b>${l[2]?`${l[0]}×${l[1]}`:i==cur?'Now':'Set '+(i+1)}</b><small>${l[2]?at?'Editing':'Done':i==cur?'Set '+(i+1):'Next'}</small></button>`}).join(''))){const b=$('[aria-current]',e);if(b)e.scrollLeft=b.offsetLeft-e.clientWidth/2+31}});
 set('[data-unit=weight]',GEAR[eq][1]);
 if(!bar)set('[data-onend]',{dumbbells:'In each hand',dumbbell:'One dumbbell',kettlebell:'One bell',machine:'Set the pin here'}[eq]);
 else{const s=onEnd(sets()[c0]),t=warning||(s.length?inWords(s)+' on each end':'Just the bar');$$('[data-onend]').forEach(e=>{if((!state.kit||!barIn(e))&&e.textContent!==t)e.textContent=t})}
 if(!bar&&!rk)$$('[data-pins] i').forEach((e,k)=>{const at=k%15,top=Math.min(14,Math.max(0,Math.ceil(w/20)-1));e.className=(at<=top?'on':'')+(at==top?' pin':'')});
 if(rk)$$('[data-bells]').forEach(e=>{const t=rackFor(ex().id);
  if(put(e,rk.map(v=>`<button data-do="bell" data-a="${v}">${art(t+v)}${v} lb</button>`).join('')))e.at=null;
  $$('button',e).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.a==w));
  if(e.at!==w&&!e.mine&&e.clientWidth){const to=rk.indexOf(w)*152;if(e.at==null||still.matches)e.scrollLeft=to;else e.scrollTo({left:to,behavior:'smooth'});e.at=w}});
 drawRest()}
function drawRest(){const s=Math.ceil((state.until-Date.now())/1000);
 if(state.until&&s<=0){state.until=0;buzz(30)}
 const u=state.undoSet,left=`Rest ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`,resting=state.until&&s>0&&!allDone();
 // each second only the words change, so a tap on Skip is never lost to a rebuilt button
 if(resting&&$('[data-rest] [data-do=skiprest]')){set('[data-rest] span',left);return}
 put($('[data-rest]'),resting?`<span>${left}</span><button data-do="skiprest">Skip</button>`:u&&state.going&&state.work.ex.some(e=>e.id==u.id&&e.log[u.i]?.[2])?'<button data-do="undoset">Undo last set</button>':'')}
setInterval(drawRest,500);
const minutes=a=>Math.max(5,Math.round(a.reduce((s,n)=>s+n,0)*3.45/5)*5);
const liftsIn=k=>routine(k).ex,timeFor=k=>minutes(liftsIn(k).map(e=>e[1])),plural=(n,w)=>n+' '+w+(n==1?'':'s');
const poundsIn=k=>liftsIn(k).reduce((s,[id,n])=>s+LIB[id][2]*LIB[id][3]*n*(LIB[id][1]=='dumbbells'?2:1),0);
const isDone=k=>state.finished.some(f=>f.k==k);
const busy=k=>state.going&&state.work.k===k;
const sameDay=()=>state.weeks[0][TODAY]||{lift:null,run:null};
// The bar picture for a routine: the set you are on, or its first bar lift.
function cover(k){if(state.work.k===k&&ex()&&onABar())return 'w'+sets()[active()][0];const e=liftsIn(k).find(e=>LIB[e[0]][1]=='bar');return e?'w'+LIB[e[0]][2]:'w45'}
const liftState=k=>isDone(k)?'Done':busy(k)?`Lift ${state.work.at+1} of ${state.work.ex.length}`:'Open';
const runState=k=>k!='ridge'?'Open':{idle:'Open',on:'Running',done:'Done'}[state.run];
function drawLists(){
 const {lift,run}=sameDay(),mile=(state.mile/240*MILES).toFixed(1);
 put($('[data-daylist]'),(lift?`<button data-do="lift" data-a="${lift}"><span class="badge">${icon('Workout',24)}</span><span class="what"><b>${esc(routine(lift).name)}</b><small>${isDone(lift)?'Done':busy(lift)?`${liftState(lift)}, in progress`:`10:30 AM, ${plural(liftsIn(lift).length,'lift')}, about ${timeFor(lift)} min`}</small></span>${icon('next',18)}</button>`:'')+(run?`<button data-do="run" data-a="${run}"><span class="badge">${icon('hill',24)}</span><span class="what"><b>${RUNS[run][0]}</b><small>${run=='ridge'&&state.run=='on'?`Running now, mile ${mile}`:run=='ridge'&&state.run=='done'?`Done, ${mile} mi`:`5:30 PM, ${RUNS[run][1]} mi, ${RUNS[run][2]}`}</small></span>${icon('next',18)}</button>`:'')+(lift||run?'':`<button data-do="plan" data-a="0"><span class="what"><b>Rest day</b><small>Nothing is planned. Tap to plan the week.</small></span>${icon('next',18)}</button>`));
 set('[data-begin]',{lift:()=>(busy(lift)?'Back to ':'Start ')+low(routine(lift).name),run:()=>(run=='ridge'&&state.run=='on'?'Back to ':'Start ')+low(RUNS[run][0]),see:()=>'See today’s workouts',plan:()=>'Plan the week'}[homeStep()]());
 const wk=state.weeks[0],mi=wk.slice(0,TODAY).reduce((s,d)=>s+(d?.run?RUNS[d.run][1]:0),0)+(state.run=='done'?+mile:0),lb=wk.slice(0,TODAY).reduce((s,d)=>s+(d?.lift?poundsIn(d.lift):0),0)+state.finished.reduce((s,f)=>s+f.lb,0);
 set('[data-weekmi]',mi.toFixed(1));set('[data-weeklb]',lb<1000?''+lb:(lb/1000).toFixed(1)+'k');
 put($('[data-week]'),state.weeks[0].map((d,i)=>{const some=d&&(d.lift||d.run),done=some&&(i<TODAY||i==TODAY&&(!d.lift||isDone(d.lift))&&(!d.run||d.run=='ridge'&&state.run=='done'));
  const small=!some?'Recovery':[d.lift&&plural(liftsIn(d.lift).length,'lift'),d.run&&RUNS[d.run][1]+' mi'].filter(Boolean).join(', ');
  return `<button data-do="day" data-a="0" data-b="${i}" class="${i==TODAY?'now':''}"><span class="dow">${DAYS[i].slice(0,3)}</span><span class="what one"><b>${some?esc(d.lift&&d.run?routine(d.lift).name+' and run':dayWords(d)):'Rest day'}</b><small>${small}</small></span>${done?`<em>${icon('check',16)}Done</em>`:i==TODAY?'<em>Today</em>':some?`<em>${d.lift?timeFor(d.lift)+' min':'about '+Math.round(RUNS[d.run][1]*10)+' min'}</em>`:''}</button>`}).join(''));
 put($('[data-today]'),(lift?`<button class="card a" data-do="lift" data-a="${lift}">${art(cover(lift),'bar')}<span>${esc(routine(lift).name)}</span><small>10:30 AM, ${plural(liftsIn(lift).length,'lift')}</small><b>${timeFor(lift)}<i>min</i></b><em>${liftState(lift)}</em></button>`:'')+(run?`<button class="card b" data-do="run" data-a="${run}">${run=='ridge'?`<svg viewBox="42 146 306 218" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image data-pic="hill" width="390" height="455" preserveAspectRatio="none"/><path d="${ROUTELINE}" fill="none" stroke="#151515" stroke-width="9" stroke-linejoin="round" opacity=".75"/><path d="${ROUTELINE}" fill="none" stroke="#fff" stroke-width="4.5" stroke-linejoin="round"/></svg>`:''}<span>${RUNS[run][0]}</span><small>5:30 PM, ${RUNS[run][2]}</small><b>${RUNS[run][1]}<i>mi</i></b><em>${runState(run)}</em></button>`:'')+(lift||run?'':'<p class="restday"><b>Rest day</b>Nothing is planned today. Start a routine below if you feel like it.</p>'));
 put($('[data-routines]'),Object.keys(state.routines).map(k=>`<button data-do="routine" data-a="${k}"><span class="what one"><b>${esc(routine(k).name)}</b><small>${liftsIn(k).map(e=>LIB[e[0]][0]).join(', ')}</small></span>${icon('next',18)}</button>`).join(''));
 const {ex:x,at}=state.work;
 if(!carry)put($('[data-exlist]'),x.map((e,i)=>{const [name,eq]=LIB[e.id],n=e.log.length;return i==at?`<div class="lift ex" data-item="${i}"><div>${eq=='bar'?`<span class="thumb">${art('w45','','data-next')}</span>`:''}<h3>${name}</h3>${movers('work',e.id,i,x.length)||`<button class="round" data-do="drop" data-a="${i}" aria-label="Remove ${name} from this workout">${icon('bin',19)}</button>`}${grip('work',e.id,i)}</div><div class="cols" aria-hidden="true"><span>Last time</span><span>lb</span><span></span><span>reps</span><span></span></div><div data-rows></div><div class="more"><button data-addset>Add set</button><button data-dropset>Remove last</button>${LIB[e.id][5]?'<button data-do="form">See form</button>':''}</div></div>`:`<div class="xrow" data-item="${i}"><button class="open" data-do="ex" data-a="${i}"><span class="what"><b>${name}</b></span>${movers('work',e.id,i,x.length)?'':left(e)?`<em>${n-left(e)?`${n-left(e)} of ${plural(n,'set')}`:plural(n,'set')}</em>`:`<i>${icon('check',16)}</i>`}</button>${movers('work',e.id,i,x.length)}${grip('work',e.id,i)}</div>`}).join(''));
 drawPages();drawPanel();
}
const low=s=>esc2(s[0].toLowerCase()+s.slice(1)),esc2=s=>s; // set() writes plain text, so no escaping there
const dayWords=d=>!d?'Nothing planned':[d.lift&&routine(d.lift).name,d.run&&RUNS[d.run][0]].filter(Boolean).join(', ')||'Rest';
function homeStep(){const {lift,run}=sameDay();if(lift&&!isDone(lift))return 'lift';if(run&&!(run=='ridge'&&state.run=='done'))return 'run';return lift||run?'see':'plan'}

// The platter: one thing slides up over the Workout tab or the lift.
let panel=null,draft=null,opener=null,undo=null;
const exLines=list=>list.map(([id,n])=>`<div><span class="what"><b>${LIB[id][0]}</b><small>${plural(n,'set')} of ${LIB[id][3]}</small></span><em>${LIB[id][2]} lb${LIB[id][1]=='dumbbells'?'<br>each hand':''}</em></div>`).join('');
const topBar=(kick,title)=>{const x=`<button class="round" data-do="shut" aria-label="Close">${icon('close',19)}</button>`;return `<div class="top" data-pull>${panel.from?`<button class="round" data-do="backup" aria-label="Back">${icon('back',20)}</button>`:x}<div><h3 id="platter-title">${title}</h3><p>${kick}</p></div>${panel.from?x:''}</div>`};
const acts=(...b)=>`<div class="acts">${b.filter(Boolean).map(([t,act,a='',b2=''],i)=>`<button${i?'':' class="main"'} data-do="${act}" data-a="${a}" data-b="${b2}">${t}</button>`).join('')}</div>`;
const info=(kind,k,name)=>`<button class="info" data-do="peek" data-a="${kind}" data-b="${k}" aria-label="See ${name}">${icon('info',24)}</button>`;
const pickRow=(on,act,a,name,sub)=>(a?'<div class="prow" role="presentation">':'')+`<button role="radio" aria-checked="${on}" data-do="${act}" data-a="${a}"><span class="what"><b>${name}</b>${sub?`<small>${sub}</small>`:''}</span><span class="dot">${icon('check',15)}</span></button>`+(a?info(act=='putlift'?'lift':'run',a,name)+'</div>':'');
function changes(){const b=routine(state.work.k);if(!b)return [];const was=Object.fromEntries(b.ex),is=Object.fromEntries(state.work.ex.map(e=>[e.id,e.log.length]));
 return [...Object.keys(is).filter(i=>!(i in was)).map(i=>`Added ${LIB[i][0]}`),...Object.keys(was).filter(i=>!(i in is)).map(i=>`Removed ${LIB[i][0]}`),...Object.keys(is).filter(i=>i in was&&was[i]!=is[i]).map(i=>`${LIB[i][0]}: ${plural(is[i],'set')}, was ${was[i]}`),...(Object.keys(was).filter(i=>i in is).join()!=Object.keys(is).filter(i=>i in was).join()?['New exercise order']:[])]}
const panels={
day(){const {w,d}=panel,plan=state.weeks[w][d]||{},today=!w&&d==TODAY,past=!w&&d<TODAY,extra=today?state.finished:[];
 const lifts=extra.map(f=>`<h4>${esc(f.name)}<small>Done, ${plural(f.sets,'set')}, ${f.lb.toLocaleString('en-US')} lb in all</small></h4><div class="list">${f.ex.map(([id,s])=>`<div><span class="what"><b>${LIB[id][0]}</b><small>${s.map(q=>q.join(' × ')).join(', ')}</small></span></div>`).join('')}</div>`).join('')
  +(plan.lift&&!(today&&isDone(plan.lift))?`<h4>${esc(routine(plan.lift).name)}<small>${plural(liftsIn(plan.lift).length,'lift')}, about ${timeFor(plan.lift)} min</small></h4><div class="list">${exLines(liftsIn(plan.lift))}</div>`:'');
 const r=plan.run&&RUNS[plan.run],runs=r?`<h4>${r[0]}<small>${today&&plan.run=='ridge'&&state.run=='done'?'Done':r[2]}</small></h4><div class="list"><div><span class="what"><b>${r[1]} miles</b><small>${r[3]}</small></span></div></div>`:'';
 const openLift=today&&plan.lift&&!isDone(plan.lift),openRun=today&&plan.run&&!(plan.run=='ridge'&&state.run=='done');
 return [`${DAYS[d]}, ${dateOf(w,d)}`,today?'Today':past&&(lifts||runs)?'Done':`${DAYS[d]}`,(lifts+runs)||'<p class="say">Nothing to do. Rest up.</p>',
  acts(openLift&&[(busy(plan.lift)?'Back to ':'Start ')+esc(low(routine(plan.lift).name)),'lift',plan.lift],openRun&&['Open '+low(r[0]),'run',plan.run],!past&&['Change this day','setday',w,d],past&&['Close','shut'])]},
plan(){const {w}=panel,wk=state.weeks[w],n=wk.filter(d=>d&&(d.lift||d.run)).length;
 return [n?`${plural(n,'day')} with a workout`:'Nothing planned yet','Plan your week',`<div class="seg weeks" role="group" aria-label="Week">${['This week','Next week'].map((t,i)=>`<button data-do="week" data-a="${i}" aria-pressed="${i==w}">${t}</button>`).join('')}</div><div class="list">${wk.map((d,i)=>{const past=!w&&i<TODAY;return `<button data-do="${past?'day':'setday'}" data-a="${w}" data-b="${i}"><span class="what"><b>${DAYS[i]}${!w&&i==TODAY?', today':''}</b><small>${esc(dayWords(d))}${past&&d&&(d.lift||d.run)?', done':''}</small></span><em>${dateOf(w,i)}</em>${icon('next',16)}</button>`}).join('')}</div>`,
  acts(['Done','shut'],w&&!n&&['Copy this week','copyweek'])]},
setday(){const {w,d}=panel,p=state.weeks[w][d]||{},held=!w&&d==TODAY&&state.going;
 return [dateOf(w,d),DAYS[d],`<h4>Lift</h4><div class="list" role="radiogroup" aria-label="Lift">${held?`<div class="prow"><div><span class="what"><b>${esc(workName())}</b><small>In progress. Finish it to change today’s lift.</small></span></div>${routine(state.work.k)?info('lift',state.work.k,esc(workName())):''}</div>`:pickRow(!p.lift,'putlift','','No lift')+Object.keys(state.routines).map(k=>pickRow(p.lift==k,'putlift',k,esc(routine(k).name),`${plural(liftsIn(k).length,'lift')}, about ${timeFor(k)} min`)).join('')}</div><h4>Run</h4><div class="list" role="radiogroup" aria-label="Run">${pickRow(!p.run,'putrun','','No run')+Object.keys(RUNS).map(k=>pickRow(p.run==k,'putrun',k,RUNS[k][0],`${RUNS[k][1]} mi, ${RUNS[k][2]}`)).join('')}</div>`,acts([panel.from?'Save day':'Done',panel.from?'backup':'shut'])]},
routine(){const {k}=panel;return ['Routine',esc(routine(k).name),`<p class="say">${plural(liftsIn(k).length,'lift')}, about ${timeFor(k)} min</p><div class="list">${exLines(liftsIn(k))}</div>`,acts(busy(k)?['Back to the workout','lift',k]:['Start now','startnow',k],['Edit routine','edit',k])]},
build(){return [draft.k?'Edit routine':'New routine',draft.k?esc(routine(draft.k).name):'Build a routine',`<label class="namebox">Name<input id="routine-name" data-name maxlength="40" autocomplete="off" placeholder="Like Push day" value="${esc(draft.name)}"></label>${draft.ex.length?`<div class="list build">${draft.ex.map(([id,n],i)=>`<div data-item="${i}"><span class="what"><b>${LIB[id][0]}</b><span class="steps"><button data-do="fewer" data-a="${i}" aria-label="One set fewer of ${LIB[id][0]}"${n<2?' disabled':''}>−</button><span>${plural(n,'set')}</span><button data-do="extra" data-a="${i}" aria-label="One set more of ${LIB[id][0]}"${n>7?' disabled':''}>+</button></span></span>${movers('draft',id,i,draft.ex.length)||`<button class="round" data-do="cut" data-a="${i}" aria-label="Remove ${LIB[id][0]}">${icon('bin',18)}</button>`}${grip('draft',id,i)}</div>`).join('')}</div>`:'<p class="say">Add the exercises you want to save together.</p>'}`,acts(['Save routine','save'],['Add exercise','add','draft'])]},
add(){const have=new Set(panel.to=='work'?state.work.ex.map(e=>e.id):draft.ex.map(e=>e[0]));
 return [panel.to=='work'?esc(workName()):'Routine','Add an exercise',`<div class="list">${Object.keys(LIB).map(id=>`<button data-do="addone" data-a="${id}"${have.has(id)?' disabled':''}><span class="what"><b>${LIB[id][0]}</b><small>${GEAR[LIB[id][1]][0]}</small></span><em>${have.has(id)?'Added':'Add'}</em></button>`).join('')}</div>`,'']},
finish(){const all=state.work.ex.flatMap(e=>e.log),n=all.filter(l=>l[2]).length,rest=all.length-n,c=changes(),own=routine(state.work.k),name=esc(workName());
 if(!n)return ['No sets ticked','Nothing to save yet','<p class="say">Tick a set to save it, or leave this workout without saving.</p>',acts(['Keep lifting','shut'],['Leave without saving','leave'])];
 const said=`<p class="say"><b>${plural(n,'set')} done.</b>${rest?` ${plural(rest,'set')} ${rest==1?'is':'are'} not ticked and won’t be saved.`:' Nice work.'}</p>`;
 if(!own)return ['Finish workout','Save this as a routine?',said+`<label class="namebox">Routine name<input id="routine-name" data-name maxlength="40" autocomplete="off" placeholder="Like Push day" value="${esc(draft?.name||'')}"></label><p class="say">Your workout is saved either way.</p>`,acts(['Save as a routine','end','new'],['Just save the workout','end'],['Keep lifting','shut'])];
 if(!c.length)return ['Finish workout',`Finish ${name}?`,said,acts(['Finish and save','end'],['Keep lifting','shut'])];
 return ['Finish workout',`Update ${name} too?`,said+`<p class="say">You changed the workout as you went:</p><div class="list">${c.map(t=>`<div><span class="what"><b>${t}</b></span></div>`).join('')}</div><p class="say" style="padding-top:12px">Updating the routine also changes it on every day you’ve planned it.</p>`,acts(['Update the routine','end','update'],['Keep for this workout only','end'],['Keep lifting','shut'])]}};
let over=null; // what the second platter shows, on top of the first
function drawOver(){
 const base=$('.platter');let t=$('.platter.two');if(!panel)over=null;
 if(!over){if(t){const s=$('.scrim.two'),away=()=>[t,s].forEach(e=>e.remove());[t,s].forEach(e=>{e.classList.remove('two','in');e.classList.add('gone');e.inert=true});if(still.matches||!panel)away();else setTimeout(away,220)}
  if(base&&base.inert){base.inert=false;base.classList.remove('behind')}return}
 if(!t){base.insertAdjacentHTML('afterend','<button class="scrim two in" data-do="unpeek" tabindex="-1" aria-label="Close"></button><div class="platter two in" role="dialog" aria-modal="true" aria-labelledby="peek-title" tabindex="-1"></div>');t=$('.platter.two');base.inert=true;base.classList.add('behind')}
 const {kind,k}=over,{w,d}=panel,run=RUNS[k],on=state.weeks[w][d]?.[kind]==k,held=kind=='lift'&&!w&&d==TODAY&&state.going,where=!w&&d==TODAY?'today':DAYS[d],name=kind=='lift'?esc(routine(k).name):run[0];
 if(put(t,`<div class="top" data-pull><button class="round" data-do="unpeek" aria-label="Close">${icon('close',19)}</button><div><h3 id="peek-title">${name}</h3><p>${on?(where=='today'?'On today’s plan':`On ${where}’s plan`):kind=='lift'?'Routine':'Run'}</p></div></div><div class="inner">${kind=='lift'?`<p class="say">${plural(liftsIn(k).length,'lift')}, about ${timeFor(k)} min</p><div class="list">${exLines(liftsIn(k))}</div>`:`<div class="list"><div><span class="what"><b>${run[1]} miles, ${run[2]}</b><small>${run[3]}</small></span></div></div>`}</div>`+(on||held?acts(['Done','unpeek']):acts([where=='today'?'Use today':`Use on ${where}`,'peekuse'],['Back to the list','unpeek']))))t.focus({preventScroll:true})}
function drawPanel(fresh){
 if(carry&&panel)return;
 let box=$('.platter:not(.two,.gone)');
 if(!panel){if(box){box.parentNode.querySelectorAll('[data-inert]').forEach(e=>{e.inert=false;delete e.dataset.inert});$('.scrim').remove();box.remove()}return drawOver()}
 const phone=$(`#s-${panel.on} .phone`);
 if(!box){phone.insertAdjacentHTML('beforeend',`<button class="scrim in" data-do="shut" tabindex="-1" aria-label="Close"></button><div class="platter in" role="dialog" aria-modal="true" aria-labelledby="platter-title" tabindex="-1"></div>`);box=$('.platter',phone);[...phone.children].forEach(e=>{if(e!==box&&!e.matches('.scrim,.toast')){e.inert=true;e.dataset.inert=''}})}
 const [kick,title,body,foot]=panels[panel.v](),at=$('.inner',box)?.scrollTop||0;
 const el=document.activeElement,was=box.contains(el)&&el.dataset.do?`[data-do="${el.dataset.do}"][data-a="${el.dataset.a||''}"]`:'';
 if(put(box,topBar(kick,title)+`<div class="inner">${body}</div>`+foot)){if(!fresh)$('.inner',box).scrollTop=at;((!fresh&&was&&$(was,box))||box).focus({preventScroll:true})}
 drawOver();
}
function slide(on,v,more={},from=null){over=null;if(panel&&panel.on!=on)shut();if(!panel){opener=document.activeElement;if(state.study!=on)open(on)}panel={on,v,...more,from};if($('.platter'))$('.platter').html='';draw();drawPanel(true);const i=$('.platter .inner');if(i)i.scrollTop=0}
function shut(){if(!panel||carry)return;if(moving.startsWith('draft'))moving='';panel=null;draft=null;draw();const o=opener&&opener.isConnected?opener:opener?.dataset?.do&&$(`[data-do="${opener.dataset.do}"][data-a="${opener.dataset.a||''}"][data-b="${opener.dataset.b||''}"]`);o?.focus?.({preventScroll:true});opener=null}
const tell=(text,back)=>toast($(`#s-${panel?panel.on:state.study} .phone`),text,back);
function useLift(k){if(state.going&&state.work.k!==k){shut();open('lift');return toast(phoneOn(),`Finish ${workName()} first`)}
 if(isDone(k)&&!state.going)return slide('workout','day',{w:0,d:TODAY});
 if(!state.going&&state.work.k!==k)loadWork(k);const on=state.going&&!allDone();if(on)pick(active());shut();draw();open(on?'load':'lift')}
function useRun(k){if(k!='ridge')return tell('The map for this run isn’t built yet');shut();open('trail')}
// Not started yet, so the lift follows today's plan and the saved routine.
function follow(){const k=sameDay().lift;if(!state.going)loadWork(k||(routine(state.work.k)?state.work.k:'lower'))}
// Move an exercise: hold it and drag, drag its two lines, tap them for up and down buttons, or use the arrow keys.
const heard=document.createElement('div');heard.className='unseen';heard.setAttribute('role','status');document.body.append(heard);
function reorder(list,from,to){if(from==to)return;
 if(list=='work'){const w=state.work,on=ex();w.ex.splice(to,0,w.ex.splice(from,1)[0]);w.at=w.ex.indexOf(on)}
 else draft.ex.splice(to,0,draft.ex.splice(from,1)[0]);
 const a=list=='work'?state.work.ex.map(e=>e.id):draft.ex.map(e=>e[0]);heard.textContent=`${LIB[a[to]][0]} is now ${to+1} of ${a.length}`}
const box=list=>$(list=='work'?'[data-exlist]':'.build');
function nudgeBy(list,i,by){const n=list=='work'?state.work.ex.length:draft.ex.length,to=i+by;if(to<0||to>=n)return i;reorder(list,i,to);buzz(6);draw();return to}
let press=null;
const liftable=t=>{const item=t.closest('[data-item]');if(!item||t.closest('input'))return null;const b=t.closest('button');
 if(b&&!b.matches('.grip,.open'))return null;
 if(item.matches('.ex')&&!t.closest('.ex>div:first-child'))return null;return item};
function pickUp(){const p=press;press=null;clearTimeout(p.t);if(!p.item.isConnected)return;commit();if(!p.item.isConnected)return;
 const host=p.item.parentNode,scroll=host.closest('.inner,.sheet'),was=p.item.getBoundingClientRect().top;
 host.classList.add('sorting');p.item.classList.add('held');
 const all=[...host.children],flat=p.item.getBoundingClientRect();
 p.item.style.transform='translateY(100px)';const k=(p.item.getBoundingClientRect().top-flat.top)/100||1;p.item.style.transform='';
 const at=all.map(e=>{const b=e.getBoundingClientRect();return {t:(b.top-flat.top)/k,h:b.height/k}}),from=all.indexOf(p.item);
 carry={id:p.id,list:p.list,host,scroll,all,at,from,to:from,k,y0:p.y,y:p.y,off:(was-flat.top)/k,s0:scroll.scrollTop,item:p.item};
 try{p.item.setPointerCapture(p.id)}catch{}
 buzz(12);carryTo();if(!still.matches)requestAnimationFrame(edge)}
// Put the held one under the finger and slide the others out of its way.
function carryTo(){const c=carry,{at,from}=c,y=c.off+(c.y-c.y0)/c.k+c.scroll.scrollTop-c.s0,mid=at[from].t+at[from].h/2+y;
 c.item.style.transform=`translateY(${y}px)`;
 let to=from;at.forEach((b,j)=>{const m=b.t+b.h/2;if(j<from&&mid<m)to=Math.min(to,j);if(j>from&&mid>m)to=Math.max(to,j)});
 if(to==c.to)return;c.to=to;buzz(5);
 const room=at.length>1?(from+1<at.length?at[from+1].t-at[from].t:at[from].t-at[from-1].t-at[from-1].h+at[from].h):0;
 c.all.forEach((e,j)=>{if(j!=from)e.style.transform=j>from&&j<=to?`translateY(${-room}px)`:j<from&&j>=to?`translateY(${room}px)`:''})}
function edge(){const c=carry;if(!c||c.over)return;const b=c.scroll.getBoundingClientRect(),d=c.y<b.top+50?-7:c.y>b.bottom-50?7:0;if(d){const s=c.scroll.scrollTop;c.scroll.scrollTop=s+d;if(c.scroll.scrollTop!=s)carryTo()}requestAnimationFrame(edge)}
function putDown(keep){const c=carry;c.over=true;if(!keep)c.to=c.from;
 const {at,from,to}=c,y=to>from?at[to].t+at[to].h-at[from].h-at[from].t:at[to].t-at[from].t;
 dragged=true;setTimeout(()=>dragged=false,80);
 c.item.classList.add('home');c.item.style.transform=`translateY(${y}px)`;buzz(12);
 const land=()=>{const top=c.item.getBoundingClientRect().top;carry=null;c.host.classList.remove('sorting');c.item.classList.remove('held','home');c.all.forEach(e=>e.style.transform='');
  reorder(c.list,from,to);draw();
  const now=c.host.isConnected?c.host:box(c.list),e=now&&now.children[to],s=now&&now.closest('.inner,.sheet');if(e)s.scrollTop+=(e.getBoundingClientRect().top-top)/c.k};
 if(still.matches)land();else setTimeout(land,170)}
document.addEventListener('pointerdown',e=>{
 if(carry||press||e.button)return;const item=liftable(e.target);if(!item)return;
 press={id:e.pointerId,item,list:item.closest('.build')?'draft':'work',x:e.clientX,y:e.clientY,now:!!e.target.closest('.grip')||e.pointerType=='mouse'};
 if(!press.now)press.t=setTimeout(pickUp,300)});
document.addEventListener('pointermove',e=>{
 if(press&&e.pointerId==press.id){const far=Math.hypot(e.clientX-press.x,e.clientY-press.y);if(press.now?far>4:far>9){if(press.now)pickUp();else{clearTimeout(press.t);press=null}}}
 if(carry&&!carry.over&&e.pointerId==carry.id){carry.y=e.clientY;carryTo()}});
const lets=e=>{if(press&&e.pointerId==press.id){clearTimeout(press.t);press=null}if(carry&&!carry.over&&e.pointerId==carry.id)putDown(e.type=='pointerup')};
document.addEventListener('pointerup',lets);document.addEventListener('pointercancel',lets);
document.addEventListener('touchmove',e=>{if(carry)e.preventDefault()},{passive:false}); // keeps the list from scrolling under a held exercise
document.addEventListener('contextmenu',e=>{if(carry||press)e.preventDefault()});
document.addEventListener('keydown',e=>{const g=e.target.closest?.('.grip'),by={ArrowUp:-1,ArrowDown:1}[e.key];if(!g||!by||carry)return;e.preventDefault();const to=nudgeBy(g.dataset.a,+g.dataset.b,by);$(`.grip[data-b="${to}"]`,box(g.dataset.a)).focus()});
const infoFor=o=>$(`.info[data-a="${o.kind}"][data-b="${o.k}"]`);
const doing={
peek(kind,k){over={kind,k};draw()},
unpeek(){const o=over;if(!o)return;over=null;draw();infoFor(o)?.focus({preventScroll:true})},
peekuse(){const o=over;over=null;doing[o.kind=='lift'?'putlift':'putrun'](o.k);infoFor(o)?.focus({preventScroll:true})},
feel(a){turn=null;state.feel=a=='skip'?a:+a;buzz(14);draw();$('[data-ring]').focus({preventScroll:true})},
kit(){state.kit=!state.kit;buzz(8);draw()},
askagain(){shut();state.feel=null;draw();$('.ask button').focus({preventScroll:true})},
grip(list,i){const id=list=='work'?state.work.ex[i].id:draft.ex[i][0];moving=moving==list+id?'':list+id;draw();$(`.grip[data-b="${i}"]`,box(list)).focus({preventScroll:true})},
up(list,i){const to=nudgeBy(list,+i,-1),h=box(list).children[to];($('[data-do=up]:not(:disabled)',h)||$('[data-do=down]',h)).focus()},
down(list,i){const to=nudgeBy(list,+i,1),h=box(list).children[to];($('[data-do=down]:not(:disabled)',h)||$('[data-do=up]',h)).focus()},
shut,backup(){const f=panel.from;if(!f)return shut();if(panel.v=='build')draft=null;slide(f.on,f.v,f,f.from)},
day:(a,b)=>slide('workout','day',{w:+a,d:+b},panel),
plan:a=>slide('workout','plan',{w:+a}),
week:a=>{panel.w=+a;draw()},
setday:(a,b)=>slide('workout','setday',{w:+a,d:+b},panel),
copyweek(){state.weeks[1]=state.weeks[0].map(d=>d?{...d}:{lift:null,run:null});tell('Copied. Change any day you like.');draw()},
putlift(a){const {w,d}=panel;state.weeks[w][d]={run:null,...state.weeks[w][d],lift:a||null};if(!w&&d==TODAY)follow();buzz(6);draw()},
putrun(a){const {w,d}=panel;state.weeks[w][d]={lift:null,...state.weeks[w][d],run:a||null};buzz(6);draw()},
routine:a=>slide('workout','routine',{k:a}),
new(){draft={k:null,name:'',ex:[]};slide('workout','build',{},panel)},
edit(a){draft={k:a,name:routine(a).name,ex:routine(a).ex.map(e=>[...e])};slide('workout','build',{},panel)},
fewer:a=>{draft.ex[a][1]--;draw()},extra:a=>{draft.ex[a][1]++;draw()},cut:a=>{draft.ex.splice(a,1);draw()},
add:a=>slide(a=='work'?'lift':'workout','add',{to:a},a=='work'?null:panel),
addone(id){if(panel.to=='draft'){draft.ex.push([id,LIB[id][4]]);const f=panel.from;return slide(f.on,f.v,f,f.from)}
 state.work.ex.push(newEx(id));if(state.work.ex.length==1||!left(ex()))show(state.work.ex.length-1);shut();tell(`${LIB[id][0]} added`)},
save(){const name=draft.name.trim();if(!name)return tell('Give the routine a name');if(!draft.ex.length)return tell('Add at least one exercise');
 const k=draft.k||'own'+ ++state.made;state.routines[k]={name,ex:draft.ex};if(!state.going&&state.work.k==k)loadWork(k);shut();tell(`${name} saved`)},
lift:useLift,run:useRun,
startnow(k){if(state.going)return useLift(k);loadWork(k);state.going=true;shut();draw();open('load')},
empty(){if(state.going)return useLift(null);state.work={k:null,at:0,ex:[]};pick(0);state.going=true;draw();open('lift');slide('lift','add',{to:'work'})},
ex(a){show(+a);draw()},
drop(a){const i=+a,was={...state.work,ex:[...state.work.ex]},[gone]=state.work.ex.splice(i,1);state.work.at=Math.max(0,Math.min(i,state.work.ex.length-1));pick(active());draw();
 toast(phoneOn(),`${LIB[gone.id][0]} removed`,()=>{const at=Math.min(i,state.work.ex.length);state.work.ex.splice(at,0,gone);show(at);draw()})},
undo(){const f=undo;undo=null;$$('.toast').forEach(t=>t.remove());f?.()},
finish(){draft=null;slide('lift','finish')},
leave(){state.going=false;state.until=0;state.undoSet=null;follow();shut();open('workout');draw()},
end(how){const {k,ex:x}=state.work;let own=k,name=workName(),line='Workout saved';
 if(how=='new'){name=(draft?.name||'').trim();if(!name)return tell('Give the routine a name');own='own'+ ++state.made}
 if(how)state.routines[own]={name,ex:x.map(e=>[e.id,e.log.length])};
 if(how=='new')line=`Workout saved, and ${name} is a routine now`;if(how=='update')line=`Workout saved, and ${name} is updated`;
 const list=x.map(e=>[e.id,e.log.filter(l=>l[2]).map(l=>[l[0],l[1]])]).filter(e=>e[1].length),all=list.flatMap(e=>e[1].map(s=>s[0]*s[1]*(LIB[e[0]][1]=='dumbbells'?2:1)));
 state.until=0;state.undoSet=null;state.finished.push({k:own,name,sets:all.length,lb:all.reduce((a,b)=>a+b,0),ex:list});
 state.going=false;follow();shut();open('workout');draw();buzz(20);toast($('#s-workout .phone'),line)}};
document.addEventListener('keydown',e=>{if(!panel)return;if(e.key=='Escape')over?doing.unpeek():shut();
 else if(e.key=='Tab'){const f=$$('button:not(:disabled),input',$(over?'.platter.two':'.platter')),a=document.activeElement,i=f.indexOf(a);if(e.shiftKey?i<=0:i==f.length-1){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}}});
document.addEventListener('input',e=>{if('name' in e.target.dataset)(draft||(draft={name:''})).name=e.target.value});
// Pull the platter down to close it.
let pull=null;
document.addEventListener('pointerdown',e=>{const t=e.target.closest('[data-pull]');if(!t||e.button||e.target.closest('button'))return;pull={id:e.pointerId,y:e.clientY,box:t.parentNode,d:0};pull.box.classList.remove('in');pull.box.classList.add('pulled');try{t.setPointerCapture(e.pointerId)}catch{}});
document.addEventListener('pointermove',e=>{if(pull&&e.pointerId==pull.id){pull.d=Math.max(0,e.clientY-pull.y);pull.box.style.transform=`translateY(${pull.d}px)`}});
const letGo=e=>{if(!pull||e.pointerId!=pull.id)return;const p=pull;pull=null;p.box.classList.remove('pulled');if(e.type=='pointerup'&&p.d>90)p.box.matches('.two')?doing.unpeek():shut();else p.box.style.transform=''};
document.addEventListener('pointerup',letGo);document.addEventListener('pointercancel',letGo);

// A short buzz. Android phones use vibrate. On iPhone a hidden switch gives a tick, on versions that still allow it.
const nudge=document.createElement('label');nudge.className='buzz';nudge.setAttribute('aria-hidden','true');nudge.innerHTML='<input type="checkbox" switch tabindex="-1">';document.body.append(nudge);
function buzz(ms){try{if(navigator.vibrate)navigator.vibrate(ms);else nudge.click()}catch{}}
const heft=d=>6+Math.round(d/3); // heavier plates buzz longer
function addPair(d){buzz(heft(d));const had=eachSide(state.weight);setWeight(state.weight+2*d);swapped=[...had,d].sort((a,b)=>b-a).join()!=eachSide(state.weight).join();draw()}
function takeOff(){const had=eachSide(state.weight);if(!had.length)return 0;const d=had[had.length-1];buzz(heft(d));setWeight(state.weight-2*d);return d}
function setWeight(v,by=-1){warning='';swapped=false;const rk=bells();
 if(rk)state.weight=rk.reduce((a,b)=>Math.abs(v-a)<=Math.abs(v-b)?a:b);
 else{let w=Math.min(MAX,Math.max(least(),Math.round(v/5)*5));if(onABar()){while(w>MIN&&w<=MAX&&!canMake(w))w+=5*by;if(w>MAX)w=state.weight}state.weight=w}
 const l=sets()[state.cur];if(l)l[4]=true;draw()}
function typed(e){
 if(e.dataset.k&&+e.dataset.k!=state.cur)pick(+e.dataset.k);
 const raw=e.value.trim(),v=Number(raw),k=e.dataset.field;
 if(k=='reps'){if(raw&&Number.isInteger(v)&&v>=1&&v<=50){state.reps=v;warning=''}else warning='Reps go from 1 to 50.'}
 else if(!raw||!isFinite(v))warning='Type a number, like 225.';
 else if(v<least())warning=onABar()?'The empty bar is 45 lb.':`The lowest here is ${least()} lb.`;
 else if(!bells()&&v>MAX)warning='This demo stops at 315 lb.';
 else{setWeight(v);if(state.weight!==v)warning=bells()?`The closest one is ${state.weight} lb.`:`${v} won’t load. Using ${state.weight}.`}
 e.value=state[k];draw();
 if(warning&&(e.dataset.k||!onABar()||!BARS.length)){toast(e.closest('.phone'),warning);warning='';draw()}
}
let dirty=null;
function commit(){const t=dirty,a=document.activeElement;dirty=null;if(t&&t.isConnected)typed(t);if(a&&a.dataset&&a.dataset.field)a.blur()}
let playing=0,timer=0,toastTimer;
const BARS=[];let lastPhone=null; // the live 3D bars on screen
const still=matchMedia('(prefers-reduced-motion:reduce)');
function stop(){cancelAnimationFrame(playing);playing=0}
function play(){
 if(playing){stop();return draw()}
 if(still.matches){state.frame=state.frame>=28?0:Math.min(28,state.frame+7);return draw()}
 const from=state.frame>=28?0:state.frame,t0=performance.now();
 const tick=t=>{state.frame=Math.min(28,from+Math.floor((t-t0)/62));if(state.frame>=28)playing=0;else playing=requestAnimationFrame(tick);draw()};
 playing=requestAnimationFrame(tick);draw();
}
function run(){
 clearInterval(timer);
 if(state.run=='idle'){state.run='on';state.mile=0;timer=setInterval(()=>{state.mile++;if(state.mile>=240){state.run='done';clearInterval(timer)}draw()},90)}
 else if(state.run=='on')state.run='done';else{state.run='idle';state.mile=0}
 draw();
}
function toast(phone,text,back){clearTimeout(toastTimer);undo=back||null;$$('.toast').forEach(t=>t.remove());const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=text;if(back)t.insertAdjacentHTML('beforeend','<button data-do="undo">Undo</button>');phone.append(t);toastTimer=setTimeout(()=>t.remove(),back?5000:2200)}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||dragged||carry||b.closest('form'))return;const d=b.dataset;commit();
 if(d.do)doing[d.do](d.a,d.b);
 else if(d.add){const live=barIn(b);if(live)live.tap(+d.add);else{fly(b);addPair(+d.add)}}
 else if(d.tick){const i=+d.tick;if(sets()[i][2]){sets()[i][2]=false;pick(i)}else logSet(i);draw()}
 else if(d.last){pick(+d.last);[state.weight,state.reps]=last(ex().id,+d.last);buzz(6);draw()}
 else if('addset' in d){const l=sets()[sets().length-1];sets().push([l[0],l[1],false,l[3]]);if(state.going)pick(active());draw()}
 else if('dropset' in d){sets().pop();pick(active());draw()}
 else if('off' in d)takeOff();
 else if(d.metric){state.metric=d.metric;draw()}
 else if(d.open)open(d.open);
 else if(d.set){pick(+d.set);draw();open('load')}
 else if('begin' in d){const s=homeStep(),t=sameDay();if(s=='lift'){if(state.going)useLift(t.lift);else doing.startnow(t.lift)}else if(s=='run')useRun(t.run);else doing[s=='see'?'day':'plan'](0,TODAY)}
 else if('main' in d){if(!ex())doing.add('work');else if(!state.going){state.going=true;pick(active());draw();return open('load')}else if(now()>=0)logSet(now());else if(nextEx()>=0)show(nextEx());else return doing.finish();draw()}
 else if('play' in d)play();
 else if('go' in d){if(!ex())return doing.add('work');if(allDone()&&!state.fixing)return doing.finish();if(!state.going){state.going=true;pick(active())}else if(state.cur==now())logSet(state.cur);else{state.fixing=false;pick(active())}draw()}
 else if('run' in d)run();
 else if(d.soon)toast(b.closest('.phone'),d.soon+' isn’t built yet');
 else if(d.tab)open({Home:'today',Workout:'workout',Feed:'feed',Coach:'coach',You:'you'}[d.tab])
 else if(d.t){state.theme=d.t;try{localStorage.setItem('ironmile-theme',d.t)}catch{}theme();draw()}
 else if(d.s)go2(d.s);
 else if(d.half){const s=$('.wideview');s.scrollTo({left:+d.half*s.scrollWidth/2,behavior:still.matches?'auto':'smooth'})}
});
document.addEventListener('input',e=>{const d=e.target.dataset;
 if(d.field){dirty=e.target;const v=+e.target.value;if(d.k&&d.field=='weight'&&onABar()&&v>=MIN&&v<=MAX&&v%5==0)plates(d.k,eachSide(v))}
 if('lift' in d){stop();state.frame=+e.target.value;draw()}
 if('trail' in d){if(state.run=='on'){clearInterval(timer);state.run='idle'}state.mile=+e.target.value;draw()}});
document.addEventListener('change',e=>{if(e.target.dataset.field){dirty=null;typed(e.target)}});
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.dataset.field)e.target.blur()});
document.addEventListener('focusin',e=>{const t=e.target;if(!t.dataset.field)return;if(t.dataset.k&&+t.dataset.k!=state.cur){pick(+t.dataset.k);draw()}t.select()});
// Drag a plate from the rack onto the bar, or pull the outside plate off it.
let hand=null,dragged=false;
// Turn the recovery dial: the nearest number follows your finger, and lifting it answers.
{let id=null;const at=e=>{const b=$('[data-dial]').getBoundingClientRect(),t=Math.atan2(e.clientX-b.left,b.top-e.clientY)*180/Math.PI;return Math.min(10,Math.max(0,Math.round((t+145)/29)))};
 const to=e=>{const n=at(e);if(n!==turn){turn=n;buzz(5);draw()}};
 document.addEventListener('pointerdown',e=>{if(id!==null||e.button||!asking()||!e.target.closest('[data-dial]')||e.target.closest('.skip'))return;id=e.pointerId;to(e);try{$('[data-dial]').setPointerCapture(id)}catch{}});
 document.addEventListener('pointermove',e=>{if(e.pointerId===id)to(e)});
 const up=e=>{if(e.pointerId!==id)return;id=null;dragged=true;setTimeout(()=>dragged=false,80);if(e.type=='pointerup')doing.feel(turn);else{turn=null;draw()}};
 document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)}
const onBar=(phone,x,y)=>document.elementsFromPoint(x,y).some(e=>e.matches('[data-grab]')&&phone.contains(e));
function lift(d,x,y){const g=document.createElement('div');g.className='ghost'+(d<10?' small':'');g.innerHTML=art('t'+d);document.body.append(g);paintAll(g);move(g,x,y);return g}
function move(g,x,y){g.style.transform=`translate(${x}px,${y}px)`}
function gone(g,x,y){ // glide to a point, then vanish
 if(still.matches||!g.animate)return g.remove();
 const a=g.animate([{transform:g.style.transform,opacity:1},{transform:`translate(${x}px,${y}px)`,opacity:.2}],{duration:220,easing:'cubic-bezier(.4,0,.2,1)'});a.onfinish=a.oncancel=()=>g.remove()}
const middle=e=>{const b=e.getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2]};
function fly(b){const z=$('[data-grab]',b.closest('.phone'));if(still.matches||!z)return;const g=lift(+b.dataset.add,...middle(b));gone(g,...middle(z))}
document.addEventListener('pointerdown',e=>{
 if(hand||e.button)return;
 const from=e.target.closest('[data-add]:not(:disabled),[data-grab]:not(.bare)');if(!from||from.closest('.live'))return;
 commit();
 hand={id:e.pointerId,from,phone:from.closest('.phone'),d:+from.dataset.add||0,x:e.clientX,y:e.clientY,g:null,over:false};
 try{from.setPointerCapture(e.pointerId)}catch{}
});
document.addEventListener('pointermove',e=>{
 const h=hand;if(!h||e.pointerId!=h.id)return;
 if(!h.g){
  if(Math.hypot(e.clientX-h.x,e.clientY-h.y)<7)return;
  h.off=!h.d;if(h.off)h.d=takeOff();else buzz(5);
  h.over=h.off;h.g=lift(h.d,e.clientX,e.clientY);h.phone.classList.add('aim');
 }
 move(h.g,e.clientX,e.clientY);
 const over=onBar(h.phone,e.clientX,e.clientY);
 if(over!=h.over){h.over=over;buzz(5)}
 h.g.classList.toggle('over',over);$('[data-grab]',h.phone).classList.toggle('over',over);
});
function release(e){
 const h=hand;if(!h||e.pointerId!=h.id)return;hand=null;
 if(!h.g){if(!h.d&&e.type=='pointerup')takeOff();return} // a tap on the bar; taps on the rack arrive as clicks
 dragged=true;setTimeout(()=>dragged=false,80);
 h.phone.classList.remove('aim');$('[data-grab]',h.phone).classList.remove('over');
 const back=e.type=='pointercancel'?h.off:h.over;
 if(back){addPair(h.d);h.g.remove()}else gone(h.g,...middle($(`[data-add="${h.d}"]`,h.phone)));
}
document.addEventListener('pointerup',release);document.addEventListener('pointercancel',release);
const root=document.documentElement,dark=matchMedia('(prefers-color-scheme:dark)');
// The live 3D bar on the Weight and Duo screens. Where 3D can't run, the pictures above stay and still work.
function barIn(e){return BARS.find(b=>b.phone.contains(e))}
function loaded(list){warning='';swapped=false;state.weight=45+2*list.reduce((t,d)=>t+d,0);sets()[state.cur]=[state.weight,state.reps,sets()[state.cur][2],list,true];draw()}
for(const t of ['pointerdown','focusin'])document.addEventListener(t,e=>lastPhone=e.target.closest?.('.phone')||lastPhone,true);
if(window.makeBar&&window.THREE&&window.IntersectionObserver)$$('[data-bar3]').forEach(c=>{
 const phone=c.closest('.phone'),words=$('[data-onend]',phone),off=()=>{phone.classList.remove('live');const i=BARS.findIndex(b=>b.phone===phone);if(i>=0)BARS.splice(i,1);draw()};
 phone.classList.add('live');
 const see=new IntersectionObserver(async es=>{if(!es.some(e=>e.isIntersecting))return;see.disconnect();
  try{await document.fonts?.load('900 60px Archivo','0123456789')}catch{}
  let bar=null;try{bar=makeBar(phone,{max:MAX,buzz,commit,changed:loaded,lost:off,calm:()=>still.matches,dark:()=>root.dataset.mode=='dark',mine:()=>lastPhone===phone,loud:()=>state.sound&&lastPhone===phone,quiet:()=>!onABar(),plate:plateColor,
   words(list,note){if(!onABar())return;const t=warning||note||(list.length?inWords(list)+' on each end':'Just the bar');if(words.textContent!==t)words.textContent=t}})}catch(e){console.warn(e)}
  if(!bar)return off();BARS.push(bar);draw()});
 see.observe(c)});
function theme(){look.dark=(state.theme=='system'?(root.dataset.theme||(dark.matches?'dark':'light')):state.theme)=='dark';look.theme=state.look;look.alt=state.alt;look.vars=applyLook(root);
 $$('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t==state.theme));BARS.forEach(b=>{b.recolor();b.wake()});paintAll();tellLab();
 const t=THEMES[state.look];set('[data-lookname]',state.look=='ember'?'Titanium × Ember':t.name);const r=$('.redp');r.hidden=!t.plates[1];r.setAttribute('aria-checked',state.alt);set('.redp b',`${t.plates[1]} plates`)}
dark.onchange=()=>{theme();draw()};new MutationObserver(()=>{const m=root.dataset.theme;if(m!==root.seen){root.seen=m;theme()}}).observe(root,{attributes:true,attributeFilter:['data-theme']});
const SCREENS={all:['All screens','',''],
today:['Home','How are you, and what’s on?','Tap a number or drag around the ring to say how recovered you feel. The dial closes into your readiness score and says why. Tap the ring, Sleep or Weight for more.'],
workout:['Workout','What’s on this week, and today?','Tap a day to see its full workout. The calendar plans the week. The plus makes a routine or starts an empty lift.'],
load:['Log a set','What am I lifting right now?','Use the buttons or type. Tap the plate or the cube to load the bar by hand: drag a plate to the end and push it on, or pull one off. Tap a finished set to fix it. The exercise decides whether you see a bar, dumbbells, kettlebells or a machine.'],
lift:['Whole workout','What’s left?','Every exercise in the workout. Type right on a set and tick it off. Hold an exercise and drag to move it, or tap its two lines.'],
form:['Form','How should it move?','Drag the slider to take the lifter through one rep.'],
trail:['Run','What does it feel like?','Drag along the hills to follow the route.'],
library:['Exercises','How do I do this one?','24 exercises are shown by the same 3D person. The rest are searchable by name.'],
review:['Form review','What should I fix?','Your set played back beside the 3D model, with the bar path measured from the video. The video is a stand-in, so we can check the answers. Reading it takes a few seconds.'],
feed:['Feed','What are my friends doing?','A like adds a 10 lb plate to their bar.'],
coach:['Coach','What should change?','Coach asks before it changes your plan. Your answer moves the real days on the Workout tab.'],
you:['You','How is it going?','Streak first, then weight, photos, bests and history. The order isn’t decided yet.'],
streak:['Streak','What has it added up to?','The filter icon switches between Bar, Map, Climb and Balance.'],
prefs:['Settings','Make it yours','Pick a color theme and light or dark. Volt, Spruce and Titanium are locked in the app, but you can preview them here.'],
duo:['iPhone Duo','Weight and form, side by side','The open foldable. Tabs sit on the side, and nothing you tap crosses the fold.']};
const screenName=()=>state.wall?'all':state.study=='lab'?(state.lab.page=='rev'?'review':'library'):state.study;
$$('.study').forEach(e=>{const s=e.id.slice(2);if(s!='lab')e.insertAdjacentHTML('beforeend',`<button class="cap" data-s="${s}"><span>${SCREENS[s][0]}</span></button>`)});
let entered=0;
function choose(s){state.wall=s=='all';$('.page').classList.toggle('wall',state.wall);$$('.scroller').forEach(e=>e.inert=state.wall);if(state.wall){fit();return note()}
 clearTimeout(entered);$$('.enter').forEach(e=>e.classList.remove('enter'));const f=$(`#s-${s} .phone`);if(f){void f.offsetWidth;f.classList.add('enter');entered=setTimeout(()=>f.classList.remove('enter'),1100)}
if(s=='library'||s=='review'){state.lab={page:s=='review'?'rev':'lib',k:'deadlift'};s='lab'}state.study=s;$$('.study').forEach(e=>e.classList.toggle('on',e.id=='s-'+s));fit();note();
 if(s=='lab')openLab();if(s!='streak')You.stop()}
function note(){const n=screenName(),[t,h,p]=SCREENS[n];$$('#pick [data-s]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s==n));put($('[data-about]'),`<h1>${h}</h1><p>${p}</p>`);$('.page').classList.toggle('wide',n=='duo');$(`#pick [data-s=${n}]`)?.scrollIntoView({block:'nearest',inline:'center'})}
function open(s){if(panel&&panel.on!=s)shut();const y=scrollY;choose(s);try{history.replaceState(null,'','#'+screenName())}catch{}draw();if(state.wall)return;const p=phoneOn();p.tabIndex=-1;p.focus({preventScroll:true});scrollTo(scrollX,y)}
const go2=s=>{if(s=='duo'&&!onABar()){const i=state.work.ex.findIndex(e=>LIB[e.id][1]=='bar');if(i>=0)show(i)}open(s)};
function fit(){const W=root.clientWidth;$$('.phone').forEach(p=>{const duo=p.dataset.kind=='duo';p.style.zoom=duo?(W<=1130?Math.min(1,W/445):1):Math.min(1,W/390)})
 $$('.study:not(.wide) .scroller').forEach(s=>s.style.width=Math.min(390,W)+'px');$('.wideview').style.width=W>1130?'890px':Math.min(W,$('.stage').clientWidth||W)+'px'}
addEventListener('resize',fit);
const hash=()=>{const h=location.hash.slice(1);if(SCREENS[h]&&h!=screenName()){if(panel)shut();choose(h);draw()}};addEventListener('hashchange',hash);
function start(saved){if(saved&&typeof saved=='object'){const {you,...rest}=saved;for(const k in rest)if(k in state)state[k]=rest[k];state.run='idle';You.restore(you);if(!$('#s-'+state.study))state.study='today';state.cur=Math.min(state.cur,sets().length-1);pick(state.cur)}
 theme();You.draw();choose(!saved&&!location.hash&&root.clientWidth>1180?'all':state.study=='lab'?screenName():state.study);hash();draw()}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({...state,you:You.state}));
const boot=()=>hot?.ready?hot.ready(start):start(hot?.data); // called at the end of index.html, once every file is loaded

/* ---------- more actions ---------- */
Object.assign(doing,{
toset(i){pick(+i);state.fixing=!!sets()[+i][2];draw()},
bump(field,by){by=+by;const l=sets()[state.cur];buzz(4);
 if(field=='reps'){warning='';state.reps=Math.min(50,Math.max(1,state.reps+by));if(l)l[4]=true;return draw()}
 const rk=bells();if(rk)return setWeight(rk[Math.min(rk.length-1,Math.max(0,rk.indexOf(state.weight)+by))]);
 setWeight(state.weight+5*by,by)},
bell(v){setWeight(+v)},
skiprest(){state.until=0;draw()},
undoset(){const u=state.undoSet,i=state.work.ex.findIndex(e=>e.id==u?.id);state.undoSet=null;state.until=0;if(i<0)return draw();state.work.ex[i].log[u.i][2]=false;show(i);pick(u.i);buzz(8);draw()},
form(){const k=ex()&&LIB[ex().id][5];if(k=='deadlift')open('form');else if(k)doing.lab('det',k)},
backtoset(){open(state.going?'load':'lift')},
lab(page,k){if(state.study!='lab')state.labFrom=state.study;open(page=='rev'?'review':'library');state.lab={page,k:k||'deadlift'};tellLab()},
setmenu(){slide('load','setmenu')},
strip(){shut();loaded([]);buzz(8)},
plates(){slide(state.study=='prefs'?'prefs':'load','plates',{},panel)},
scan(){slide('load','scan',{},panel)},
scanned(a){shut();loaded(a.split(',').map(Number));buzz(14);tell('Loaded what the camera saw. Pull a plate off if it’s wrong.')},
sound(){state.sound=!state.sound;draw();if(state.sound)BARS[0]?.tick()},
toend(){shut();doing.finish()},
own(d){d=+d;state.own=state.own.includes(d)?state.own.filter(x=>x!=d):SIZES.filter(x=>x==d||state.own.includes(x));buzz(6);draw()},
color45(v){state.alt=v=='1';theme();draw()},
look(k){state.look=k;try{localStorage.setItem('ironmile-look',k)}catch{}if(!THEMES[k].plates[1])state.alt=false;theme();You.draw();draw();if(!THEMES[k].free)tell(`Just a preview. ${THEMES[k].name} is locked in the app.`)},
like(i){state.likes[i]=!state.likes[i];buzz(state.likes[i]?14:6);draw()},
yes(){const p=state.plan;swapDays(p);p.said='yes';buzz(10);draw()},
no(){state.plan.said='no';draw()},
again(){const p=state.plan;if(p.said=='yes')swapDays(p,true);p.said='';draw()},
ready(){slide('today','ready')},sleep(){slide('today','sleep')},more(){slide('workout','more')},altplates(){doing.color45(state.alt?'0':'1')},
weight(){slide(state.study=='today'?'today':'you','weight')},photos(){slide('you','photos')},bests(){slide('you','bests')},history(){slide('you','history')}});

/* ---------- more platters ---------- */
const menuRow=(act,name,sub='',a='')=>`<button data-do="${act}" data-a="${a}"><span class="what"><b>${name}</b>${sub?`<small>${sub}</small>`:''}</span>${icon('next',16)}</button>`;
const plateName=()=>THEMES[state.look].plates[+state.alt]||'Graphite';
Object.assign(panels,{
setmenu(){const bar=onABar();return [`Set ${state.cur+1} of ${sets().length}`,ex()?LIB[ex().id][0]:'New workout',`<div class="list">${bar?menuRow('strip','Take every plate off','Back to the empty bar')+menuRow('scan','Scan a loaded bar','Point the camera at the plates')+menuRow('plates','My plates',`${plateName()} 45s, ${plural(state.own.length,'size')}`):''}<button data-do="sound" role="switch" aria-checked="${state.sound}"><span class="what"><b>Plate sounds</b></span><span class="flip"></span></button>${state.going?menuRow('toend','Finish workout'):''}</div>`,'']},
plates(){const t=THEMES[state.look];return ['Your gym','My plates',(t.plates[1]?`<h4>45 lb plates</h4><div class="seg weeks" role="group" aria-label="45 lb plate color">${t.plates.map((n,i)=>`<button data-do="color45" data-a="${i}" aria-pressed="${i==+state.alt}">${n}</button>`).join('')}</div>`:'')+`<h4>Sizes you have</h4><div class="sizes">${SIZES.map(d=>`<button data-do="own" data-a="${d}" aria-pressed="${state.own.includes(d)}"${state.own.length==1&&state.own.includes(d)?' disabled':''}>${state.own.includes(d)?icon('check',17):''}${d} lb</button>`).join('')}</div><p class="say">The weight buttons only stop at weights these plates can make.</p>`,acts(['Done',panel.from?'backup':'shut'])]},
scan(){return ['Camera','Scan a loaded bar',`<p class="say">The camera is pretend here. Pick what it saw. The second one is a mistake, so you can try fixing it on the bar.</p><div class="list">${menuRow('scanned','Two 45s on each end','225 lb','45,45')+menuRow('scanned','A 45 and a 35 on each end','205 lb','45,35')}</div>`,'']},
more(){return ['Workout','Add',`<div class="list">${menuRow('new','New routine','Save the exercises you do together')+menuRow('empty','Empty lift','Start now and add exercises as you go')+menuRow('lab','Exercises','See how each one should move','lib')}</div>`,'']},
ready(){const m=metrics.ready;return ['Last 14 days',`Readiness ${m.value}`,`<svg class="panelchart" viewBox="0 0 342 128" role="img" aria-label="${m.alt}">${m.chart()}</svg><p class="say" style="padding-top:12px"><b>${m.title}.</b> ${m.note}</p>`,acts(['Done','shut'],['Change my answer','askagain'])]},
sleep(){const m=metrics.sleep;return ['Last night','Sleep',`<svg class="panelchart" viewBox="0 0 342 128" role="img" aria-label="${m.alt}">${m.chart()}</svg><p class="say" style="padding-top:12px"><b>${m.title}.</b> ${m.note}</p>`,acts(['Done','shut'])]},
weight(){const m=metrics.weight;return ['Last 14 days',`${m.value} lb`,`<svg class="panelchart" viewBox="0 0 342 128" role="img" aria-label="${m.alt}">${m.chart()}</svg><p class="say" style="padding-top:12px">${m.note}</p>`,acts(['Done','shut'])]},
photos(){return ['Only on this phone','Progress photos',`<p class="say">Nobody else sees these, and they never leave your phone unless you send them.</p><div class="album">${['May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map(()=>`<i>${icon('You',44)}</i>`).join('')}</div>`,acts(['Done','shut'])]},
bests(){return ['Heaviest and fastest','Personal bests',`<div class="list">${[['Deadlift','November 18','315 lb'],['Back squat','December 5','255 lb'],['Bench press','October 22','205 lb'],['5K','September 13','24:10'],['Longest run','December 20','11 mi']].map(([n,d,v])=>`<div><span class="what"><b>${n}</b><small>${d}</small></span><em>${v}</em></div>`).join('')}</div>`,acts(['Done','shut'])]},
history(){const line=(n,s,d)=>`<div><span class="what"><b>${n}</b><small>${s}</small></span><em>${d}</em></div>`,past=state.weeks[0].slice(0,TODAY).map((d,i)=>({d,i})).filter(x=>x.d&&(x.d.lift||x.d.run)).reverse();
 return ['Every lift and run','Workout history',`<div class="list">${[...state.finished].reverse().map(f=>line(esc(f.name),`${plural(f.sets,'set')}, ${f.lb.toLocaleString('en-US')} lb in all`,'Today')).join('')+(state.run=='done'?line('Ridge loop run',(state.mile/240*MILES).toFixed(1)+' mi','Today'):'')+past.map(({d,i})=>line(esc(dayWords(d)),d.lift?`${plural(liftsIn(d.lift).length,'lift')}, about ${timeFor(d.lift)} min`:RUNS[d.run][1]+' mi',dateOf(0,i))).join('')+line('Long run','11 mi',dateOf(-1,6))+line('Upper body','5 lifts, about 55 min',dateOf(-1,4))+line('Lower body','5 lifts, about 60 min',dateOf(-1,2))}</div>`,acts(['Done','shut'])]}});

/* ---------- Feed, Coach, You and Settings ---------- */
const POSTS=[{who:'Maya Chen',at:'MC',what:'Morning run, 22 min ago',text:'Took the long way back for the view.',map:'4.2 mi, 38:12',n:6},{who:'James Kelly',at:'JK',what:'Lower body, 1 h ago',text:'Two plates for five. Finally got that last rep.',n:4}];
const hillMap=color=>`<svg viewBox="42 146 306 218" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image data-pic="hill" width="390" height="455" preserveAspectRatio="none"/><path d="${ROUTELINE}" fill="none" stroke="#151515" stroke-width="9" stroke-linejoin="round" opacity=".75"/><path d="${ROUTELINE}" fill="none" stroke="${color}" stroke-width="4.5" stroke-linejoin="round"/></svg>`;
// Coach looks for a harder day followed by an easier one and offers to swap them. Late in the week it offers to plan the next one.
const heavy=d=>(d?.lift?2:0)+(d?.run?1:0);
function newPlan(){const w=state.weeks[0];for(let d=TODAY+1;d<6;d++)if(heavy(w[d])>heavy(w[d+1])){const rest=!heavy(w[d+1]);return {d,e:d+1,said:'',ask:rest?`Move ${low(dayWords(w[d]))} to ${DAYS[d+1]}?`:`Swap ${DAYS[d]} and ${DAYS[d+1]}?`,why:`That gives you a lighter ${DAYS[d]} after today’s workout.`,yes:rest?`Moved to ${DAYS[d+1]}`:`${DAYS[d]} and ${DAYS[d+1]} are swapped`,no:`${DAYS[d]} stays as planned`,do:rest?'Move it':'Swap them'}}
 return {copy:true,said:'',ask:'Use this week again next week?',why:'Next week is empty, and this one went well.',yes:'Next week is planned',no:'Next week stays empty',do:'Plan it'}}
function swapDays(p,back){if(p.copy){state.weeks[1]=back?p.was:(p.was=state.weeks[1],state.weeks[0].map(d=>d?{...d}:{lift:null,run:null}));return}const w=state.weeks[0];[w[p.d],w[p.e]]=[w[p.e],w[p.d]]}
function drawPages(){
 put($('[data-feed]'),POSTS.map((p,i)=>{const on=state.likes[i],n=p.n+on;return `<article class="tile"><div class="author"><span class="avatar${i?' alt':''}" aria-hidden="true">${p.at}</span><span><b>${p.who}</b><small>${p.what}</small></span></div><p>${p.text}</p>${p.map?`<div class="photo">${hillMap('var(--route)')}<b>${p.map}</b></div>`:''}<button class="like" data-do="like" data-a="${i}" aria-pressed="${on}"><span class="tens" aria-hidden="true">${'<i></i>'.repeat(n)}</span>${on?'You added 10 lb':'Add 10 lb'}<small>${plural(n,'like')}</small></button></article>`}).join(''));
 const p=state.plan||(state.plan=newPlan());
 if(put($('[data-coach]'),`<article class="tile"><span class="kick2">${p.said?'Sorted':'Needs your OK'}</span><h4>${p.said?p[p.said]:p.ask}</h4><p>${p.why}</p><div class="duo2">${p.said?'<button data-do="again">Undo</button>':`<button class="main" data-do="yes">${p.do}</button><button data-do="no">Leave it</button>`}</div></article><h3 class="sec">Training notes</h3><div class="list"><button data-open="form"><span class="badge">${icon('Workout',23)}</span><span class="what"><b>Deadlift</b><small>Keep the bar close past the knee.</small></span>${icon('next',16)}</button><button data-open="trail"><span class="badge">${icon('hill',23)}</span><span class="what"><b>Ridge loop</b><small>Take the first hill easy.</small></span>${icon('next',16)}</button></div><h3 class="sec">Chat</h3><div data-chat role="log">${state.chat.map(([me,t])=>`<p class="bubble${me?' me':''}">${esc(t)}</p>`).join('')||'<p class="bubble">Ask about your plan, a lift or a sore spot.</p>'}</div>`)&&state.chat.length&&state.study=='coach'){const f=$('[data-coach]').closest('.flow');f.scrollTop=f.scrollHeight}
 const insight=(act,ico,name,small,end='')=>`<button data-do="${act}"><span class="badge">${icon(ico,23)}</span><span class="what"><b>${name}</b><small>${small}</small></span>${end}${icon('next',16)}</button>`;
 put($('[data-yougrid]'),`<div class="list">${insight('weight','scale','Weight',`183.4 lb, down ${(before-week).toFixed(1)}`,spark(POUNDS,74,30,'mini'))+insight('photos','photo','Progress photos','Only on this phone')+insight('bests','Workout','Personal bests','Deadlift, 315 lb')+insight('history','clock','Workout history',state.finished.length?`${esc(state.finished[state.finished.length-1].name)}, today`:'Every lift and run')}</div>`);
 put($('[data-prefs]'),`<div class="prefrow"><h3>Appearance</h3><div class="seg" role="group" aria-label="Appearance">${[['light','Light'],['dark','Dark'],['system','System']].map(([k,n])=>`<button data-t="${k}" aria-pressed="${state.theme==k}">${n}</button>`).join('')}</div></div><div class="prefrow"><h3>Color theme</h3><div class="swatches" role="radiogroup" aria-label="Color theme">${Object.entries(THEMES).map(([k,t])=>`<button role="radio" data-do="look" data-a="${k}" aria-checked="${state.look==k}"><i style="background:${t.swatch};color:${inkOn(t.swatch)}">${t.free?state.look==k?icon('check',22):'':icon('lock',20)}</i>${t.name}</button>`).join('')}</div><p>How you unlock Volt, Spruce and Titanium isn’t decided yet.</p></div><div class="list"><button data-do="plates"><span class="what"><b>My plates</b><small>${plateName()} 45s, ${plural(state.own.length,'size')}</small></span>${icon('next',16)}</button><button data-do="sound" role="switch" aria-checked="${state.sound}"><span class="what"><b>Plate sounds</b></span><span class="flip"></span></button></div>`)}
document.addEventListener('submit',e=>{const f=e.target.closest('[data-ask]');e.preventDefault();if(!f)return;const i=$('input',f),t=i.value.trim();if(!t)return;i.value='';state.chat.push([1,t],[0,'I can’t answer yet. This chat is only a design for now.']);draw()});

/* ---------- swipe along the dumbbells or kettlebells ---------- */
{let hold=null,idle=0;const rest=e=>{clearTimeout(idle);idle=setTimeout(()=>{if(!hold)e.mine=false},180)};
document.addEventListener('pointerdown',e=>{const b=e.target.closest?.('[data-bells]');if(!b||e.button)return;commit();b.mine=true;hold={b,id:e.pointerId,x:e.clientX,s:b.scrollLeft,mouse:e.pointerType=='mouse',moved:false}});
document.addEventListener('pointermove',e=>{if(!hold?.mouse||e.pointerId!=hold.id)return;const dx=e.clientX-hold.x;if(!hold.moved&&Math.abs(dx)<5)return;hold.moved=true;hold.b.classList.add('held');hold.b.scrollLeft=hold.s-dx/(parseFloat(phoneOn().style.zoom)||1)});
const up=e=>{if(!hold||e.pointerId!=hold.id)return;const {b,moved}=hold;hold=null;b.classList.remove('held');rest(b);if(moved){dragged=true;setTimeout(()=>dragged=false,80)}};
document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
document.addEventListener('wheel',e=>{const b=e.target.closest?.('[data-bells]');if(b&&Math.abs(e.deltaX)>Math.abs(e.deltaY)){b.mine=true;rest(b)}},{passive:true});
document.addEventListener('scroll',e=>{const b=e.target;if(!b.mine)return;rest(b);const rk=bells(),v=rk?.[Math.min(rk.length-1,Math.max(0,Math.round(b.scrollLeft/152)))];if(v&&v!==state.weight){b.at=v;buzz(4);setWeight(v)}},true)}

/* ---------- the exercise library and form review, a page of its own in form.html ---------- */
function openLab(){const f=$('[data-lab]');if(!f.src)f.src='form.html#app';else tellLab()}
function tellLab(){const f=$('[data-lab]');if(!f?.src||!look.vars)return;
 f.contentWindow?.postMessage({ironmile:'show',page:state.lab.page,k:state.lab.k,dark:look.dark,vars:look.vars,plate:plateColor(),workout:workName(),can:Object.values(LIB).map(l=>l[5]).filter(Boolean),has:state.work.ex.map(e=>LIB[e.id][5]).filter(Boolean)},'*')}
addEventListener('message',e=>{const f=$('[data-lab]'),m=e.data;if(!f||e.source!==f.contentWindow||!m)return;
 if(m.ironmile=='ready')tellLab();
 else if(m.ironmile=='page'){state.lab={page:m.page,k:m.k};note();try{history.replaceState(null,'','#'+screenName())}catch{}}
 else if(m.ironmile=='close')open(state.labFrom||'workout');
 else if(m.ironmile=='add'){const id=Object.keys(LIB).find(i=>LIB[i][5]===m.k);if(!id||state.work.ex.some(x=>x.id==id))return;state.work.ex.push(newEx(id));if(state.work.ex.length==1)show(0);draw();tellLab();tell(`Added to ${low(workName())}`)}});
