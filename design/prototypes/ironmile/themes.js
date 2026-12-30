// The six day-one themes. Ember (Titanium × Ember) is the official look.
// dark and light list: background, text, second text, glow, panel, link, button, text on button, route line.
// ramp recolors the blue 45 lb plates in the pictures, from shadow to highlight. lift and run color the streak views: [light, dark].
const GRAPHITE='101113 323438 5d6066 a7acb0 e8ecee';
const THEMES={
ember:{name:'Ember',free:true,swatch:'#e52214',ramp:GRAPHITE,alt:'330502 910900 dc1809 ff5440 ffd3be',plates:['Graphite','Ember red'],
 dark:'101012 fafafa c8c8ca 49494d 242426 ff776d e52214 ffffff ff3826',light:'f9f9f8 161619 525256 c9cace e9e9eb b3190a d91d12 ffffff f22e18',terrain:[.05,0],lift:['5b5e65','a9adb4'],run:['e52214','ff4a36']},
platform:{name:'Platform',free:true,swatch:'#3286ff',ramp:'',alt:GRAPHITE,plates:['Blue','Graphite'],
 dark:'080d16 ffffff c1cad7 21436f 152033 8cc4ff 0b5bd1 ffffff ffc21a',light:'f5f7fa 101724 46566a a9c5e8 e3ebf5 0b55c4 0b55c4 ffffff ffc21a',terrain:null,lift:['2f6fd0','3576dc'],run:['ffc21a','d99a00']},
mulberry:{name:'Mulberry',free:true,swatch:'#e799ce',ramp:'340f30 792152 b83775 e582af ffd6e6',alt:GRAPHITE,plates:['Mulberry','Graphite'],
 dark:'210f21 fff2f7 dfc2d8 74355b 3e2037 ffb2da ffaccf 370d28 ffc895',light:'fff6fa 2d1022 6a4359 e9adcc f6e4ef 8e225a 8a144c ffffff fa9d50',terrain:[.63,-110],lift:['a8306f','e582af'],run:['fa9d50','ffc895']},
volt:{name:'Volt',swatch:'#d5ff26',ramp:'2d3308 818f00 c1ed08 e0ff42 f7ffcd',alt:GRAPHITE,plates:['Volt','Graphite'],
 dark:'101113 f8f9ef c1c5bd 404932 26292a daff4d d2fd29 17190c d5ff2e',light:'f7f8f3 171a12 4f544a d2e197 e9ecdf 465e05 d1f92a 17190b dcff29',terrain:[.63,5],lift:['5b5e65','a9adb4'],run:['a9d100','d5ff2e']},
spruce:{name:'Spruce',swatch:'#51dfb6',ramp:'052c27 006656 03977d 49d8ac d0ffe6',alt:GRAPHITE,plates:['Spruce','Graphite'],
 dark:'081a18 eefbf5 bed6d0 1e5c4c 18312e 85ebc7 72e7b6 05281d ffd47c',light:'f5f8f4 0c2821 405d55 92cebc e0eee6 00634f 00664f ffffff ffb649',terrain:[.63,45],lift:['00795f','49d8ac'],run:['f0a52c','ffd47c']},
titanium:{name:'Titanium',swatch:'#c6c7cb',ramp:GRAPHITE,alt:'',plates:['Graphite'],
 dark:'101010 fafafa c5c5c6 515154 262628 f5f5f5 f1f1ed 111111 ffffff',light:'f9f9f8 191919 515156 c7c9c9 e8e8e7 222222 1d1d1f ffffff 151515',terrain:[.05,0],lift:['74777e','8b8f96'],run:['151515','ffffff']}};

const rgb=h=>h.replace('#','').match(/../g).map(c=>parseInt(c,16)),hex=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
const blend=(a,b,t)=>{const x=rgb(a),y=rgb(b);return hex(x.map((v,i)=>v+(y[i]-v)*t))};
const lum=h=>{const [r,g,b]=rgb(h).map(v=>(v/=255)<.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const inkOn=h=>lum(h)>.3?'#141416':'#ffffff';
const look={theme:'ember',dark:false,alt:false};
const plateRamp=()=>{const t=THEMES[look.theme];return look.alt&&t.plates[1]?t.alt:t.ramp};
// Every color on the phone comes from here, as CSS variables.
function applyLook(root){
 const t=THEMES[look.theme],d=look.dark,[bg,ink,sub,floor,mat,link,btn,on,route]=(d?t.dark:t.light).split(' ').map(c=>'#'+c);
 const lift='#'+t.lift[+d],run='#'+t.run[+d];
 const v={bg,ink,sub,floor,mat,link,btn,on,route,
  glass:d?blend(mat,ink,.07)+'b8':'#ffffffb3',line:d?'#ffffff3d':'#ffffff',rim:d?'#00000080':'#0000001f',hair:ink+(d?'24':'17'),sel:d?blend(mat,ink,.2):'#ffffff',menu:d?blend(mat,ink,.06)+'f2':'#fffffff2',
  page:blend(bg,mat,d?.45:.3),
  // panel is the matte wall behind a workout, group is a lit surface on it, ok means done
  glow:blend(btn,'#ffb070',.55),panel:d?bg:blend(mat,bg,.45),group:d?mat:blend('#ffffff',bg,.2),outline:ink+(d?'52':'54'),ok:d?'#8ad6a6':'#1b7148',ring:blend(sub,bg,.3),
  l1:blend(lift,bg,.6),l2:lift,l3:blend(lift,ink,.45),r1:blend(run,bg,.6),r2:run,r3:blend(run,d?'#ffffff':'#000000',.38),
  m1:blend(sub,bg,.62),m2:blend(sub,bg,.36),snow:d?blend(ink,bg,.08):'#ffffff',
  model:t.terrain?'saturate(.22) contrast(1.06)':'none',terrain:t.terrain?`saturate(${t.terrain[0]}) hue-rotate(${t.terrain[1]}deg) brightness(${d?.68:1})`:d?'brightness(.55) saturate(.8)':'none'};
 for(const k of ['l1','l2','l3','r1','r2','r3'])v[k+'t']=inkOn(v[k]);
 for(const k in v)root.style.setProperty('--'+k,v[k]);
 root.style.colorScheme=d?'dark':'light';root.dataset.mode=d?'dark':'light';
 return v}

/* ---------- pictures: only the blue pixels change, so steel, rubber and the other plates keep their color ---------- */
const ramps={},rampOf=s=>ramps[s]||=(()=>{const c=s.split(' ').map(rgb),x=[0,85,170,217,255];
 return Array.from({length:256},(_,v)=>{const a=Math.max(0,x.findIndex(q=>q>=v)-1),t=(v-x[a])/(x[a+1]-x[a]);return c[a].map((p,i)=>p+(c[a+1][i]-p)*t)})})();
// The same 45 lb color for the live 3D bar, and the color of the letters on it.
const plateColor=()=>{const s=plateRamp(),c=s?hex(rampOf(s)[122]):'#0b4fc0';return [c,inkOn(c)]};
const loadedPics={},tinted=new Map();
const loadPic=k=>loadedPics[k]||=(async()=>{const p=new Image();p.src=IMAGES[k];await p.decode();return p})();
function tint(p,s){const c=document.createElement('canvas');c.width=p.width;c.height=p.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(p,0,0);if(!s)return c;
 const m=rampOf(s),im=g.getImageData(0,0,c.width,c.height),v=im.data;
 for(let n=0;n<v.length;n+=4){const r=v[n],q=v[n+1],b=v[n+2];if(!v[n+3]||b<q+3||b<r+5)continue;
  const amt=Math.max(0,Math.min(1,((b-r)/(b+1)-.13)*3.6,(b-q)/16)),to=m[Math.min(255,Math.round(.69*b+.34*q+.16*r))];
  const grey=.3*r+.6*q+.1*b; // pale blue light on the letters and steel turns neutral
  for(let a=0;a<3;a++){const c=v[n+a]+(grey-v[n+a])*.85;v[n+a]=c+(to[a]-c)*amt}}
 g.putImageData(im,0,0);return c}
// A picture on the page is a canvas that names what it shows: <canvas data-art="w225">.
const art=(k,cls='',more='')=>`<canvas class="art ${cls}" data-art="${k}" ${more}></canvas>`;
async function paintArt(c){const k=c.dataset.art,s=plateRamp(),tag=k+'/'+s;if(!k||c.want===tag)return;c.want=tag;
 let t=tinted.get(tag);if(!t){const real=s===GRAPHITE&&IMAGES[k+'-4'],p=await loadPic(real?k+'-4':k);t=tinted.get(tag)||tint(p,real?'':s);tinted.set(tag,t);if(tinted.size>40)tinted.delete(tinted.keys().next().value)}
 if(c.want!==tag)return;c.width=t.width;c.height=t.height;c.getContext('2d').drawImage(t,0,0);c.dataset.ready='';c.toggleAttribute('data-low',k[0]=='w'&&!(s===GRAPHITE&&IMAGES[k+'-4']))}
const paintAll=(root=document)=>root.querySelectorAll('canvas[data-art]').forEach(paintArt);
