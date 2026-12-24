{
// in the locked version files are unscrambled on the way in; otherwise a path is just a path
const asset=p=>window.VAULT?window.VAULT(p):Promise.resolve(p);
const $=i=>document.getElementById(i),C=CONTENT,T=16,W=20,H=112;
const view=$('view'),cv=$('cv'),g=cv.getContext('2d');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- save ---------- */
const KEY='memory-lane-v2';let sv={letter:0,seen:{},notes:{},ducks:{},inv:{},x:10,y:107};
try{Object.assign(sv,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const wipe=()=>{try{localStorage.removeItem(KEY)}catch(e){}location.reload()};
const save=()=>{sv.x=P.x;sv.y=P.y;try{localStorage.setItem(KEY,JSON.stringify(sv))}catch(e){}};
/* ---------- map ---------- */
const S={her:sheet(C.her,true),him:sheet(C.him,false)};
const solid=Array.from({length:H},()=>Array(W).fill(0)),road=Array.from({length:H},()=>Array(W).fill(0)),keep=Array.from({length:H},()=>Array(W).fill(0));
const obj=[],things=[];
const pathX=y=>9+Math.round(1.3*Math.sin(y/5));
const zone=y=>y<30?2:y<46?1:0; // hill, fall, snow
for(let y=12;y<=94;y++){const p=pathX(y);road[y][p]=road[y][p+1]=1;const q=pathX(y-1);for(let x=Math.min(p,q);x<=Math.max(p,q)+1;x++)road[y][x]=1}
const block=(x,y,w,h)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)solid[j][i]=1};
const hold=(x,y,w,h)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(keep[j])keep[j][i]=1};
// id, side, door row
for(const[id,L,d]of[['school',1,90],['pancakes',0,86],['thai',1,82],['hoco25',0,78],['sleep',0,71],['georgetown',1,70],['prom',0,64],['taco',1,63],['plush',0,57],['ducks',1,56],['hoco26',0,50],['music',1,48]]){
 const l=L?2:13,cx=l+2;block(l,d-3,5,4);hold(l,d-4,5,5);const p=pathX(d+1);for(let x=Math.min(cx,p);x<=Math.max(cx,p);x++)road[d+1][x]=1;
 obj.push({im:BC[id],x:l*T-1,y:(d+1)*T-81,b:(d+1)*T,glow:id});things.push({id,kind:'stop',x:l,y:d-3,w:5,h:4,fx:cx,fy:d+1,row:d})}
{const im=outlined(52,26,car);block(3,75,4,2);hold(2,74,5,4);const p=pathX(77);for(let x=4;x<=p;x++)road[77][x]=1;obj.push({im,x:2.4*T,y:77*T-27,b:77*T});things.push({id:'car',kind:'stop',x:3,y:75,w:4,h:2,fx:5,fy:77,row:76})}
// pumpkin patch
const PK=outlined(14,12,c=>pumpkin(c,1,1));hold(2,32,6,10);
for(let y=33;y<41;y+=2)for(let x=2;x<7;x+=2){if((x===4&&y===37)||(x===6&&y>37))continue;obj.push({im:PK,x:x*T,y:y*T+1,b:y*T+14});solid[y][x]=1}
{const im=outlined(30,26,c=>{R(c,0,4,30,14,'#a8693c');R(c,0,4,30,2,'#c98a5c');R(c,3,18,3,8,'#7a4a2a');R(c,24,18,3,8,'#7a4a2a');pumpkin(c,9,5)});const y=38,x=6;solid[y][x]=solid[y][x+1]=1;obj.push({im,x:x*T,y:(y+1)*T-28,b:(y+1)*T});things.push({id:'pumpkins',kind:'stop',x,y,w:2,h:1,fx:x,fy:y+1,row:38});for(let i=6;i<=pathX(39);i++)road[39][i]=1}
for(const[x,y]of[[14,34],[16,37],[13,42],[15,43],[3,43]]){obj.push({im:PK,x:x*T,y:y*T+1,b:y*T+14});solid[y][x]=1}
// plaza
hold(3,94,14,17);for(let y=96;y<=109;y++)for(let x=4;x<=15;x++)road[y][x]=((x-9.5)/6)**2+((y-102)/7.6)**2<=1?1:0;
for(let x=3;x<=16;x++)if(x<pathX(94)||x>pathX(94)+1)road[95][x]=0;
const FEN=outlined(16,14,c=>{R(c,0,4,16,2,'#8a5a3a');R(c,0,9,16,2,'#8a5a3a');R(c,2,1,3,13,'#a8744c');R(c,11,1,3,13,'#a8744c');R(c,2,0,3,2,'#f3f8ff');R(c,11,0,3,2,'#f3f8ff')});
const gx=pathX(94);for(let x=2;x<=17;x++)if(x!==gx&&x!==gx+1){solid[94][x]=1;obj.push({im:FEN,x:x*T-1,y:94*T,b:95*T-2})}
obj.push({im:outlined(72,96,bigTree),x:10*T-37-8+8,y:102*T-97,b:102*T,tree:1});block(9,100,2,2);
// the present sitting in the branches, with a sparkle until it's opened
obj.push({im:()=>PR[sv.notes[9]?1:0][3],x:10*T+3,y:102*T-46,b:102*T+.5,spark:1});
things.push({id:9,kind:'note',x:9,y:100,w:2,h:2,fx:9,fy:102,intree:1});
const PR=[0,1].map(o=>PC.map((_,i)=>outlined(16,15,c=>present(c,i,o))));
[[6,99],[6,102],[7,104],[12,104],[13,102],[13,99],[5,100],[14,101],[8,98]].forEach(([x,y],i)=>{solid[y][x]=1;obj.push({im:()=>PR[sv.notes[i]?1:0][i%5],x:x*T-1,y:y*T-1,b:y*T+(i===8?0:14)});things.push({id:i,kind:'note',x,y,w:1,h:1,behind:i===8})});
obj.push({im:outlined(16,22,mailbox),x:10*T,y:107*T-22,b:107*T-1});solid[106][10]=1;things.push({kind:'letter',x:10,y:106,w:1,h:1});
const snow={im:outlined(32,33,snowman),x:gx*T-1,y:94*T-19,b:95*T+1};obj.push(snow);
const gate=()=>{solid[94][gx]=solid[94][gx+1]=sv.letter?0:1;if(sv.letter){snow.x=(gx+2)*T+8;snow.y=95*T-14;snow.b=96*T}};
things.push({kind:'snow',x:gx,y:94,w:2,h:1,when:()=>!sv.letter});
// hill
hold(3,11,14,9);for(let x=0;x<W;x++)for(let y=0;y<12;y++)solid[y][x]=1;
for(let x=5;x<=14;x++)for(let y=12;y<=15;y++)road[y][x]=1;
{const im=outlined(30,30,c=>{R(c,0,20,30,4,'#a8693c');R(c,3,24,3,6,'#7a4a2a');R(c,24,24,3,6,'#7a4a2a');c.drawImage(mk(22,24,q=>waterLantern(q,true)),4,-3)});solid[12][9]=solid[12][10]=1;obj.push({im,x:9*T,y:13*T-30,b:13*T,glow:1});things.push({kind:'lantern',x:9,y:12,w:2,h:1})}
// the axolotl easter egg, right next to the road by the claw machine
const AX=[0,1].map(m=>outlined(22,24,c=>axo(c,m)));let axT=null;
{const y=59,x=pathX(y)+2;hold(x,y,2,1);solid[y][x]=1;obj.push({im:()=>AX[Math.floor(performance.now()/260)%4===1||Math.floor(performance.now()/260)%4===3?1:0],x:x*T-4,y:y*T-9,b:y*T+15,axo:1});axT={kind:'axo',x,y,w:1,h:1};things.push(axT)}
// lamps
const LP=outlined(10,32,lampPost);for(const y of[92,84,79,73,67,60,54]){const x=pathX(y)+(y%2?2:-1);if(!road[y][x]&&!solid[y][x]){solid[y][x]=1;obj.push({im:LP,x:x*T+2,y:(y+1)*T-34,b:(y+1)*T-1,lamp:1})}}
for(const[x,y]of[[4,97],[15,97],[4,107],[15,107]]){solid[y][x]=1;obj.push({im:LP,x:x*T+2,y:(y+1)*T-34,b:(y+1)*T-1,lamp:1})}
// hidden duckows, each with a one-tile gap in the trees
const DK=[[1,85],[3,73],[1,66],[17,81],[17,60],[2,51],[16,40],[17,106]].map(([x,y],i)=>({x,y,i})),DI=[0,1].map(f=>outlined(16,14,c=>duckow(c,f)));
for(const d of DK){const p=d.y>95?14:pathX(d.y);for(let x=Math.min(d.x,p);x<=Math.max(d.x,p);x++)keep[d.y][x]=1}
// trees
const TR=[outlined(20,28,c=>pine(c)),outlined(20,28,c=>pine(c,1))],rnd=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5;return s-Math.floor(s)};
for(let y=11;y<H;y++)for(let x=0;x<W;x++){if(solid[y][x]||road[y][x]||keep[y][x])continue;const near=[-1,1].some(i=>road[y][x+i]);const edge=x<1||x>18||y>110;if(edge||rnd(x,y)>(near?.8:zone(y)===2?.55:.3)){if(y===11)continue;solid[y][x]=1;obj.push({im:TR[zone(y)?1:0],x:x*T-3+Math.round(rnd(y,x)*2),y:(y+1)*T-30,b:(y+1)*T-2})}}
gate();obj.sort((a,b)=>a.b-b.b);
// ground
const ground=mk(W*T,H*T,c=>{
 const G=[['#b4c7e6','#a2b7da','#c6d6ef'],['#b5753a','#a0632f','#cf8f4c'],['#a5764a','#8f633f','#c08e58']],Q=[['#a29a9b','#8c8488','#b5adab'],['#8a5a3a','#784c30','#9c6a48'],['#c9a27c','#b08a68','#dbb892']];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const z=y<30?2:y===30||y===31?(rnd(x,y)>.5?2:1):y<46?1:y<48?(rnd(x,y)>.5?1:0):0,k=road[y][x]?Q[z]:G[z],X=x*T,Y=y*T;R(c,X,Y,T,T,k[0]);
  if(road[y][x]){R(c,X,Y+7,T,1,k[1]);R(c,X,Y+15,T,1,k[1]);R(c,X+(y%2?5:11),Y,1,7,k[1]);R(c,X+(y%2?12:3),Y+8,1,7,k[1]);R(c,X+2,Y+1,3,1,k[2]);
   if(!road[y-1]?.[x]){R(c,X,Y,T,2,G[z][1])}for(const i of[-1,1])if(!road[y][x+i])R(c,i<0?X:X+15,Y,1,T,G[z][1])}
  else{for(let i=0;i<3;i++){const a=rnd(x+i*9,y),b=rnd(x,y+i*7);R(c,X+a*13,Y+b*14,z?1:3,z?3:1,k[1+(i%2)])}if(z===1&&rnd(x,y+3)>.6)R(c,X+rnd(y,x)*12,Y+6,3,2,'#e8a33c');if(z===2&&rnd(x,y+3)>.75)R(c,X+rnd(y,x)*12,Y+6,2,2,'#f0a0b8')}}
 const hzn=5*T,s=mk(W*T,hzn,x=>sunset(x,W*T,hzn));c.drawImage(s,0,0);disc(c,W*T/2,hzn-6,20,'#fff0b0');
 for(let x=0;x<W*T;x++){const h=Math.round(12+Math.sin(x/27)*6+Math.sin(x/11)*2);R(c,x,hzn-h,1,h,'#7a4a78')}
 R(c,0,hzn,W*T,11*T-hzn,'#b5607c');for(let y=hzn;y<11*T;y+=4)R(c,0,y,W*T,1,'#a3567c');for(let y=hzn;y<11*T;y+=4){const q=26-(y-hzn)/6;R(c,W*T/2-q+Math.sin(y)*4,y,q*2,1,'#ffd27a')}
 {const w=mk(22,24,q=>waterLantern(q,true));[[70,120,16],[118,100,11],[205,112,14],[250,134,18],[185,92,9],[95,150,20]].forEach(([x,y,k])=>{c.drawImage(w,x,y,k,k*24/22|0);R(c,x+k*.25,y+k*1.15,k*.5,2,'#ffd27a');R(c,x+k*.35,y+k*1.3+2,k*.3,1,'#ffd27a')})}
 for(let x=0;x<W;x++){R(c,x*T,11*T,T,T,'#8f633f');R(c,x*T,11*T-2,T,T+2,'#d8b487');R(c,x*T,11*T-2,T,2,'#f0d9b0');R(c,x*T+3,11*T+6,2,1,'#b8926a');R(c,x*T+11,11*T+11,2,1,'#b8926a')}
});
const glow=(r,a)=>mk(r*2,r*2,c=>{const n=5;for(let i=n;i>0;i--)disc(c,r,r,Math.round((r-1)*i/n),'rgba(255,200,100,'+a+')')}),GL=glow(26,.07),GB=glow(46,.045);
/* ---------- player ---------- */
const P={x:sv.x,y:sv.y,px:sv.x*T,py:sv.y*T,d:1,mv:0,st:0},trail=[];
if(!P.y||solid[P.y]?.[P.x]!==0){P.x=10;P.y=107;P.px=160;P.py=107*T}
let route=[],goal=null,held=[],busy=true,running=false,SC=2,VW=0,VH=0,cx=0,cy=0;
const D=[[0,1],[0,-1],[-1,0],[1,0]];
const free=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&!solid[y][x];
const at=(x,y)=>things.find(t=>(!t.when||t.when())&&x>=t.x&&x<t.x+t.w&&y>=t.y&&y<t.y+t.h);
const front=()=>at(P.x+D[P.d][0],P.y+D[P.d][1]);
const near=()=>front()||D.map(([a,b])=>at(P.x+a,P.y+b)).find(Boolean);
function find(tx,ty,t){const k=(x,y)=>y*W+x,from=new Map([[k(P.x,P.y),-1]]),q=[[P.x,P.y]];let end=null;
 const ok=(x,y)=>t?D.some(([a,b])=>at(x+a,y+b)===t)&&(!t.behind||y<t.y||x!==t.x):x===tx&&y===ty;
 while(q.length){const[x,y]=q.shift();if(ok(x,y)){end=[x,y];break}for(const[a,b]of D){const n=k(x+a,y+b);if(free(x+a,y+b)&&!from.has(n)){from.set(n,k(x,y));q.push([x+a,y+b])}}}
 if(!end)return null;const r=[];let c=k(...end);while(from.get(c)!==-1){r.unshift([c%W,Math.floor(c/W)]);c=from.get(c)}return r}
function step(dt){
 if(P.mv>0){const s=Math.min(P.mv,dt*(route.length||goal?150+route.length*7:100));P.mv-=s;P.px=P.x*T-D[P.d][0]*P.mv;P.py=P.y*T-D[P.d][1]*P.mv;if(P.mv<=0)arrive();return}
 if(busy)return;let d=-1;
 if(held.length){d=held[held.length-1];route=[];goal=null}
 else if(route.length){const[x,y]=route.shift();d=D.findIndex(([a,b])=>P.x+a===x&&P.y+b===y)}
 else if(goal){const t=goal;goal=null;const i=D.findIndex(([a,b])=>at(P.x+a,P.y+b)===t);if(i>=0){P.d=i;use(t)}return}
 if(d<0)return;P.d=d;const nx=P.x+D[d][0],ny=P.y+D[d][1];
 if(free(nx,ny)){trail.unshift({x:P.x,y:P.y,d});trail.length=Math.min(trail.length,6);P.x=nx;P.y=ny;P.mv=T;P.st++}
 else{route=[];const t=at(nx,ny);if(t&&t.kind==='stop'&&d===1&&held.length&&nx===t.fx&&ny===t.fy-1){held=[];use(t)}}}
/* ---------- where to go next ---------- */
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const TOUR=['school','pancakes','thai','hoco25','car','sleep','georgetown','prom','taco','plush','ducks','hoco26','music','pumpkins'];
const target=()=>!sv.letter?things.find(t=>t.kind==='letter'):things.find(t=>t.kind==='stop'&&t.id===TOUR.find(i=>!sv.seen[i]))||(sv.inv.l?null:things.find(t=>t.kind==='lantern'));
const pathTo=t=>t.kind==='stop'?find(t.fx,t.fy):find(0,0,t);
function goTo(t){if(!running||!$('sheet').hidden||!$('lan').hidden)return;if(!$('say').hidden){next();return}if(busy)return;
 if(goal===t){const e=route[route.length-1];if(e){P.x=e[0];P.y=e[1];trail.length=0}P.mv=0;P.px=P.x*T;P.py=P.y*T;route=[];goal=null;P.d=Math.max(0,D.findIndex(([a,b])=>at(P.x+a,P.y+b)===t));use(t);return}
 const f=pathTo(t);if(f){route=f;goal=t}else if(!sv.letter)goTo(things.find(q=>q.kind==='snow'))}
function go(){if(!$('say').hidden){next();return}const t=goal||target();if(t)goTo(t);else bag(1)}
const nameOf=t=>t.kind==='stop'?C.stops[t.id].name:t.kind==='letter'?'Your mail':'Lantern lake';
let lb='';function label(){const t=target();let a;if(!$('say').hidden)a='Tap to keep reading';else if(goal&&goal.kind!=='note'&&goal.kind!=='snow'&&goal.kind!=='axo')a='Walking to '+nameOf(goal)+'...';else if(!t)a='Tap a present whenever you need one';else if(t.kind==='letter')a='Tap the mailbox to open your mail';else a='Next: tap '+nameOf(t);
 if(a!==lb){lb=a;$('next').textContent=a}tags(t)}
/* ---------- name tags: tap one to walk there ---------- */
const TG=things.filter(t=>t.kind==='stop'||t.kind==='letter'||t.kind==='lantern').map(t=>{const e=el('button','tag');e.onclick=()=>goTo(t);$('tags').append(e);return{t,e,s:''}});
function tags(now){const w=VW*SC,h=VH*SC,X=Math.round(cx),Y=Math.round(cy);for(const g of TG){const t=g.t,n=t===now;let x=((t.x+t.w/2)*T-X)*SC,y=((t.y*T)-(t.kind==='letter'?14:t.kind==='lantern'?22:t.h===4?20:t.id==='pumpkins'?14:4)-Y)*SC;
  const see=y>-6&&y<h+30;const show=sv.letter?(t.kind!=='letter'&&(see||n)):t.kind==='letter';
  if(!show||!$('say').hidden){if(g.s!=='x'){g.s='x';g.e.className='tag';g.e.style.display='none'}continue}
  const c='tag'+(n?' now':sv.seen[t.id]?' seen':'')+(n&&y<46?' up':'')+(n&&y>h-20?' dn':''),txt=t.kind==='letter'?'Tap here':nameOf(t);if(g.s!==c+txt){g.s=c+txt;g.e.className=c;g.e.textContent=txt;g.e.style.display='';g.w=g.e.offsetWidth;g.h=g.e.offsetHeight}
  y=n?Math.max(46+(y<46?14:0),Math.min(h-34,y)):y;x=Math.max(g.w/2+6,Math.min(w-g.w/2-6,x));g.e.style.transform='translate('+Math.round(x-g.w/2)+'px,'+Math.round(y-g.h/2)+'px)'}}
function arrive(){P.px=P.x*T;P.py=P.y*T;
 const k=DK.find(k=>k.x===P.x&&k.y===P.y&&!sv.ducks[k.i]);if(k){sv.ducks[k.i]=1;blip(880);setTimeout(()=>blip(1174),110);const n=dn();route=[];held=[];count();say(n<DK.length?['You found a Dow!',(DK.length-n)+' more hiding out there.']:['You found every Dow!','This last one wants to come with you.'])}
 save();where()}
const dn=()=>Object.keys(sv.ducks).length;
const count=()=>{$('count').hidden=!running||!dn();$('count').textContent='Dows '+dn()+'/'+DK.length};
let lastW='';function where(){let s='',b='';const t=things.find(t=>t.kind==='stop'&&P.y===t.fy&&Math.abs(P.x-t.fx)<5);if(t){const c=C.stops[t.id];b=c.name;s=c.date}else if(P.y<18){b='Lantern lake';s='Sunset'}else if(P.y>=95){b='The tree';s='December 2026'}
 const k=b+s;if(k===lastW)return;lastW=k;const e=$('where');e.classList.add('off');if(b){e.replaceChildren();const q=document.createElement('b');q.textContent=b;e.append(q,s)}}
/* ---------- talking ---------- */
let lines=[],typed=0,cur='',done=null;
function say(a,cb){busy=true;lines=a.slice();done=cb||null;next()}
function next(){if(typed<cur.length&&!$('say').hidden){typed=cur.length;$('say').textContent=cur;return}if(!lines.length){$('say').hidden=true;cur='';busy=false;const f=done;done=null;if(f)f();return}cur=lines.shift();typed=0;$('say').hidden=false;$('say').textContent=still?cur:'';if(still)typed=cur.length}
setInterval(()=>{if(typed<cur.length){typed++;$('say').textContent=cur.slice(0,typed)}},24);
/* ---------- sheets ---------- */
let sceneOn=null,claw0=0,filmOn=null;
function open(build,back){busy=true;held=[];route=[];const s=$('sheet');s.className='full';s.replaceChildren();sceneOn=null;const x=el('button','x','X');x.setAttribute('aria-label','Close');x.onclick=()=>{blip(330);back?back():shut()};s.append(x);build(s);s.hidden=false;s.scrollTop=0;blip(520)}
function shut(){if(filmOn){filmOn.pause();filmOn=null}$('sheet').hidden=true;sceneOn=null;busy=false;save()}
function pages(s,n){
 if(!n.pages.length)s.append(el('div','page blank','Your handwriting goes here'));
 if(n.pages.length)s.append(el('div','tip','Tap the page to zoom'));
 n.pages.forEach((p,i)=>{const m=el('img','page');asset(p).then(u=>m.src=u);m.alt=n.title+', page '+(i+1);m.onclick=e=>{const q=m.getBoundingClientRect(),fx=(e.clientX-q.left)/q.width,fy=(e.clientY-q.top)/q.height,big=s.classList.toggle('big'),n=m.getBoundingClientRect();s.scrollLeft=big?s.scrollLeft+n.left+fx*n.width-s.clientWidth/2:0;s.scrollTop+=n.top+fy*n.height-s.clientHeight/2};s.append(m)});
}
function note(n,back,after){open(s=>{s.append(el('h2','',n.title));pages(s,n);const r=el('div','row'),b=el('button','btn red',back?'Back':'Keep it in my bag');b.onclick=()=>{(back||shut)();if(after)after()};r.append(b);s.append(r);if(after)s.firstChild.onclick=b.onclick},back)}
// after each main memory, the two of them keep that day's outfits on until the next one
const MAIN=['school','pancakes','thai','hoco25','georgetown','prom','ducks','hoco26','pumpkins'];const fit=()=>sv.fit?worn(sv.fit,S):S;
function stop(id,back){const c=C.stops[id];sv.seen[id]=1;if(!back&&MAIN.includes(id))sv.fit=id;open(s=>{
 if(c.date)s.append(el('div','d',c.date));s.append(el('h2','',c.name));
 const k=mk(176,120);k.id='scene';s.append(k);sceneOn={x:k.getContext('2d'),id,t0:performance.now()};
 const line=el('p','',id==='plush'&&sv.inv.b?c.won:c.text);if(line.textContent)s.append(line);
 if(c.photos){const r=el('div','roll');(c.photos.length?c.photos:[null]).forEach((p,i)=>{const f=el('figure','pol');f.style.animationDelay=i*.04+'s';if(p){const m=el('img');asset(p).then(u=>m.src=u);m.alt=c.name+' photo '+(i+1);f.append(m)}else f.append(el('div','empty','Photo goes here'));r.append(f)});s.append(r)}
 const r=el('div','row');
 if(id==='plush'){CLAW.t=sv.inv.b?9:-1;claw0=0;if(!sv.inv.b){const b=el('button','btn','Drop the claw');b.onclick=()=>{b.remove();claw0=performance.now();line.textContent='...';blip(440);
  setTimeout(()=>{if(!line.isConnected)return;sv.inv.b=1;save();line.textContent=c.won;[660,880,1100,1320].forEach((f,j)=>setTimeout(()=>blip(f),j*90))},still?200:3700)};r.append(b)}}
 if(c.note){const b=el('button','btn',c.note.title);b.onclick=()=>note(c.note,()=>stop(id,back));r.append(b)}
 if(c.songs)songs(s,c.songs);
 if(c.link){const a=el('a','btn','Play a song');a.href=c.link;a.target='_blank';a.rel='noopener';a.style.textDecoration='none';r.append(a)}
 const b=el('button','btn red',back?'Back':'Keep walking');b.onclick=()=>{if(back)back();else shut()};r.append(b);s.append(r)},back)}
/* ---------- record stand: tap a record to play it, tap again to stop ---------- */
let song=null,songAt=-1;const tape={}; // songs load ahead so a tap plays right away
const loadTape=q=>{if(!tape[q.file]){tape[q.file]=window.VAULT?'wait':q.file;(window.VAULT?asset(q.file):fetch(q.file).then(r=>r.ok?r.blob():Promise.reject()).then(b=>URL.createObjectURL(new Blob([b],{type:'audio/mpeg'})))).then(u=>tape[q.file]=u).catch(()=>{if(tape[q.file]==='wait')delete tape[q.file]})}};
function stopSong(){if(song)song.pause();songAt=-1}
function songs(s,list){const all=[],mark=()=>all.forEach((b,i)=>{b.classList.toggle('on',i===songAt);b.lastChild.textContent=i===songAt?'Playing':'Play'});
 (list.length?list:[0,0,0]).forEach((q,i)=>{const b=el('button','item rec');b.append(mk(26,26,c=>{disc(c,13,13,12,'#17131f');disc(c,13,13,9,'#352c48');disc(c,13,13,7,'#17131f');disc(c,13,13,4,['#e8864a','#c8443c','#f6c75b','#3f9a7a','#8d63c4'][i%5]);R(c,12,12,2,2,'#fff')}),el('b','',q?q.title:'Song goes here'),el('span','',q?'Play':''));
  b.disabled=!q;if(q){loadTape(q);all.push(b);b.onclick=()=>{if(songAt===i){stopSong();mark();return}if(!tape[q.file])loadTape(q);if(tape[q.file]==='wait'){b.lastChild.textContent='Loading';const w=setInterval(()=>{if(!b.isConnected||tape[q.file]!=='wait'){clearInterval(w);if(b.lastChild.textContent==='Loading')b.lastChild.textContent='Play'}},200);return}if(!song){song=new Audio();song.onended=()=>{songAt=-1;if(song.mark)song.mark()}}song.mark=mark;song.src=tape[q.file]||q.file;songAt=i;on=true;$('snd').textContent='Music';mark();song.play().catch(()=>{songAt=-1;mark();b.lastChild.textContent='Try again'})}}s.append(b)});mark()}
function surprise(){stopSong();sv.axo=1;save();const q=C.surprise;open(s=>{s.append(el('h2','',q.title));const v=el('video','vid');asset(q.poster).then(u=>v.poster=u);asset(q.video).then(u=>{v.src=u;v.play().catch(()=>{})});v.loop=true;v.controls=true;v.playsInline=true;v.setAttribute('playsinline','');s.append(v);filmOn=v;
 const r=el('div','row'),b=el('button','btn red','Okay bye');b.onclick=shut;r.append(b);s.append(r)})}
function openWhen(i,back){const n=C.openWhen[i],seen=sv.notes[i];
 if(seen)return note({title:'Open when '+n.label,pages:n.pages},back||shut);
 open(s=>{s.append(el('div','d','Open when'),el('h2','',n.label));const k=mk(48,44,c=>c.drawImage(PR[0][i%5],15,14));k.style.cssText='width:100%;margin:10vh 0 6vh';s.append(k);
 const r=el('div','row'),a=el('button','btn red','Open it'),b=el('button','btn alt','Save it for later');a.onclick=()=>{sv.notes[i]=1;save();[660,880,1100].forEach((f,j)=>setTimeout(()=>blip(f),j*90));note({title:'Open when '+n.label,pages:n.pages},back||shut)};b.onclick=back||shut;r.append(a,b);s.append(r)},back)}
function bag(jump){if(!running||!$('lan').hidden||(busy&&$('sheet').hidden))return;open(s=>{s.append(el('h2','','Your bag'));
 const it=(t,r,f,off)=>{const b=el('button','item',t);b.append(el('span','',r));b.disabled=!!off;b.onclick=f;s.append(b)},h=t=>s.append(el('h3','',t));
 h('Letters');it('Merry Christmas',sv.letter?'Read':'In the mailbox',()=>note(C.letter,bag),!sv.letter);
 if(sv.inv.l){it('Lantern invitation','Keep',()=>note(C.lanternInvite,bag));it('Picnic invitation','Keep',()=>note(C.picnicInvite,bag));it('Concert invitation','Keep',()=>note(C.concertInvite,bag))}
 if(sv.inv.b){h('Prizes');it('Pixel bunny','Won',()=>stop('plush',bag))}
 h('Open when');const mark=s.lastChild;if(jump===1)requestAnimationFrame(()=>{s.scrollTop=mark.offsetTop-20});C.openWhen.forEach((n,i)=>it(n.label,sv.notes[i]?'Opened':'Sealed',()=>openWhen(i,bag)));
 h('Memories');for(const id in C.stops)it(sv.seen[id]?C.stops[id].name:'???',sv.seen[id]?C.stops[id].date:'Not found yet',()=>stop(id,bag),!sv.seen[id]);
 h('Go somewhere');it('Back to the tree','Walk',()=>{shut();warp(8,105)});
 it('How to play','',()=>how());
 {let sure=0;const n=s.children.length;it('Start over','',()=>{const b=s.children[n];if(sure)wipe();else{sure=1;b.textContent='Tap again to erase everything and start over'}})}
 it('Dows',dn()+'/'+DK.length,()=>{},1)})}
function map(){if(!running||!$('lan').hidden||busy)return;open(s=>{s.append(el('h2','','Map'),el('p','','Tap a place to walk there.'));const d=el('div');d.id='map';
 const k=mk(W*T,H*T);world(k.getContext('2d'),W*T,H*T,0,0,1,0);d.append(k);const now=target();let you;
 const pin=(n,x,y,f,c)=>{const b=el('button','pin'+(c||''),n);b.style.left=Math.max(17,Math.min(83,x/(W*T)*100))+'%';b.style.top=y/(H*T)*100+'%';b.onclick=()=>{shut();f()};d.append(b);return b};
 if(!sv.letter)pin('Your mail',10.5*T,105*T,()=>goTo(now),' now');else for(const t of things)if(t.kind==='stop'||t.kind==='lantern')pin(nameOf(t),(t.x+t.w/2)*T,(t.y+t.h/2)*T,()=>goTo(t),t===now?' now':'');
 if(sv.letter)pin('The presents',10*T,103*T,()=>{const f=find(9,104)||find(8,105);if(f){route=f;goal=null}});
 you=el('div','pin you','You');you.style.left=(P.px+8)/(W*T)*100+'%';you.style.top=(P.py+22)/(H*T)*100+'%';d.append(you);s.append(d);requestAnimationFrame(()=>{const W2=d.clientWidth;for(const b of d.querySelectorAll('.pin')){const m=b.offsetWidth/2+6;b.style.left=Math.max(m,Math.min(W2-m,b.offsetLeft))+'px'}s.scrollTop=you.offsetTop+d.offsetTop-s.clientHeight/2})})}
function how(cb){open(s=>{s.append(el('h2','','How to play'));
 [['Tap anywhere to walk.',c=>{c.drawImage(S.her[3][1],12,9)}],['Tap a building to go in.',c=>{c.drawImage(BC.thai,0,0,82,82,1,1,40,40)}],['Yellow tag = next stop.',c=>{R(c,9,12,24,10,INK);R(c,10,13,22,8,'#f6c75b');tri(c,21,24,6,12,2,'#f6c75b')}],['Find all 8 Dows.',c=>{c.drawImage(DI[0],12,14)}]]
 .forEach(([t,f])=>{const r=el('div','how');r.append(mk(42,42,f),el('div','',t));s.append(r)});
 const r=el('div','row'),b=el('button','btn red','Next');b.onclick=()=>notesPage(cb);s.firstChild.onclick=b.onclick;r.append(b);s.append(r)})}
function notesPage(cb){const n=C.openWhen.length;open(s=>{s.append(el('h2','',n+' notes for you'));
 const r1=el('div','how');r1.append(mk(42,42,c=>{c.drawImage(PR[0][0],2,18);c.drawImage(PR[0][3],22,18);c.drawImage(PR[0][1],12,6)}),el('div','','They\'re the '+n+' presents at the tree. Save each one for when you need it.'));s.append(r1);
 const w=el('div','when');w.append(el('b','','Open when...'));C.openWhen.forEach(q=>w.append(el('span','',q.label)));s.append(w);
 const r=el('div','row'),b=el('button','btn red','Got it');b.onclick=()=>{shut();if(cb)cb()};s.firstChild.onclick=b.onclick;r.append(b);s.append(r)})}
function warp(x,y){busy=true;$('fade').classList.add('on');setTimeout(()=>{P.x=x;P.y=y;P.px=x*T;P.py=y*T;P.mv=0;trail.length=0;where();save();$('fade').classList.remove('on');busy=false},380)}
function use(t){goal=null;route=[];
 if(t.kind==='stop')stop(t.id);
 else if(t.kind==='note'){t.intree?say(['One in the tree.'],()=>openWhen(t.id)):t.behind?say(['You found the hidden one.'],()=>openWhen(t.id)):openWhen(t.id)}
 else if(t.kind==='letter')note(C.letter,null,()=>{if(!sv.letter){sv.letter=1;gate();obj.sort((a,b)=>a.b-b.b);save();say(['The path is open.'])}});
 else if(t.kind==='snow')say(['Open your mail first.']);
 else if(t.kind==='lantern')lantern();
 else if(t.kind==='axo')surprise()}
function act(){if(!$('sheet').hidden||!$('lan').hidden)return;if(!$('say').hidden){next();return}if(busy||P.mv>0)return;const t=near();if(t){const i=D.findIndex(([a,b])=>at(P.x+a,P.y+b)===t);if(i>=0)P.d=i;use(t)}}
/* ---------- lantern scene ---------- */
let L=null;const lc=$('lc'),lx=lc.getContext('2d'),LN=[0,1].map(i=>mk(20,21,c=>paperLantern(c,!!i))),LS=LN.map(l=>mk(10,11,c=>{c.imageSmoothingEnabled=false;c.drawImage(l,0,0,10,11)}));
function lantern(){busy=true;$('fade').classList.add('on');setTimeout(()=>{L={s:0,t:0};$('lan').hidden=false;$('lan').querySelectorAll('button,h2').forEach(b=>b.remove());$('lcap').textContent='Tap the lantern to light it';size();$('fade').classList.remove('on')},350)}
$('lan').onclick=()=>{if(!L)return;if(L.s===0){L.s=1;L.t=0;$('lcap').textContent='Make a wish. Tap to push it onto the water';blip(523);setTimeout(()=>blip(784),120)}else if(L.s===1&&L.t>.5){L.s=2;L.t=0;$('lcap').textContent='Wait for it... watch it drift out';[523,659,784,1046].forEach((f,i)=>setTimeout(()=>blip(f),i*170))}};
function envs(){const me=L,list=[['Lanterns','lanternInvite'],['A picnic','picnicInvite'],['A piano concert','concertInvite']],GAP=2300,FALL=1900;
 sv.inv.l=1;save();$('lcap').textContent='';const later=(f,ms)=>setTimeout(()=>{if(L===me)f()},ms);
 const h=el('h2','lhead','Three invites for you');$('lan').append(h);
 list.forEach(([t,k],i)=>later(()=>{const b=el('button','env');b.append(t,el('small','','Tap to open'));b.style.top=13+i*20+'%';b.onclick=e=>{e.stopPropagation();b.lastChild.textContent='Opened';note(C[k],()=>{$('sheet').hidden=true;busy=true})};$('lan').append(b);later(()=>blip([660,784,988][i]),FALL)},900+i*GAP));
 // the way out only shows once all three have landed and had a moment
 later(()=>{const b=el('button','btn red lback','Back to the tree');b.onclick=e=>{e.stopPropagation();$('lan').hidden=true;L=null;warp(8,105)};$('lan').append(b)},900+2*GAP+FALL+2500)}
const WL=[0,1].map(i=>mk(22,24,c=>waterLantern(c,!!i)));
function drawLan(dt){const c=lx,w=lc.width,h=lc.height,hz=Math.round(h*.38),sh=Math.round(h*.76),t=performance.now()/1000;L.t+=dt;
 if(!L.bg)L.bg=mk(w,h,c=>{c.drawImage(mk(w,hz,x=>sunset(x,w,hz)),0,0);disc(c,w>>1,hz-7,22,'#fff0b0');for(let x=0;x<w;x++){const a=Math.round(13+Math.sin(x/25)*8+Math.sin(x/9)*2);R(c,x,hz-a,1,a,'#8a5480');if(x%5<2)R(c,x,hz-5-(x*7%4),1,5,'#6b4070')}
  ['#d9797c','#c86c7c','#b5607c','#9d5578','#844a72'].forEach((k,i,a)=>{const q=(sh+20-hz)/a.length;R(c,0,hz+i*q|0,w,Math.ceil(q)+1,k)});
  for(let x=0;x<w;x++){const a=Math.round(sh+Math.sin(x/21)*3);R(c,x,a,1,h-a,'#b98a5e');R(c,x,a,1,2,'#e8cfa4');R(c,x,a+34+Math.round(Math.sin(x/13)*3),1,h,'#5a4a3c');if(x%4===0)R(c,x,a+32+Math.round(Math.sin(x/13)*3),1,3,'#5a4a3c')}});
 c.drawImage(L.bg,0,0);
 for(let i=0,y=hz+2;y<sh-3;y+=4+i/5,i++){const q=(y-hz)/(sh-hz),r=26-q*8;R(c,(w>>1)-r+Math.sin(t*1.4+i)*4,y,r*2,1,'#ffd27a');R(c,(i*61+t*4)%w,y+2,8+q*10,1,'rgba(255,220,190,.35)')}
 const float=(x,y,k,lit,a)=>{const kh=k*24/22;c.globalAlpha=a;if(lit){if(y<sh-6)for(let j=0;j<5;j++)R(c,x-k*(.36-j*.05)+Math.sin(t*2+j+x)*1.5,y+2+j*Math.max(2,k*.16),k*(.72-j*.1),Math.max(1,k*.06),'rgba(255,205,110,'+(.75-j*.13)+')');const g=k*2.6;c.globalAlpha=a*.9;c.drawImage(GB,x-g/2,y-kh*.5-g/2,g,g);c.globalAlpha=a}
  const e=(t*.5+x*.01)%1;R(c,x-k*(.55+e*.35),y+1,k*(1.1+e*.7),1,'rgba(255,235,210,'+(.5-e*.5)+')');c.drawImage(WL[lit?1:0],Math.round(x-k/2),Math.round(y-kh+1),Math.round(k),Math.round(kh));c.globalAlpha=1};
 const all=[];for(let i=0;i<15;i++){const q=((i*37)%100)/100,y=hz+8+q*(sh-hz)*.62,near=(y-hz)/(sh-hz);const a=L.s===2?Math.max(0,Math.min(1,(L.t-1-i*.3)/1.2)):0;if(a>0)all.push([(i*71%(w-20))+10+Math.sin(t*.4+i)*3,y+Math.sin(t*1.3+i)*.8,6+near*20,1,a])}
 const p=L.s===2?1-(1-Math.min(1,L.t/11))**2:0,y0=sh+3,y1=hz+16;all.push([w/2+(L.s===2?Math.sin(L.t*.7)*7*p:0),y0+(y1-y0)*p+(L.s?Math.sin(t*1.6)*.8:0),32-22*p,L.s,1]);
 all.sort((a,b)=>a[1]-b[1]).forEach(a=>float(...a));
 const by=sh-26,k=L.s===2&&L.t<.7?-3:0;c.drawImage(fit().him[1][0],w/2-62,by+k,36,48);c.drawImage(fit().her[1][0],w/2+26,by+k,36,48);
 if(L.s===2&&L.t>7.5&&!L.e){L.e=1;envs()}}
/* ---------- draw ---------- */
function size(){const r=view.getBoundingClientRect(),q=$('app').getBoundingClientRect();SC=r.width/195;VW=195;VH=Math.ceil(r.height/SC);cv.width=VW;cv.height=VH;cv.style.width=r.width+'px';cv.style.height=VH*SC+'px';
 const k=Math.ceil(q.height/(q.width/195));for(const c of[lc,$('tc')]){c.width=195;c.height=k;c.style.width=q.width+'px';c.style.height=k*q.width/195+'px'}if(L)L.bg=null}
const flakes=Array.from({length:46},(_,i)=>({x:rnd(i,1)*400,y:rnd(i,2)*600,s:12+rnd(i,3)*22,k:i%4?1:2}));
function world(c,w,h,X,Y,t,pl){
 c.drawImage(ground,X,Y,w,h,0,0,w,h);
 for(const k of DK)if(!sv.ducks[k.i])k.o=k.o||{x:k.x*T-1,y:k.y*T,b:k.y*T+13,im:()=>DI[Math.floor(performance.now()/300)%2]};
 const list=[];for(const o of obj)if(o.y<Y+h&&o.b>Y-4&&o.x<X+w&&o.x>X-90)list.push(o);for(const k of DK)if(!sv.ducks[k.i])list.push(k.o);
 if(pl){const fr=P.mv>0?1+(P.st%2):0;list.push({im:fit().her[P.d][P.mv>8?fr:0],x:P.px-1,y:P.py-9,b:P.py+14.5});
  const fol=(im,n,dy)=>{const a=trail[n],b=trail[n-1]||{x:P.x,y:P.y};if(!a)return;const f=P.mv/T;let x=a.x*T,y=a.y*T;const z=trail[n+1]||a;x-=(a.x-z.x)*P.mv;y-=(a.y-z.y)*P.mv;const d=z===a?P.d:D.findIndex(([i,j])=>i===a.x-z.x&&j===a.y-z.y);list.push({im:im(d<0?P.d:d,P.mv>8?fr:0),x:x-1,y:y+dy,b:y+14})};
  let n=0;if(sv.seen.school)fol((d,f)=>fit().him[d][f],n++,-9);if(dn()===DK.length)fol((d,f)=>DI[f%2],n,1)}
 list.sort((a,b)=>a.b-b.b);for(const o of list)if(o.axo&&!sv.axo){const x=Math.round(o.x-X)+6,y=Math.round(o.y-Y)-15-(Math.floor(performance.now()/300)%2)*2;R(c,x-1,y-1,13,13,INK);R(c,x,y,11,11,'#f08cc0');R(c,x+5,y+2,2,4,'#fff');R(c,x+5,y+7,2,2,'#fff')}
 for(const o of list){const im=typeof o.im==='function'?o.im():o.im;c.drawImage(im,Math.round(o.x-X),Math.round(o.y-Y))}
 for(const o of list)if(o.spark&&!sv.notes[9]){const q=Math.floor(performance.now()/220)%6,x=Math.round(o.x-X),y=Math.round(o.y-Y);[[15,1],[1,4],[17,12]].forEach(([i,j],n)=>{const k=(q+n*2)%6;if(k<3){const r=k===1?3:1;R(c,x+i-r,y+j,r*2+1,1,'#fff6c8');R(c,x+i,y+j-r,1,r*2+1,'#fff6c8')}})}
 for(const o of list){if(o.lamp)c.drawImage(GL,o.x+5-26-X|0,o.y+6-26-Y|0);if(o.tree){for(let i=0;i<16;i++)if((Math.floor(t*2)+i*5)%7<3){const y=28+(i*37%56),q=((y-10)/76)*44;R(c,o.x-X+37+((i*53%100)/100-.5)*q,o.y-Y+y,2,2,'#fff6c8')}c.drawImage(GB,o.x+37-46-X|0,o.y+50-46-Y|0)}if(typeof o.glow==='string')c.drawImage(GB,o.x+41-46-X|0,o.y+66-46-Y|0)}
}
function weather(c,w,h,Y,t){const z=zone((Y+h/2)/T);for(let i=0;i<(z?16:46);i++){const f=flakes[i];if(z===2){const a=Math.sin(t*1.5+i*2);if(a>0)R(c,(f.x+Math.sin(t+i)*9)%w,(f.y+Math.cos(t*.7+i)*9)%h,1,1,'#ffe27a')}else if(z===1)R(c,(f.x+Math.sin(t+i)*10+t*6)%w,(f.y+t*f.s*.8)%h,3,2,['#f0a03c','#c8541f','#f7c766'][i%3]);else R(c,(f.x+Math.sin(t*.8+i)*6+400)%w,(f.y+t*f.s)%h,f.k,f.k,'#fff')}}
let last=0;function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000||0),t=still?1:now/1000;last=now;
 if(sceneOn){const k=(now-sceneOn.t0)/1000;if(claw0)CLAW.t=still?9:(now-claw0)/1000;sceneOn.x.imageSmoothingEnabled=false;drawScene(sceneOn.x,sceneOn.id,still?4:k,fit());return}
 if(!$('sheet').hidden)return;
 if(L){lx.imageSmoothingEnabled=false;drawLan(dt);return}
 if(!running){const c=$('tc').getContext('2d'),w=195,h=c.canvas.height;c.imageSmoothingEnabled=false;const Y=Math.max(12*T,Math.min(H*T-h,103*T-h*.62|0));world(c,w,h,62,Y,t,0);R(c,0,0,w,h,'rgba(22,33,63,.28)');weather(c,w,h,Y,t);return}
 step(dt);label();cx=Math.max(0,Math.min(W*T-VW,P.px+8-VW/2));cy=Math.max(0,Math.min(H*T-VH,P.py+8-VH/2));const X=Math.round(cx),Y=Math.round(cy);
 world(g,VW,VH,X,Y,t,1);
 const n=!busy&&!goal&&!route.length&&near();if(n){const y=Math.round(P.py-Y-24+Math.sin(t*6)),x=Math.round(P.px-X+3);R(g,x-1,y-1,11,13,INK);R(g,x,y,9,11,'#fff8e8');R(g,x+4,y+2,2,4,'#c8443c');R(g,x+4,y+8,2,2,'#c8443c')}
 weather(g,VW,VH,Y,t)}
/* ---------- input ---------- */
$('say').onclick=next;$('next').onclick=go;$('mapb').onclick=()=>$('sheet').hidden?map():shut();$('bagb').onclick=()=>$('sheet').hidden?bag():shut();
cv.onclick=e=>{if(!$('say').hidden){next();return}if(busy)return;const r=cv.getBoundingClientRect(),x=Math.floor(((e.clientX-r.left)/SC+cx)/T),y=Math.floor(((e.clientY-r.top)/SC+cy)/T);let t=at(x,y);
 if(!t&&x>=8&&x<=11&&y>=96&&y<100)t=things.find(q=>q.intree);if(!t)t=things.find(q=>q.kind==='stop'&&x>=q.x&&x<q.x+q.w&&y>=q.y-1&&y<q.y+q.h);
 const fx=((e.clientX-r.left)/SC+cx)/T-.5,fy=((e.clientY-r.top)/SC+cy)/T-.5,dist=(a,b)=>Math.hypot(a-fx,b-fy);
 const k=DK.filter(k=>!sv.ducks[k.i]&&dist(k.x,k.y)<1.6)[0];if(k){const f=find(k.x,k.y);if(f){route=f;goal=null;return}}
 if(!t)t=things.filter(q=>q.kind!=='stop'&&(!q.when||q.when())).map(q=>[q,dist(q.x+(q.w-1)/2,q.y+(q.h-1)/2)]).filter(q=>q[1]<1.3).sort((a,b)=>a[1]-b[1])[0]?.[0];
 if(t){const f=pathTo(t);if(f){route=f;goal=t}return}
 let best=null;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)if(free(x+i,y+j)){const q=dist(x+i,y+j);if((!best||q<best[0])){const f=find(x+i,y+j);if(f)best=[q,f]}}
 if(best){route=best[1];goal=null}};
const KY={ArrowDown:0,ArrowUp:1,ArrowLeft:2,ArrowRight:3,s:0,w:1,a:2,d:3};
addEventListener('keydown',e=>{if(!running)return;const d=KY[e.key];if(d!==undefined){if(!busy)e.preventDefault();if(!held.includes(d))held.push(d)}else if((e.key==='Enter'||e.key===' ')&&(e.target===document.body)){e.preventDefault();act()}else if(e.key==='Escape'&&!$('sheet').hidden)$('sheet').firstChild.click()});
addEventListener('keyup',e=>{const d=KY[e.key];held=held.filter(q=>q!==d)});addEventListener('blur',()=>held=[]);addEventListener('contextmenu',e=>e.preventDefault());
/* ---------- music: an original slow loop ---------- */
let ac=null,mg=null,on=true,nt=0,sx=0;const hz=n=>440*2**((n-69)/12);
function tone(f,at,len,type,v,dst){const o=ac.createOscillator(),q=ac.createGain();o.type=type;o.frequency.value=f;q.gain.setValueAtTime(0,at);q.gain.linearRampToValueAtTime(v,at+.02);q.gain.exponentialRampToValueAtTime(.0008,at+len);o.connect(q).connect(dst);o.start(at);o.stop(at+len+.02)}
const CH=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[55,59,62,65],[53,57,60,64],[52,56,59,62],[57,60,64,67],[55,58,62,65]],ML=[76,0,0,72,74,0,72,0, 71,0,0,67,0,0,0,0, 69,0,72,0,77,0,76,0, 74,0,0,0,71,0,0,0, 76,0,0,79,77,0,76,0, 74,0,0,71,0,0,68,0, 72,0,0,0,76,0,72,0, 70,0,0,0,0,0,0,0];
function tick(){if(!ac||!on||songAt>=0||filmOn||ac.state!=='running')return;if(nt<ac.currentTime)nt=ac.currentTime+.05;while(nt<ac.currentTime+.3){const b=sx>>3&7,k=sx&7,c=CH[b];tone(hz(c[[0,1,2,3,2,1,3,2][k]]),nt,.5,'triangle',.11,mg);if(k===0||k===5)tone(hz(c[0]-12),nt,.7,'triangle',.17,mg);const m=ML[sx&63];if(m)tone(hz(m),nt,.75,'square',.028,mg);sx++;nt+=k%2?.31:.37}}
setInterval(tick,80);
function blip(f){if(ac&&on&&ac.state==='running')tone(f,ac.currentTime,.12,'square',.05,mg)}
function audio(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){} // iPhone: play even when the phone is on silent
 try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(!mg){mg=ac.createGain();mg.gain.value=.7;mg.connect(ac.destination)}ac.resume()}catch(e){}}
$('snd').onclick=()=>{on=!on;if(!on)stopSong();$('snd').textContent=on?'Music':'Muted';if(on)audio()};
document.addEventListener('visibilitychange',()=>{held=[];if(!ac)return;document.hidden?ac.suspend():ac.resume()});
/* ---------- start ---------- */
$('tt').textContent=C.title;$('ts').textContent=C.subtitle;if(sv.letter){$('go').textContent='Keep going';$('over').hidden=false;$('over').onclick=wipe}$('go').blur();
/* ---------- the password ---------- */
function lock(ok){let v='';const s=$('lock'),dots=()=>[...s.querySelectorAll('.dots i')].forEach((d,i)=>d.classList.toggle('on',i<v.length));
 s.replaceChildren(el('h2','','Password?'));const d=el('div','dots');for(let i=0;i<C.codeLength;i++)d.append(el('i'));s.append(d);const k=el('div','keys');
 const hit=async n=>{if(v.length>=C.codeLength)return;blip(440+n*40);v+=n;dots();if(v.length<C.codeLength)return;
  const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('memory-lane:'+v)))].map(b=>b.toString(16).padStart(2,'0')).join('');
  if(h===C.codeHash){sv.open=1;save();[660,880,1100].forEach((f,i)=>setTimeout(()=>blip(f),i*90));setTimeout(()=>{s.hidden=true;ok()},350)}else{blip(160);d.classList.add('no');setTimeout(()=>{v='';dots();d.classList.remove('no')},500)}};
 for(const n of[1,2,3,4,5,6,7,8,9,'',0,'Del']){if(n===''){k.append(el('span'));continue}const b=el('button','',String(n));b.onclick=()=>{if(n==='Del'){v=v.slice(0,-1);dots()}else hit(n)};k.append(b)}
 s.append(k);s.hidden=false;s.onkeydown=null;onkeydown=e=>{if(s.hidden)return;if(/^[0-9]$/.test(e.key))hit(+e.key);else if(e.key==='Backspace'){v=v.slice(0,-1);dots()}}}
$('go').onclick=()=>{audio();sv.open||window.VAULT?enter():lock(enter)};
function enter(){$('fade').classList.add('on');setTimeout(()=>{$('title').hidden=true;running=true;busy=false;count();where();$('fade').classList.remove('on');blip(660);if(!sv.letter)how(()=>say(['You have mail.']))},350)}
addEventListener('resize',size);size();label();requestAnimationFrame(frame);
for(const n of[C.letter,...C.openWhen,C.lanternInvite,C.picnicInvite,C.concertInvite])for(const q of n.pages)asset(q).then(u=>new Image().src=u).catch(()=>{});
window.GAME={things,DK,find,use,P,sv,S,solid,warp,stop,shut,lantern,get L(){return L},free};
}
