// The live 3D bar from the Ironmile 3D Kit: the same plates, camera and way to add weight.
// Drag a plate to the end of the bar and push it along the sleeve, or tap it. Grab a plate and pull it off the end; anything outside it comes too.
window.makeBar=(phone,api)=>{
const T=window.THREE,canvas=phone.querySelector('[data-bar3]'),numEl=phone.querySelector('[data-weight]');
if(!T||!canvas)return null;
let R;try{R=new T.WebGLRenderer({canvas,alpha:true,antialias:true})}catch{return null}
const duo=phone.matches('.duo'),VIEW=duo?{dist:3.5,x:37,y:-34,tray:.8}:{dist:3.3,x:0,y:-16,tray:.94}; // the bar sits a little above the middle, over the tray
const calm=()=>api.calm();
R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.setClearColor(0,0);
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t;
const damp=(a,b,r,dt)=>lerp(a,b,1-Math.exp(-r*dt)),ease=t=>t*t*(3-2*t);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(30,.46,.1,40);

/* light: a small softbox studio baked into the reflections */
{const s=new T.Scene(),box=(w,h,d,x,y,z,i)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(i,i,i)}));m.position.set(x,y,z);s.add(m)};
 s.add(new T.Mesh(new T.SphereGeometry(12,32,16),new T.MeshBasicMaterial({color:new T.Color(.5,.53,.57),side:T.BackSide})));
 box(24,.1,24,0,-5,0,.42);box(7,.2,4,0,7,1,7);box(.2,6,2.2,-8,2,3,4.5);box(.2,5,1.2,8,2,1,3.5);box(2.5,4,.2,3,2,9,2.2);box(20,.8,.2,0,.2,-9,.06);box(20,.7,.2,0,.1,10,.06);
 const g=new T.PMREMGenerator(R);scene.environment=g.fromScene(s,.03).texture}
const sun=new T.DirectionalLight(0xffffff,1.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=7;sun.shadow.bias=-.0004;sun.shadow.normalBias=.004;
Object.assign(sun.shadow.camera,{left:-1.9,right:1.9,top:1.9,bottom:-1.9,near:.5,far:9});sun.position.set(-1.5,4.4,2.3);sun.target.position.set(0,0,-.2);scene.add(sun,sun.target);
const floor=new T.Mesh(new T.PlaneGeometry(40,20),new T.ShadowMaterial({opacity:.24}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);

/* materials */
const mat=(color,roughness,metalness=0,o={})=>new T.MeshStandardMaterial({color,roughness,metalness,envMapIntensity:.95,...o});
const canvasTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=8;return t};
const knurl=canvasTex(64,64,(g,w)=>{g.fillStyle='#888';g.fillRect(0,0,w,w);g.strokeStyle='#111';g.lineWidth=7;for(let i=-64;i<128;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i+64,64);g.moveTo(i+64,0);g.lineTo(i,64);g.stroke()}});
knurl.wrapS=knurl.wrapT=T.RepeatWrapping;knurl.repeat.set(5,74);
const chrome=mat(0xd4d9de,.2,1,{envMapIntensity:1}),steel=mat(0xb4bac0,.34,1),gripM=mat(0xaab0b6,.36,1,{bumpMap:knurl,bumpScale:.6}),black=mat(0x1b1e22,.55,.2);

/* plates: radius, thickness, color, ink. Sizes in meters. */
const SPEC={45:[.225,.062,0x0b4fc0,'#fff'],35:[.225,.051,0xf7b500,'#12161B'],25:[.225,.039,0x0c7a43,'#fff'],10:[.225,.026,0xe9ecee,'#12161B'],5:[.115,.024,0xd01f2c,'#fff'],2.5:[.094,.017,0x23272c,'#fff']};
const arc=(g,text,r,mid,size,flip)=>{g.font=`900 ${size}px Archivo, "Arial Black", sans-serif`;g.textAlign='center';g.textBaseline='middle';
 const ws=[...text].map(c=>g.measureText(c).width*1.04),tot=ws.reduce((a,b)=>a+b,0)/r;let a=mid-(flip?-1:1)*tot/2;
 [...text].forEach((c,i)=>{const s=(flip?-1:1)*ws[i]/r;a+=s/2;g.save();g.translate(Math.cos(a)*r,Math.sin(a)*r);g.rotate(a+(flip?-1:1)*Math.PI/2);g.fillText(c,0,0);g.restore();a+=s/2})};
const cache={};
// The 45s follow the color theme, so they can be repainted: the plate itself, then the letters.
function recolor(){const [c,ink]=api.plate();SPEC[45][2]=c;SPEC[45][3]=ink;const p=cache[45];if(p){p.m.color.set(c);p.letters(ink)}}
recolor();
function plateParts(w){
 if(cache[w])return cache[w];
 const [rad,th,col,ink]=SPEC[w],h=th/2,big=rad>.13,hub=big?.058:.038,rec=Math.min(.007,h*.42),rim=big?.034:.010,b=Math.min(.005,h*.4);
 const half=[[.0258,h-.001],[hub-.003,h],[hub,h-.0015],[hub+.006,h-rec],[rad-rim-.007,h-rec],[rad-rim,h-.001],[rad-rim+.002,h],[rad-b,h],[rad-b*.3,h-b*.3],[rad,h-b]];
 const pts=[...half,...half.slice().reverse().map(([r,y])=>[r,-y]),half[0]].map(([r,y])=>new T.Vector2(r,y));
 const body=new T.LatheGeometry(pts.reverse(),96);body.rotateZ(-Math.PI/2);
 const inner=hub+.007,outer=rad-rim-.008,band=outer-inner,px=512/outer;
 let pen;const write=ink=>{const g=pen;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,1024,1024);g.translate(512,512);g.fillStyle=ink;const r=(inner+band/2)*px,name=String(w);
  if(big){arc(g,name+' LB',r,-Math.PI/2,band*px*.74);arc(g,'IRONMILE',r,Math.PI/2,band*px*.54,true)}
  else{arc(g,name,r,-Math.PI/2,band*px*1.05);arc(g,'LB',r,Math.PI/2,band*px*.8,true)}};
 const tex=canvasTex(1024,1024,g=>{pen=g;write(ink)});
 tex.colorSpace=T.SRGBColorSpace;
 const face=new T.RingGeometry(inner,outer,72),f1=face.clone().rotateY(Math.PI/2).translate(h-rec+.0006,0,0),f2=face.clone().rotateY(-Math.PI/2).translate(-(h-rec+.0006),0,0);
 const insert=big?new T.CylinderGeometry(.05,.05,th+.0012,48,1).rotateZ(-Math.PI/2):null;
 return cache[w]={body,m:mat(col,.5),faces:[f1,f2],fm:new T.MeshStandardMaterial({map:tex,transparent:true,roughness:.55,envMapIntensity:1.25,polygonOffset:true,polygonOffsetFactor:-2}),insert,letters:ink=>{write(ink);tex.needsUpdate=true}}}
function plateMesh(w,sh=true){const p=plateParts(w),g=new T.Group(),add=(geo,m,s)=>{const x=new T.Mesh(geo,m);x.castShadow=x.receiveShadow=s;g.add(x)};
 add(p.body,p.m,sh);p.faces.forEach(f=>add(f,p.fm,false));if(p.insert)add(p.insert,steel,false);return g}

/* the barbell and its stand */
const S0=.685,S1=1.1,REST=.262,LIM=.372;
const stage=new T.Group();scene.add(stage);const barG=new T.Group();stage.add(barG);
const mesh=(geo,m,parent)=>{const x=new T.Mesh(geo,m);x.castShadow=x.receiveShadow=true;parent.add(x);return x};
const cyl=(r,l,seg=40)=>new T.CylinderGeometry(r,r,l,seg,1).rotateZ(-Math.PI/2);
mesh(cyl(.0142,1.34,24),gripM,barG);
[1,-1].forEach(s=>{const g=new T.Group();g.position.x=s*S0;barG.add(g);const put=(geo,m,x)=>mesh(geo,m,g).position.set(s*x,0,0);
 put(cyl(.0375,.026),chrome,-.013);put(cyl(.030,.012),steel,-.032);put(cyl(.0249,.413),chrome,.2065);put(cyl(.0225,.004),black,.4148);put(cyl(.008,.005),steel,.4165)});
[1,-1].forEach(s=>{const g=new T.Group();g.position.x=s*.5;stage.add(g);mesh(new T.BoxGeometry(.05,.02,.3),black,g).position.y=.01;mesh(new T.BoxGeometry(.045,.225,.05),black,g).position.y=.125;[1,-1].forEach(k=>mesh(new T.BoxGeometry(.045,.04,.012),black,g).position.set(0,.25,k*.022))});

/* sound: rubber plates thud with a little steel ring */
let ac,noise;
const audio=()=>{if(!api.loud())return null;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();if(!noise){noise=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return ac}catch{return null}};
const tone=(f,g,d,type='sine',to)=>{const a=audio();if(!a)return;const o=a.createOscillator(),n=a.createGain(),t=a.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);n.gain.setValueAtTime(g,t);n.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(n).connect(a.destination);o.start(t);o.stop(t+d)};
const hiss=(f,g,d)=>{const a=audio();if(!a)return;const s=a.createBufferSource(),q=a.createBiquadFilter(),n=a.createGain(),t=a.currentTime;s.buffer=noise;q.type='lowpass';q.frequency.value=f;n.gain.setValueAtTime(g,t);n.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(q).connect(n).connect(a.destination);s.start(t);s.stop(t+d)};
const buzz=ms=>{if(api.mine())api.buzz(ms)};
const clank=(w,v)=>{const g=clamp(v/2.2,.25,1),p=1.5-Math.cbrt(w/45)*.6;buzz(clamp(w/3,5,16));tone(150*p,.4*g,.16,'sine',70);hiss(620,.5*g,.09);[1480,2310].forEach(f=>tone(f*p,.03*g,.3))};
const tick=()=>{tone(1900,.05,.03,'square');buzz(4)};

/* state: on = plates on the sleeve, inside first. loose = in your hand or on the way back to the tray. */
let W=0,H=0,shown=45,job=0,loading=null,goal=null,note='',noteT=0,jolt=0,joltV=0,seen=false,raf=0,last=0,awake=0,drag=null,touched=-1e4,dead=false;
const on=[],loose=[],view={yaw:.93,pitch:.16,yawT:.93,pitchT:.16};
const names=a=>a.map(p=>p.w),sum=a=>a.reduce((t,w)=>t+w,0);
const total=()=>45+2*sum(names(on.filter(p=>p.landed))),used=(n=on.length)=>on.slice(0,n).reduce((a,p)=>a+p.th,0);
const home=p=>S0+used(on.indexOf(p))+p.th/2;
const refuse=w=>used()+SPEC[w][1]>LIM?'No room left on the bar':45+2*(sum(names(on))+w)>api.max?`This demo stops at ${api.max} lb`:'';
const tray=[...phone.querySelectorAll('[data-add]')].map(b=>{const w=+b.dataset.add,g=plateMesh(w,false);scene.add(g);return {w,b,g,pop:1}});
function spawn(w){const g=plateMesh(w),m=plateMesh(w),[rad,th]=SPEC[w];scene.add(g,m);m.visible=false;return {w,rad,th,g,m,x:1.26,v:0,k:0,s:1,s0:1,st:'fly',t:0,roll:(Math.random()-.5)*.7,landed:false,pos:V(),from:V(),q:new T.Quaternion()}}
const fromTray=(p,t)=>{p.pos.copy(t.g.position);p.from.copy(p.pos);p.s=p.s0=t.g.scale.x;p.q.copy(t.g.quaternion);t.pop=0};
const say=m=>{tone(160,.2,.12,'triangle');note=m;noteT=performance.now()+1900;paint();wake()};
const paint=()=>api.words(names(on.filter(p=>p.landed)),note);
const writeNum=()=>{if(api.quiet())return;const g=total(),t=''+(shown===g?g:Math.round(shown));if(numEl.textContent!==t)numEl.textContent=t};
const changed=()=>{loading=null;job++;goal=names(on).join();api.changed(names(on))};
function put(w){const p=spawn(w);fromTray(p,tray.find(t=>t.w===w));on.push(p);wake()}
function takeFrom(i){on.splice(i).forEach((p,n)=>{p.st='pull';p.landed=false;p.wait=n*.03;loose.push(p)});paint();wake()}
const clear=a=>a.splice(0).forEach(p=>scene.remove(p.g,p.m));
// Put a set's plates on at once, for when nobody is looking or a finger is already on the next one.
function place(list){job++;loading=null;clear(on);clear(loose);list.forEach(w=>{const p=spawn(w);p.st='on';p.k=1;p.landed=true;on.push(p)});on.forEach(p=>p.x=home(p));shown=total();writeNum();paint();if(W)step(.001);wake()}
const pause=ms=>new Promise(r=>setTimeout(r,calm()?ms/3:ms));
// Take off what does not match, then add the rest one by one.
async function load(list){const id=++job;loading=list;wake();let k=0;while(k<list.length&&on[k]&&on[k].w===list[k])k++;
 while(on.length>k){takeFrom(on.length-1);await pause(130);if(id!==job)return}
 if(k<list.length)await pause(160);
 for(const w of list.slice(k)){if(id!==job)return;put(w);await pause(250)}
 if(id===job)loading=null}
const settle=()=>{if(loading)place(loading)};
function sync(list){const k=list.join();if(drag&&drag.kind==='plate')return;if(k===goal){if(!raf)writeNum();paint();return}goal=k;seen?load(list):place(list)}

/* pointer: your finger is projected onto the bar's axis */
const ray=new T.Raycaster(),ptr={x:0,y:0};
const aim=e=>{const r=canvas.getBoundingClientRect(),z=parseFloat(phone.style.zoom)||1,now=Math.abs(r.width-W*z)<1; // older Safari gives boxes without the page's zoom
 ptr.x=now?(e.clientX-r.left)/z:e.clientX/z-r.left;ptr.y=now?(e.clientY-r.top)/z:e.clientY/z-r.top;ray.setFromCamera(new T.Vector2(ptr.x/W*2-1,1-ptr.y/H*2),cam)};
const axisPoint=x=>stage.localToWorld(V(x,REST+jolt,0));
const toPx=v=>{const p=v.clone().project(cam);return {x:(p.x+1)/2*W,y:(1-p.y)/2*H}};
const axisParam=()=>{const o=axisPoint(0),d=axisPoint(1).sub(o),l=d.length();d.divideScalar(l);const w=o.clone().sub(ray.ray.origin),b=d.dot(ray.ray.direction),den=1-b*b;return den<.02?1:(b*w.dot(ray.ray.direction)-w.dot(d))/den/l};
const axisGap=()=>{const a=toPx(axisPoint(.74)),b=toPx(axisPoint(1.34)),dx=b.x-a.x,dy=b.y-a.y,t=clamp(((ptr.x-a.x)*dx+(ptr.y-a.y)*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(ptr.x-a.x-dx*t,ptr.y-a.y-dy*t)};
const capture=e=>{try{e.target.setPointerCapture(e.pointerId)}catch{}};
const inHand=(e,p,more)=>{drag={kind:'plate',p,id:e.pointerId,t0:performance.now(),x0:ptr.x,y0:ptr.y,moved:0,...more};wake()};
tray.forEach(t=>t.b.addEventListener('pointerdown',e=>{if(dead||drag||e.button||t.b.disabled)return;e.preventDefault();api.commit();settle();audio();aim(e);capture(e);
 const p=spawn(t.w);fromTray(p,t);p.st='drag';loose.push(p);inHand(e,p,{free:true,depth:0})}));
canvas.addEventListener('pointerdown',e=>{if(dead||drag||e.button)return;api.commit();settle();audio();aim(e);capture(e);
 const hit=ray.intersectObjects(on.filter(p=>p.landed).map(p=>p.g),true)[0],p=hit&&on.find(p=>p.g===hit.object.parent);
 if(p){p.st='drag';p.k=1;inHand(e,p,{free:false,off:axisParam()-p.x,lock:true,depth:1})}
 else{drag={kind:'orbit',id:e.pointerId,x:ptr.x,y:ptr.y};wake()}});
canvas.addEventListener('touchstart',e=>{if(drag&&drag.kind==='plate')e.preventDefault()},{passive:false}); // hold the page still only while a plate is in your hand
addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;aim(e);wake();
 if(drag.kind==='orbit'){view.yawT=clamp(view.yawT+(ptr.x-drag.x)*.007,.12,1.75);view.pitchT=clamp(view.pitchT+(ptr.y-drag.y)*.004,.04,.7);drag.x=ptr.x;drag.y=ptr.y}
 else drag.moved=Math.max(drag.moved,Math.hypot(ptr.x-drag.x0,ptr.y-drag.y0))});
const back=p=>{p.st='back';p.t=0;p.from.copy(p.pos);p.s0=p.s;loose.push(p)};
const drop=e=>{if(!drag||e.pointerId!==drag.id)return;touched=performance.now();const d=drag;drag=null;wake();
 if(d.kind!=='plate')return;const p=d.p;
 if(!d.free){on.slice(on.indexOf(p)).forEach(q=>{q.st='slide';q.v=Math.min(q.v,0)});return}
 loose.splice(loose.indexOf(p),1);
 const tap=d.moved<9&&performance.now()-d.t0<450&&e.type!=='pointercancel'&&d.fresh!==false,no=refuse(p.w);
 if((d.lock||tap)&&!no){on.push(p);if(d.lock){p.st='slide';p.v=-.5}else{p.st='fly';p.t=0;p.from.copy(p.pos);p.s0=p.s}changed()}
 else{if(no&&(tap||axisGap()<52))say(no);back(p)}};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
// A press that did not come from a finger or mouse, such as the keyboard or a screen reader.
const tap=w=>{if(performance.now()-touched<900)return;settle();const no=refuse(w);if(no)return say(no);put(w);changed()};

/* one step of motion */
const qa=new T.Quaternion(),qb=new T.Quaternion(),qc=new T.Quaternion(),tmp=V(),tmp2=V(),tmp3=V(),eu=new T.Euler(),X=V(1,0,0);
const axisPose=(x,roll,pos,q)=>{pos.copy(axisPoint(x));q.copy(stage.quaternion).multiply(qc.setFromAxisAngle(X,roll))};
const ppm=d=>H/(2*d*Math.tan(cam.fov*Math.PI/360));
function trayPose(t,dt,c){const r=t.b.getBoundingClientRect(),u=W/(c.width||W),px=(r.left-c.left+r.width/2)*u,py=(r.top-c.top)*u+(duo?31:37),d=1.15;
 tmp.set(px/W*2-1,1-py/H*2,.5).unproject(cam).sub(cam.position).normalize();const along=d/tmp.dot(cam.getWorldDirection(tmp3));
 t.g.position.copy(cam.position).addScaledVector(tmp,along);t.g.visible=!t.b.disabled;const rad=SPEC[t.w][0],want=(rad>.2?27:rad>.1?21:18)*VIEW.tray;t.pop=damp(t.pop,1,11,dt);
 t.g.scale.setScalar(Math.max(.001,want/(rad*ppm(d))*t.pop));t.g.quaternion.copy(cam.quaternion).multiply(qa.setFromEuler(eu.set(.14,-Math.PI/2+.5,0,'XYZ')))}
function land(p,v){if(!p.landed){p.landed=true;paint()}clank(p.w,v);joltV-=clamp(p.w*v*.0016,.01,.14)}
function step(dt){
 joltV+=(-jolt*900-joltV*16)*dt;jolt+=joltV*dt*.35;
 const r=calm()?40:7;view.yaw=damp(view.yaw,view.yawT,r+5,dt);view.pitch=damp(view.pitch,view.pitchT,r+3,dt);
 cam.position.set(0,.25+Math.sin(view.pitch)*VIEW.dist,Math.cos(view.pitch)*VIEW.dist);cam.lookAt(0,.25,0);cam.updateMatrixWorld();
 stage.rotation.y=view.yaw-Math.PI/2;stage.position.set(-.89*Math.sin(view.yaw),0,-.89*Math.cos(view.yaw));stage.updateMatrixWorld(true);barG.position.y=REST+jolt;
 const c=canvas.getBoundingClientRect();tray.forEach(t=>trayPose(t,dt,c));
 /* the plate in your hand */
 if(drag&&drag.kind==='plate'){const p=drag.p,xp=axisParam();
  if(!drag.free){p.x=Math.max(home(p),xp-drag.off);p.v=0;
   if(p.x>S1+p.th/2+.03){takeFrom(on.indexOf(p));loose.splice(loose.indexOf(p),1);p.st='drag';loose.push(p);drag.free=true;drag.lock=true;drag.fresh=false;tick();changed()}}
  else{const gap=axisGap(),was=drag.lock;drag.lock=!refuse(p.w)&&(was?gap<96&&xp<1.5:gap<52&&drag.moved>9);
   if(drag.lock){const min=S0+used()+p.th/2,x=clamp(xp,min,1.36);if(!was){p.x=Math.max(x,1.16);tick()}p.x=damp(p.x,x,26,dt);if(p.x<min+.002&&!drag.hit){drag.hit=true;clank(p.w,1);joltV-=.05}if(p.x>min+.03)drag.hit=false}
   p.k=damp(p.k,drag.lock?1:0,17,dt);drag.depth=damp(drag.depth,1,9,dt);const dir=ray.ray.direction,look=cam.getWorldDirection(tmp),tip=axisPoint(1.2).sub(cam.position).dot(look),d=lerp(1.15,tip*.9,drag.depth);
   p.pos.copy(cam.position).addScaledVector(dir,d/dir.dot(look));p.s=lerp(p.s0,1,drag.depth)}}
 /* every other plate */
 for(const p of [...on,...loose]){
  if(p.st==='fly'){p.t+=dt/(calm()?.15:.44);const u=ease(clamp(p.t,0,1));p.k=u;p.pos.copy(p.from);p.pos.y+=Math.sin(u*Math.PI)*.12;p.s=lerp(p.s0,1,u);p.x=1.24;if(p.t>=1){p.k=1;p.st='slide';p.v=-1}}
  else if(p.st==='slide'){p.k=damp(p.k,1,20,dt);p.s=damp(p.s,1,20,dt);const h=home(p),prev=on[on.indexOf(p)-1];p.v-=10*dt;p.x+=p.v*dt;const wall=prev&&prev.st!=='fly'?Math.max(h,prev.x+(prev.th+p.th)/2):h;
   if(p.x<=wall){const hit=-p.v;p.x=wall;if(wall<=h+1e-4){if(hit>.35){land(p,hit);p.v=hit*.15}else{if(!p.landed)land(p,.4);p.v=0;p.k=p.s=1;p.st='on'}}else p.v=0}}
  else if(p.st==='on')p.x=home(p);
  else if(p.st==='pull'){p.wait=(p.wait||0)-dt;if(p.wait<=0){p.v=Math.max(p.v,.4)+13*dt;p.x+=p.v*dt;if(p.x>1.27){axisPose(p.x,p.roll,p.from,p.q);p.st='back';p.t=0;p.s0=p.s;if(p.k>.9){p.pos.copy(p.from);p.k=0}}}}
  else if(p.st==='back'){p.t+=dt/(calm()?.15:.4);const u=ease(clamp(p.t,0,1)),t=tray.find(t=>t.w===p.w);p.k=damp(p.k,0,20,dt);p.pos.lerpVectors(p.from,t.g.position,u);p.s=lerp(p.s0,t.g.scale.x,u);if(p.t>=1){scene.remove(p.g,p.m);loose.splice(loose.indexOf(p),1);t.pop=.82;continue}}}
 if(drag&&drag.kind==='plate'&&!drag.free)for(let i=on.indexOf(drag.p)+1;i<on.length;i++){const p=on[i],q=on[i-1];p.x=Math.max(home(p),q.x+(q.th+p.th)/2);p.v=0}
 const face=tray[0].g.quaternion;
 for(const p of [...on,...loose]){axisPose(p.x,p.roll,tmp2,qb);if(p.st==='back')p.q.slerp(face,1-Math.exp(-9*dt));else if(p.st==='drag'&&p.k<.5)p.q.slerp(qb,1-Math.exp(-4*dt));
  p.g.position.lerpVectors(p.pos,tmp2,p.k);p.g.quaternion.copy(p.q).slerp(qb,p.k);p.g.scale.setScalar(p.s);
  const m=clamp((p.k-.6)/.4,0,1);p.m.visible=m>.02&&p.st!=='back';if(p.m.visible){axisPose(-p.x,-p.roll,p.m.position,p.m.quaternion);p.m.scale.setScalar(m)}
  if(p.k>.97&&p.st!=='back')p.q.copy(p.g.quaternion)}
 const g=total();if(shown!==g)shown=Math.abs(shown-g)<1?g:damp(shown,g,16,dt)}
function frame(now){raf=0;if(dead||!seen||!W)return;
 if(note&&now>noteT){note='';paint()}
 if(drag||loading||note||loose.length||on.some(p=>p.st!=='on')||shown!==total())awake=now+1600;
 const dt=clamp((now-last)/1000,.001,.05),n=Math.ceil(dt/.009);last=now;for(let i=0;i<n;i++)step(dt/n);
 writeNum();floor.material.opacity=api.dark()?.5:.24;R.render(scene,cam);
 if(now<awake)raf=requestAnimationFrame(frame)}
function wake(){const now=performance.now();awake=now+1600;if(seen&&!raf&&!dead){last=now;raf=requestAnimationFrame(frame)}}
function size(){W=canvas.clientWidth;H=canvas.clientHeight;if(!W||!H)return;R.setSize(W,H,false);cam.aspect=W/H;cam.fov=clamp(30*Math.max(1,.46/cam.aspect),28,40);cam.setViewOffset(W,H,-VIEW.x,-VIEW.y,W,H);wake()}
new ResizeObserver(size).observe(canvas);
new IntersectionObserver(es=>{seen=es[es.length-1].isIntersecting;if(seen){size();wake()}else{drag=null;if(loading||loose.length||on.some(p=>p.st!=='on'))place(goal?goal.split(',').map(Number):[])}}).observe(canvas);
canvas.addEventListener('webglcontextlost',()=>{dead=true;api.lost()});
return {phone,sync,tap,paint,wake,tick,recolor,on,loose,toPx:x=>toPx(axisPoint(x)),get goal(){return goal}}};
