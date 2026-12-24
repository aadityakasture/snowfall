/* All the pixel art, drawn with small rectangles. */
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(f)f(x);return c};
const R=(c,x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x|0,y|0,w,h)};
const INK='#241c38';
// adds a 1px dark outline around whatever f draws
const outlined=(w,h,f,ink=INK)=>{const a=mk(w,h,f),s=mk(w,h,x=>{x.drawImage(a,0,0);x.globalCompositeOperation='source-in';R(x,0,0,w,h,ink)});
 return mk(w+2,h+2,x=>{for(const[i,j]of[[0,1],[2,1],[1,0],[1,2]])x.drawImage(s,i,j);x.drawImage(a,1,1)})};
const tri=(c,cx,y,h,w0,w1,k)=>{for(let i=0;i<h;i++){const w=Math.round(w0+(w1-w0)*i/(h-1||1));R(c,Math.round(cx-w/2),y+i,w,1,k)}};
const disc=(c,cx,cy,r,k,sq=1)=>{for(let i=-r;i<=r;i++){const w=Math.round(Math.sqrt(r*r-i*i)/sq+.3);R(c,cx-w,cy+i,w*2,1,k)}};

function cup(c,x,y){R(c,x+1,y-3,1,3,'#3f8f5b');R(c,x,y,4,1,'#fff');R(c,x,y+1,4,1,'#c77a2c');R(c,x,y+2,4,4,'#d8b083');R(c,x+1,y+3,1,2,'#8a5526');R(c,x,y+5,4,1,'#8a5526')}
function person(c,o,d,s,hasCup){ // 16x22; d: 0 down 1 up 2 left 3 right
 const side=d>1,L=s===1?1:0,Q=s===2?1:0,vest=o.style==='vest',z=o.style==='jacket'||vest,sl=o.sleeve||o.top,off=o.style==='off',plain=o.style==='plain'||off;
 if(d===2){c.save();c.translate(16,0);c.scale(-1,1)}
 // baggy jeans and shoes
 const leg=(x,up)=>{R(c,x,15,4,5-up,o.jeans);R(c,x+3,16,1,4-up,o.jeans2);const y=20-up;R(c,x,y,4,2,o.shoes);
  if(z&&!o.sneaker){R(c,x+1,y,2,1,o.shoes2);if(side)R(c,x+4,y+1,1,1,o.shoes)}else{R(c,x+1,y,1,1,o.shoes2);R(c,x,y+1,4,1,o.sole);if(side)R(c,x+4,y+1,1,1,o.sole)}};
 leg(4,L);leg(8,Q);
 if(o.long&&d!==1)R(c,side?2:3,3,side?6:10,side?11:12,o.hair);
 // top
 R(c,4,10,8,6,o.top);R(c,4,15,8,1,o.top2);
 R(c,4,3,8,7,o.skin);
 if(d===0){R(c,3,0,10,4,o.hair);R(c,2,1,1,3,o.hair);R(c,13,1,1,3,o.hair);R(c,3,3,2,o.long?6:3,o.hair);R(c,11,3,2,o.long?6:3,o.hair);R(c,5,6,1,2,INK);R(c,10,6,1,2,INK);R(c,5,8,1,1,'#e8877a');R(c,10,8,1,1,'#e8877a');
  if(z){R(c,6,10,4,6,o.shirt);R(c,7,10,2,1,o.skin);R(c,5,10,1,3,o.trim);R(c,10,10,1,3,o.trim);R(c,5,13,1,3,o.top2);R(c,10,13,1,3,o.top2);R(c,4,13,1,1,o.trim);R(c,11,13,1,1,o.trim);if(vest){R(c,4,12,2,1,o.trim);R(c,10,12,2,1,o.trim);R(c,4,14,2,1,o.trim);R(c,10,14,2,1,o.trim);R(c,6,12,1,1,o.mark);R(c,8,12,2,1,o.mark);R(c,7,14,1,1,o.crest)}}
  else if(plain){R(c,6,10,4,1,o.skin);R(c,5,10,1,1,o.trim);R(c,10,10,1,1,o.trim);R(c,6,11,4,1,o.trim)}
  else{R(c,7,10,2,1,o.skin);R(c,5,10,2,1,o.trim);R(c,9,10,2,1,o.trim);R(c,6,11,1,1,o.trim);R(c,9,11,1,1,o.trim);R(c,7,11,1,5,o.top2);R(c,8,12,1,1,o.trim);R(c,8,14,1,1,o.trim)}
  R(c,2,11,2,5,sl);R(c,12,11,2,5,sl);if(!z){R(c,2,15,2,1,o.trim);R(c,12,15,2,1,o.trim)}R(c,2,16,2,1,o.skin);R(c,12,16,2,1,o.skin);if(hasCup)cup(c,11,13)}
 else if(d===1){R(c,2,1,12,8,o.hair);R(c,3,0,10,2,o.hair);if(z){R(c,5,9,6,2,o.trim);R(c,4,12,8,1,o.top2);if(vest)R(c,4,14,8,1,o.trim)}if(o.long)R(c,3,8,10,5,o.hair);R(c,2,11,2,5,sl);R(c,12,11,2,5,sl);if(!z){R(c,2,15,2,1,o.trim);R(c,12,15,2,1,o.trim)}if(hasCup)cup(c,13,13)}
 else{R(c,3,0,9,4,o.hair);R(c,2,2,4,o.long?8:5,o.hair);R(c,10,6,1,2,INK);R(c,9,8,1,1,'#e8877a');
  if(z){R(c,10,10,2,6,o.shirt);R(c,7,10,3,1,o.trim)}else{R(c,9,10,3,1,o.trim);if(!plain)R(c,11,12,1,1,o.trim)}
  R(c,6,11,4,4,sl);R(c,6,11,1,5,o.sleeve?o.sleeve2:o.top2);R(c,7,15,3,1,o.sleeve?o.sleeve2:z?o.top2:o.trim);R(c,10,15,1,1,o.skin);if(hasCup)cup(c,10,12)}
 if(o.tie){if(d===0)R(c,7,11,2,5,o.tie);else if(d>1)R(c,11,11,1,4,o.tie)}
 if(o.hood){if(d===0){R(c,5,10,2,2,o.hood);R(c,9,10,2,2,o.hood)}else R(c,5,9,6,2,o.hood)}
 if(o.skirt){R(c,4,15,8,2,o.skirt);R(c,3,17,10,3,o.skirt);R(c,7,16,1,4,o.top2);R(c,10,17,1,3,o.top2)}
 if(o.dots){for(const[x,y]of[[5,12],[8,11],[10,13],[6,14],[9,15],...(o.skirt?[[4,18],[9,18],[11,17],[6,17]]:[])])if(d===1||d===0||x>6)R(c,x,y,1,1,o.dots)}
 if(o.flower&&d===0){R(c,9,12,2,2,o.flower);R(c,11,12,1,1,'#fff')}
 if(hasCup&&(o.skirt||o.dots))cup(c,d===0?11:d===1?13:10,d===2||d===3?12:13);
 if(off){if(d===0){R(c,4,10,8,2,o.skin);R(c,2,11,2,1,o.skin);R(c,12,11,2,1,o.skin);R(c,3,12,10,2,o.trim);R(c,3,13,10,1,o.top2);R(c,2,10,1,2,o.hair);R(c,3,9,1,4,o.hair);R(c,12,9,1,3,o.hair);if(hasCup)cup(c,11,13)}else if(d>1){R(c,7,10,4,2,o.skin);R(c,7,12,5,1,o.trim);if(hasCup)cup(c,10,12)}}
 if(d===2)c.restore();
}
const sheet=(o,cupOn)=>[0,1,2,3].map(d=>[0,1,2].map(s=>outlined(18,24,c=>{c.translate(1,3);person(c,o,d,s,cupOn)})));

function duckow(c,f){ // 16x14
 R(c,3,6,10,6,'#fff');R(c,2,7,1,3,'#fff');R(c,1,6,2,2,'#fff');R(c,4,7,3,3,'#2e2638');R(c,9,9,3,2,'#2e2638');
 R(c,9,1,5,6,'#fff');R(c,9,1,2,3,'#2e2638');R(c,8,1,1,2,'#f0b8b8');R(c,14,1,1,2,'#f0b8b8');R(c,9,0,1,1,'#d8c08a');R(c,13,0,1,1,'#d8c08a');
 R(c,12,3,1,1,INK);R(c,13,4,3,2,'#f2a03c');R(c,5+f,12,2,1,'#f2a03c');R(c,9-f,12,2,1,'#f2a03c')}
function pine(c,fall){const g=fall?['#a8481f','#d0702a','#f0a03c']:['#173f48','#235a5c','#2f7470'];
 R(c,8,24,4,4,'#4a2f2a');tri(c,10,13,12,8,20,g[0]);tri(c,10,7,11,6,16,g[1]);tri(c,10,1,10,2,12,g[2]);
 if(!fall){tri(c,10,1,4,2,6,'#eef5ff');R(c,3,16,4,1,'#eef5ff');R(c,12,15,4,1,'#eef5ff');R(c,1,23,5,1,'#dbe7f8');R(c,13,23,5,1,'#dbe7f8')}else{R(c,5,15,2,1,'#f7c766');R(c,12,20,2,1,'#f7c766');R(c,10,9,2,1,'#f7c766')}}
function bigTree(c){ // 72x96
 R(c,31,84,10,11,'#5a372c');[[60,26,30,70],[42,26,22,58],[25,24,14,44],[10,20,4,30]].forEach(([y,h,a,b],i)=>{tri(c,36,y,h,a,b,['#174a45','#1d5a50','#256b5b','#2f7d67'][i]);tri(c,36,y+h-3,3,b-6,b,'#0f3637')});
 for(let y=22;y<84;y+=1){const w=((y-10)/76)*50+8,x=36+Math.sin(y/5)*w/2*.8;if(y%2)R(c,x,y,2,1,'#f6d77a')}
 const cols=['#d8443c','#f6c75b','#fff','#a57be0','#e8864a'];for(let i=0;i<34;i++){const y=24+(i*37%58),w=((y-10)/76)*46+4,x=36+((i*53%100)/100-.5)*w;R(c,x,y,3,3,cols[i%5]);R(c,x,y,1,1,'#fff')}
 R(c,34,1,4,10,'#ffe27a');R(c,30,4,12,3,'#ffe27a');R(c,32,7,3,4,'#ffe27a');R(c,37,7,3,4,'#ffe27a');R(c,35,3,2,4,'#fff')}
const PC=[['#c8443c','#f6e3b0'],['#2f7d5b','#fff'],['#e8a33c','#8a3b2a'],['#8d63c4','#f6e3b0'],['#efe2cc','#c8443c']];
function present(c,i,open){const[a,b]=PC[i%5];R(c,1,6,14,9,a);R(c,0,4,16,4,a);R(c,0,7,16,1,'rgba(30,10,40,.25)');R(c,7,4,2,11,b);if(open){R(c,1,3,14,2,'#fff8e8')}else{R(c,3,1,4,3,b);R(c,9,1,4,3,b);R(c,7,2,2,2,b)}}
function pumpkin(c,x,y,s=1){R(c,x+1,y+2,10*s,7*s,'#e07a24');R(c,x,y+4,12*s,4*s,'#e07a24');R(c,x+3*s,y+2,1,7*s,'#b8551a');R(c,x+8*s,y+2,1,7*s,'#b8551a');R(c,x+5*s,y,2,2,'#4f7a35')}
const win=(c,x,y,w=10,h=10)=>{R(c,x-1,y-1,w+2,h+2,'#4a3145');R(c,x,y,w,h,'#ffd87a');R(c,x,y,w,2,'#fff0b0');R(c,x+(w>>1),y,1,h,'#a8693c');R(c,x-2,y+h+1,w+4,2,'#eef5ff')};
const door=(c,x,y,k='#7a3b32')=>{R(c,x-1,y-1,14,19,'#4a3145');R(c,x,y,12,18,k);R(c,x+2,y+2,8,6,'#ffd87a');R(c,x+9,y+10,1,2,'#f6c75b')};
const roof=(c,y,h,k,k2)=>{for(let i=0;i<h;i++){const w=64+Math.round(16*i/h);R(c,40-w/2,y+i,w,1,i%5===4?k2:k)}tri(c,40,y-2,6,60,66,'#f3f8ff');for(let x=10;x<72;x+=9)R(c,x,y+3,5,2+x%3,'#f3f8ff');R(c,0,y+h,80,2,k2)};
const board=(c,x,y,w,h,k='#fff8e8')=>{R(c,x-1,y-1,w+2,h+2,'#4a3145');R(c,x,y,w,h,k)};
// each building is 80 wide x 80 tall, door bottom centre
const BUILD={
 school(c){R(c,4,40,72,40,'#c9b08a');for(let y=43;y<80;y+=4)R(c,4,y,72,1,'#b59a74');roof(c,16,22,'#5a5563','#474250');tri(c,24,20,20,6,40,'#a9503f');tri(c,24,18,4,4,14,'#f3f8ff');R(c,7,40,34,40,'#a9503f');for(let y=43;y<80;y+=5)for(let x=8+(y%2)*3;x<40;x+=8)R(c,x,y,5,1,'#8f3f34');win(c,19,28,10,8);win(c,12,46,24,10);R(c,46,50,28,30,'#4a3145');R(c,47,51,26,29,'#f2ede2');for(let y=57;y<80;y+=6)R(c,47,y,26,1,'#cfc6b4');for(let x=50;x<72;x+=6)R(c,x,53,4,2,'#ffd87a');R(c,60,8,8,14,'#a9503f');R(c,59,6,10,3,'#f3f8ff');door(c,28,62,'#2f4a5a')},
 pancakes(c){R(c,4,36,72,44,'#f2e6d0');R(c,4,72,72,8,'#c9b79c');roof(c,18,18,'#3568a8','#264e86');board(c,24,4,32,24,'#c8443c');[0,1,2].forEach(i=>R(c,30,19-i*4,20,3,i%2?'#e0a050':'#f0bc6c'));R(c,36,8,8,3,'#fff0a8');R(c,46,11,3,8,'#8a4a1e');R(c,28,23,24,2,'#fff');win(c,9,46,16,14);win(c,55,46,16,14);door(c,34,62,'#3568a8')},
 thai(c){R(c,6,40,68,40,'#8a2f35');R(c,6,40,68,3,'#f0b94c');tri(c,40,24,16,48,80,'#b5542a');tri(c,40,36,3,76,80,'#f0b94c');tri(c,40,8,16,8,50,'#c8662f');tri(c,40,22,2,48,50,'#f0b94c');R(c,39,0,2,9,'#f0b94c');tri(c,40,7,4,4,16,'#f3f8ff');R(c,0,33,4,3,'#f0b94c');R(c,76,33,4,3,'#f0b94c');[12,64].forEach(x=>{R(c,x+1,43,1,4,'#f0b94c');R(c,x-1,47,6,7,'#ffb04a');R(c,x,48,3,4,'#ffe59a')});win(c,20,50,8,14);win(c,52,50,8,14);R(c,6,76,68,4,'#5d1f28');door(c,34,62,'#d89a3c')},
 hoco25(c){R(c,3,26,74,54,'#d98a5c');R(c,3,74,74,6,'#b5693f');R(c,0,22,80,6,'#c26a43');R(c,0,20,80,3,'#f3f8ff');R(c,24,10,32,14,'#d98a5c');tri(c,40,5,6,12,32,'#d98a5c');tri(c,40,3,4,8,20,'#f3f8ff');R(c,38,12,4,10,'#3f8a56');R(c,34,14,2,5,'#3f8a56');R(c,34,18,5,2,'#3f8a56');R(c,44,12,2,6,'#3f8a56');R(c,41,16,5,2,'#3f8a56');['#c8443c','#f6c75b','#3f9a7a','#a57be0','#e8864a','#fff'].forEach((k,i)=>{R(c,7+i*12,34+(i%2),8,6,k);R(c,9+i*12,40+(i%2),4,1,k)});R(c,3,33,74,1,'#fff');win(c,9,50,14,14);win(c,57,50,14,14);door(c,34,62,'#2f7a78')},
 georgetown(c){[['#8f3f3a','#2f4a5a',0,18],['#e2d3b4','#3f6a58',27,8],['#5b6f96','#c8443c',54,22]].forEach(([k,a,x,y])=>{const w=26;R(c,x,y,w,80-y,k);R(c,x,y,w,3,'rgba(255,255,255,.35)');R(c,x-0,y-3,w,3,'#f3f8ff');win(c,x+4,y+9,6,10);win(c,x+16,y+9,6,10);R(c,x+1,52,w-2,6,a);for(let i=0;i<4;i++)R(c,x+3+i*6,52,3,6,'#fff8e8');if(x!==27){win(c,x+4,62,18,11)}});door(c,34,62,'#3f6a58');R(c,2,48,6,3,'#fff8e8')},
 prom(c){R(c,3,30,74,50,'#3c3f78');roof(c,12,18,'#2b2d5c','#1f2047');for(let i=0;i<12;i++)R(c,5+i*6,32+(i%3),2,2,['#ffe27a','#fff','#f0a0b8'][i%3]);board(c,29,16,22,16,'#fff8e8');R(c,35,20,4,4,'#d8443c');R(c,41,20,4,4,'#d8443c');R(c,36,23,8,3,'#d8443c');R(c,38,26,4,2,'#d8443c');[8,58].forEach(x=>{win(c,x,42,14,24)});R(c,24,50,3,30,'#e8dcc4');R(c,53,50,3,30,'#e8dcc4');R(c,22,48,36,4,'#e8dcc4');door(c,28,62,'#8d63c4');door(c,40,62,'#8d63c4')},
 ducks(c){R(c,4,34,72,46,'#5fa8a0');R(c,4,74,72,6,'#3f807c');roof(c,18,16,'#e8dcc4','#c4b294');disc(c,38,17,9,'#ffd34e');disc(c,47,8,6,'#ffd34e');R(c,49,6,2,2,INK);R(c,52,8,6,3,'#f2853c');R(c,33,15,8,4,'#f0b52e');[['#c8443c',9],['#fff',14],['#8d63c4',19],['#e8a33c',59],['#3f7ac0',64],['#fff',69]].forEach(([k,x])=>{R(c,x,40,3,3,k);R(c,x+1,43,1,2+x%3,k)});win(c,9,50,16,14);win(c,55,50,16,14);door(c,34,62,'#e8864a')},
 hoco26(c){R(c,4,30,72,50,'#33283a');roof(c,14,16,'#a8342f','#7f2426');board(c,26,4,28,22,'#fff8e8');R(c,31,15,18,4,'#c8443c');R(c,33,19,14,3,'#c8443c');R(c,32,12,16,3,'#f0c070');R(c,38,10,5,3,'#fff');R(c,40,11,2,1,'#ffb04a');R(c,45,6,1,8,'#8a5a3a');R(c,48,6,1,8,'#8a5a3a');[10,64].forEach(x=>{R(c,x,36,8,11,'#d8443c');R(c,x+2,38,4,7,'#ff8a5a');R(c,x,35,8,1,INK)});win(c,9,54,15,11);win(c,56,54,15,11);for(let i=0;i<4;i++)R(c,27+i*7,54,6,9,'#a8342f');door(c,34,62,'#6a4632')},
 sleep(c){R(c,10,38,60,42,'#8fa3cf');R(c,10,74,60,6,'#6d80ae');tri(c,40,18,20,24,72,'#4a5a94');tri(c,40,16,6,20,34,'#f3f8ff');R(c,56,14,7,12,'#8a5a50');R(c,55,12,9,3,'#f3f8ff');disc(c,40,30,4,'#ffe27a');disc(c,42,29,3,'#4a5a94');win(c,16,52,12,11);R(c,16,52,12,11,'#6f86c4');win(c,52,52,12,11);door(c,34,62,'#6d4a7a')},
 taco(c){R(c,12,44,56,36,'#e8dcc4');R(c,16,48,48,14,'#4a3145');R(c,18,50,44,12,'#ffd87a');for(let i=0;i<8;i++){R(c,8+i*8,36,8,10,i%2?'#fff8e8':'#8d63c4');R(c,9+i*8,46,6,2,i%2?'#fff8e8':'#8d63c4')}R(c,8,34,64,3,'#f3f8ff');for(let i=0;i<11;i++){const w=Math.round(Math.sqrt(121-(11-i)**2));R(c,40-w-3,18+i,w*2+6,1,'#f0bc4c')}R(c,28,18,24,3,'#58a04a');R(c,31,17,4,2,'#d8443c');R(c,43,17,4,2,'#d8443c');R(c,27,29,26,2,'#c98a2c');R(c,10,62,60,4,'#a8693c');R(c,12,70,56,10,'#c8443c');R(c,24,56,8,5,'#c8443c');R(c,46,54,4,7,'#8d63c4')},
 music(c){R(c,14,50,52,30,'#8a5a3a');R(c,14,50,52,3,'#b57a4c');R(c,18,58,20,16,'#5d3a2a');['#c8443c','#f6c75b','#3f9a7a','#8d63c4','#fff8e8'].forEach((k,i)=>R(c,20+i*3,55,2,14,k));R(c,42,58,20,16,'#5d3a2a');disc(c,52,66,6,'#ffd87a');disc(c,40,32,17,'#211b2e');disc(c,40,32,13,'#352c48');disc(c,40,32,11,'#211b2e');disc(c,40,32,5,'#e8864a');R(c,39,31,2,2,'#fff');R(c,58,20,2,20,'#d8d8e8');R(c,52,38,7,2,'#d8d8e8')},
 plush(c){R(c,20,20,40,60,'#c8443c');R(c,20,14,40,8,'#f6c75b');R(c,20,12,40,3,'#f3f8ff');R(c,24,26,32,30,'#4a3145');R(c,25,27,30,28,'#a9c6ea');R(c,39,27,2,9,'#ddd');R(c,36,36,2,4,'#ddd');R(c,42,36,2,4,'#ddd');R(c,27,46,8,9,'#e8d8c8');R(c,27,40,2,7,'#e8d8c8');R(c,32,40,2,7,'#e8d8c8');R(c,29,49,1,1,INK);R(c,32,49,1,1,INK);R(c,37,48,8,7,'#a57be0');R(c,46,47,8,8,'#c08a5a');R(c,46,45,2,3,'#c08a5a');R(c,52,45,2,3,'#c08a5a');R(c,24,60,32,4,'#8f2c2c');R(c,28,58,3,4,'#222');disc(c,48,60,2,'#f6c75b');R(c,30,67,20,9,'#4a1a20')},
};
function car(c){ // 52x26 side view, facing right: blue fastback sedan, dark glass and trim, silver wheels
 const B='#2456b8',H='#4f82dc',D='#173c86',K='#1a2236',G='#33486e';
 R(c,3,12,46,8,B);R(c,1,13,50,6,B);R(c,2,11,10,2,B);R(c,38,11,10,2,B);
 [[18,3,15],[15,4,21],[13,5,25],[11,6,28],[9,7,31],[7,8,34],[5,9,37],[4,10,40]].forEach(([x,y,w])=>R(c,x,y,w,1,B));
 R(c,18,3,15,1,K);R(c,16,4,18,1,K);
 [[16,5,20],[14,6,23],[12,7,26],[11,8,28],[10,9,31]].forEach(([x,y,w])=>R(c,x,y,w,1,G));R(c,10,10,32,1,K);R(c,25,5,2,6,K);R(c,29,5,2,1,'#7f97c4');R(c,30,6,2,1,'#7f97c4');R(c,17,6,3,1,'#7f97c4');
 R(c,2,12,48,1,H);R(c,25,11,1,8,D);R(c,39,12,1,6,D);R(c,20,13,4,1,D);R(c,33,13,4,1,D);R(c,3,18,46,1,D);R(c,4,19,44,1,K);
 R(c,47,12,4,2,'#eef6ff');R(c,1,12,3,2,'#e0424a');R(c,49,16,2,1,K);
 [11,41].forEach(x=>{disc(c,x,20,5,'#1c1c28');disc(c,x,20,3,'#c9d0dc');R(c,x-1,17,2,6,'#eef2f8');R(c,x-3,19,6,2,'#eef2f8');R(c,x-1,19,2,2,'#7d879a')})}
function mailbox(c){R(c,6,10,3,12,'#6a4632');R(c,1,2,14,9,'#c8443c');R(c,2,1,12,2,'#c8443c');R(c,1,1,13,2,'#f3f8ff');R(c,3,5,7,4,'#fff8e8');R(c,14,3,2,6,'#f6c75b')}
function snowman(c){disc(c,16,24,8,'#f3f8ff');disc(c,16,12,6,'#f3f8ff');R(c,10,5,12,2,'#2a2636');R(c,12,0,8,5,'#2a2636');R(c,12,4,8,1,'#c8443c');R(c,14,10,1,2,INK);R(c,18,10,1,2,INK);R(c,16,12,4,1,'#f2853c');R(c,10,16,13,2,'#8d63c4');R(c,15,21,2,1,INK);R(c,15,25,2,1,INK);R(c,2,17,6,1,'#6a4632');R(c,24,16,6,1,'#6a4632')}
function lampPost(c){R(c,4,8,2,24,'#2a2f4a');R(c,2,30,6,2,'#2a2f4a');R(c,1,2,8,7,'#2a2f4a');R(c,2,3,6,5,'#ffe59a');R(c,1,0,8,2,'#f3f8ff')}
function paperLantern(c,lit,x=0,y=0){R(c,x+3,y,14,2,lit?'#ffe9a8':'#efe2cc');R(c,x+1,y+2,18,12,lit?'#ffc25a':'#efe2cc');R(c,x+2,y+14,16,5,lit?'#ff9a3c':'#dccbae');R(c,x+4,y+19,12,2,'#8a4a2a');if(lit){R(c,x+6,y+10,8,8,'#fff0b0');R(c,x+8,y+13,4,6,'#fff')}else{R(c,x+6,y+2,1,16,'#d2c0a0');R(c,x+13,y+2,1,16,'#d2c0a0')}}
const SKY=['#4b3a78','#6b4488','#93508c','#bf5f86','#e4777a','#f79468','#ffb45e','#ffd27a'];
function sunset(c,w,h){const n=SKY.length,b=h/n;for(let i=0;i<n;i++){R(c,0,Math.floor(i*b),w,Math.ceil(b)+1,SKY[i]);if(i)for(let x=0;x<w;x+=2){R(c,x,Math.floor(i*b)-1,1,1,SKY[i]);R(c,x+1,Math.floor(i*b)-3,(x%4)?1:0,1,SKY[i])}}}

// a stop can give the two of them their own outfits for that scene (see wear in content.js)
const WORN={};const worn=(id,S)=>{const w=C0().stops[id].wear;return w?WORN[id]||(WORN[id]={her:sheet({...C0().her,...w.her},true),him:sheet({...C0().him,...w.him},false)}):S};const C0=()=>CONTENT;
const CLAW={t:-1};
/* small scenes, 176 x 120 */
function drawScene(c,id,t,S){S=worn(id,S);
 const W=176,bob=Math.floor(t*2)%2,big=(s,x,y)=>c.drawImage(s,x,y,36,48+4),her=(d,x,y,f=0)=>big(S.her[d][f],x,y),him=(d,x,y,f=0)=>big(S.him[d][f],x,y);
 const room=(wall,floor,trim)=>{R(c,0,0,W,78,wall);R(c,0,76,W,4,trim);R(c,0,80,W,40,floor);for(let x=0;x<W;x+=22)R(c,x,80,1,40,'rgba(0,0,0,.12)')};
 const table=(x,y,w,k='#8a5a3a')=>{R(c,x,y,w,6,k);R(c,x,y+6,w,3,'rgba(0,0,0,.3)');R(c,x+5,y+9,5,18,k);R(c,x+w-10,y+9,5,18,k)};
 const steam=(x,y)=>{for(let i=0;i<4;i++){const q=(t*8+i*5)%20;R(c,x+Math.round(Math.sin((q+i)/3)*2),y-q,2,3,'rgba(255,255,255,'+(.7-q/30)+')')}};
 const heart=(x,y,k='#e8506a')=>{R(c,x,y,3,3,k);R(c,x+4,y,3,3,k);R(c,x,y+2,7,2,k);R(c,x+1,y+4,5,1,k);R(c,x+2,y+5,3,1,k);R(c,x+3,y+6,1,1,k)};
 const lights=(y)=>{for(let i=0;i<15;i++){const yy=y+Math.round(Math.sin(i/14*Math.PI*3)**2*7);R(c,i*12+3,yy,3,4,(i+Math.floor(t*2))%3?'#ffe27a':'#fff')}};
 const sheets={
 school(){room('#e3d6bd','#a8794c','#fff8e8');win(c,20,14,30,30);board(c,70,14,40,24,'#2f5a7a');R(c,74,18,8,7,'#6fae8a');R(c,77,24,4,7,'#6fae8a');R(c,88,18,16,7,'#6fae8a');R(c,91,24,6,6,'#6fae8a');R(c,102,30,4,3,'#6fae8a');R(c,146,30,3,50,'#6a4632');tri(c,147,18,13,10,24,'#ffd87a');
  R(c,30,60,106,30,'#6d7fa8');R(c,30,60,106,3,'#8596bc');him(0,44,50);her(0,86,50);R(c,34,84,98,14,'#7d8fb8');R(c,24,68,12,32,'#5f7099');R(c,130,68,12,32,'#5f7099');table(56,102,58);R(c,64,96,18,6,'#fff');R(c,65,97,7,1,'#8a90a8');R(c,65,99,12,1,'#8a90a8');R(c,90,95,16,7,'#c8443c');R(c,90,100,16,2,'#fff');if(t>1.2)heart(79,46-bob*2)},
 pancakes(){room('#dfe9f2','#c98a5c','#3568a8');win(c,18,16,34,34);win(c,122,16,34,34);him(3,24,46);her(2,116,46);table(48,86,80);for(let i=0;i<5;i++)R(c,74,82-i*4,28,3,i%2?'#d8923f':'#f0bc6c');R(c,80,62,16,4,'#fff0a8');R(c,98,66,3,14,'#8a4a1e');R(c,87,52,2,10,'#d05a78');R(c,87,48+bob,2,3,'#ffd34e');R(c,68,85,40,2,'#fff')},
 thai(){room('#8a2f35','#6a3a2a','#f0b94c');[24,64,104,144].forEach((x,i)=>{const y=10+Math.round(Math.sin(t*1.5+i)*1.5);R(c,x+5,0,1,y,'#f0b94c');R(c,x,y,12,14,'#ffb04a');R(c,x+2,y+3,8,8,'#ffe59a')});him(3,24,46);her(2,116,46);table(48,86,80,'#a8693c');[62,98].forEach(x=>{R(c,x,79,18,4,'#fff8e8');R(c,x+3,83,12,3,'#d8cbb0');R(c,x+3,77,12,2,'#e8a33c');steam(x+8,74)});R(c,86,72,4,14,'#fff0b0');R(c,87,68+bob,2,4,'#ffd34e')},
 hoco25(){room('#d98a5c','#8a4a35','#2f7a78');['#c8443c','#f6c75b','#3f9a7a','#a57be0','#e8864a','#fff','#c8443c','#f6c75b'].forEach((k,i)=>{const y=10+Math.round(Math.sin(t*2+i)*1.5);R(c,4+i*22,y,15,12,k);R(c,8+i*22,y+3,3,3,'#d98a5c');R(c,13+i*22,y+3,3,3,'#d98a5c');R(c,7+i*22,y+12,9,2,k)});R(c,0,9,W,1,'#fff');him(3,24,46);her(2,116,46);table(48,86,80,'#6a3a2a');tri(c,74,74,11,8,26,'#f0bc4c');R(c,96,80,16,5,'#3f9a7a');R(c,97,78,14,3,'#c8443c')},
 georgetown(){R(c,0,0,W,120,'#26345f');[0,46,92,138].forEach((x,i)=>{const k=['#8f3f3a','#e2d3b4','#5b6f96','#a9603f'][i],y=[18,8,20,12][i];R(c,x,y,46,80,k);R(c,x,y-3,46,3,'#f3f8ff');win(c,x+7,y+8,10,13);win(c,x+28,y+8,10,13);R(c,x+3,50,40,7,['#2f4a5a','#3f6a58','#c8443c','#8d63c4'][i]);win(c,x+6,61,34,20)});R(c,0,88,W,32,'#9a8f9e');for(let x=0;x<W;x+=16)R(c,x,96,14,1,'#857a8c');const p=Math.min(t*16,50),f=p<50?1+Math.floor(t*6)%2:0;him(p<50?3:0,20+p,58,f);her(p<50?3:0,54+p,58,f);R(c,18+p,86,9,11,'#c8443c');R(c,20+p,83,5,3,'#fff8e8');R(c,88+p,88,8,10,'#f6c75b')},
 prom(){room('#3c3f78','#2b2d5c','#e8dcc4');lights(6);for(let i=0;i<6;i++){const x=[8,16,24,146,154,162][i],y=34+(i%3)*7+Math.round(Math.sin(t+i)*2);disc(c,x,y,5,['#f0a0b8','#fff','#a57be0'][i%3]);R(c,x,y+5,1,30,'#8a8fc0')}him(0,48,52);her(0,92,52);const y=80-bob;board(c,38,y,48,26,'#c49a6a');for(let i=0;i<16;i++){R(c,38+i*3,y+(i%2?0:2),3,2,'#241c38');R(c,38+i*3,y+(i%2?22:24),3,2,'#241c38')}R(c,46,y+7,10,2,'#c8323c');R(c,60,y+7,16,2,'#241c38');R(c,48,y+11,28,3,'#241c38');R(c,46,y+17,14,3,'#c8323c');R(c,63,y+17,14,2,'#241c38');
  board(c,92,y,48,26,'#17171f');R(c,95,y+10,11,13,'#4f8fb8');R(c,95,y+18,11,5,'#23232c');[[96,2,16,'#fff'],[118,2,16,'#9fd0dc'],[110,8,8,'#fff'],[121,8,13,'#3f62b8'],[110,14,10,'#fff'],[123,14,13,'#9fd0dc'],[110,20,9,'#3f62b8'],[122,20,14,'#fff']].forEach(([x,q,w,k])=>R(c,x,y+q,w,3,k))},
 ducks(){room('#cfe6df','#c9a27a','#5fa8a0');him(3,24,46);her(2,116,46,0);if(t>1.5){R(c,124,64,4,2,'#3f9ad0');if(t>2.3)R(c,130,72,5,3,'#e8506a');if(t>3)R(c,122,58,3,2,'#ffd34e')}const r=Math.sin(t*4)>0&&t>1?4:0;R(c,58+r,78,16,2,'#8a5a3a');R(c,74+r,77,4,4,'#e8506a');table(44,90,88,'#efe2cc');[[72,'#f1ecf4','#a9c4e8','#5fa888'],[98,'#a9cfd8','#8fb4de','#6a4a3a']].forEach(([x,k,h,q])=>{R(c,x-6,88,24,2,'#f2701c');disc(c,x+4,82,7,k);R(c,x-4,77,3,3,k);disc(c,x+9,73,4,h);R(c,x+10,71,1,2,INK);R(c,x+13,73,3,2,'#7d8fb8');R(c,x+7,67,4,2,h);[[0,81],[4,79],[6,84],[2,86],[8,81]].forEach(([i,j])=>R(c,x+i,j,1,1,q))});['#e8506a','#3f9ad0','#8d63c4'].forEach((k,i)=>{R(c,50+i*7,85,5,5,'#fff');R(c,50+i*7,84,5,2,k)})},
 hoco26(){room('#33283a','#5a3a30','#a8342f');for(let i=0;i<6;i++)R(c,8+i*28,0,22,16+Math.round(Math.sin(t*2+i)),'#a8342f');[14,150].forEach(x=>{R(c,x,26,12,17,'#d8443c');R(c,x+3,29,6,11,'#ff8a5a')});him(3,24,46);her(2,116,46);table(40,88,96,'#8a5a3a');[58,96].forEach(x=>{R(c,x,76,24,5,'#c8443c');R(c,x+3,81,18,6,'#c8443c');R(c,x+2,73,20,3,'#f0c070');R(c,x+6,71,6,3,'#fff');R(c,x+8,72,2,1,'#ffb04a');R(c,x+15,70,5,4,'#3f7a4a');steam(x+11,68)})},
 pumpkins(){R(c,0,0,W,50,'#f7b867');R(c,0,30,W,20,'#ffd58a');for(let i=0;i<9;i++)tri(c,i*24,28+(i%3)*4,24,6,30,['#a8481f','#d0702a','#c98a2c'][i%3]);R(c,0,50,W,70,'#a8743c');for(let y=56;y<120;y+=12)R(c,0,y,W,2,'#94622f');for(let x=0;x<W;x+=16){R(c,x+4,44,4,16,'#7a5232')}R(c,0,48,W,3,'#7a5232');him(0,54,48);her(0,88,48);[[8,66],[30,84],[134,70],[156,86],[122,100],[14,104],[72,104]].forEach(([x,y])=>pumpkin(c,x,y));pumpkin(c,82,78+bob);for(let i=0;i<8;i++){const y=(t*16+i*19)%120;R(c,(i*29+Math.sin(t+i)*8)%W,y,3,2,['#d0702a','#f7c766','#a8481f'][i%3])}},
 car(){R(c,0,0,W,120,'#22305a');for(let i=0;i<20;i++)R(c,i*37%W,i*23%60,1,1,'#fff');R(c,0,92,W,28,'#4a4a62');for(let x=0;x<W;x+=30)R(c,x,106,16,2,'#f6c75b');c.save();c.translate(10,20);c.scale(3,3);car(c);c.restore();c.save();c.beginPath();c.moveTo(43,50);c.lineTo(58,35);c.lineTo(85,35);c.lineTo(85,50);c.closePath();c.fillStyle='#ffd87a';c.fill();c.clip();R(c,40,30,46,22,'#ffd87a');c.drawImage(S.him[3][0],41,31,24,32);c.drawImage(S.her[2][0],63,31,24,32);c.restore();R(c,59,42+bob,5,1,'#241c38');R(c,64,41+bob,2,3,'#f0a0b8');for(let i=0;i<4;i++)if((Math.floor(t*3)+i)%4===0){const x=34+i*14,y=24-i%2*7;R(c,x,y-2,1,5,'#fff');R(c,x-2,y,5,1,'#fff')}},
 sleep(){room('#3f4c7e','#2f3860','#8fa3cf');board(c,18,14,34,30,'#1c2447');disc(c,38,26,7,'#ffe9a8');disc(c,41,24,6,'#1c2447');R(c,40,66,100,34,'#8a5a3a');R(c,36,52,6,50,'#6a4632');R(c,46,62,28,14,'#fff8e8');R(c,54,55,16,14,CONTENT.her.hair);R(c,58,60,13,11,CONTENT.her.skin);R(c,64,65,4,1,INK);R(c,56,55,16,6,CONTENT.her.hair);const b=Math.sin(t*1.6)>0?1:0;R(c,70,66-b,70,30+b,'#8d63c4');R(c,70,66-b,70,5,'#b493e0');R(c,144,72,14,24,'#1b1b2a');R(c,146,74,10,19,'#8fd0ff');R(c,149,78,4,5,CONTENT.him.hair);R(c,149,81,4,4,CONTENT.him.skin);for(let i=0;i<3;i++){const q=(t*.5+i/3)%1,x=80+q*30,y=52-q*34,s=q<.4?1:2;c.globalAlpha=1-q;R(c,x,y,4*s,s,'#fff');R(c,x+2*s,y+s,s,s,'#fff');R(c,x+s,y+2*s,s,s,'#fff');R(c,x,y+3*s,4*s,s,'#fff');c.globalAlpha=1}},
 taco(){room('#e8dcc4','#a8693c','#8d63c4');c.drawImage(BC.taco,48,4,80,80);him(3,18,58);her(2,122,58);const y=88-bob*2;R(c,64,y+2,48,22,'#fff8e8');R(c,64,y+22,48,3,'#cfc4ae');R(c,66,y+4,44,18,'#8d63c4');
  const e=(rx,ry,k,dy=0)=>{for(let i=-ry;i<=ry;i++){const w=Math.round(rx*Math.sqrt(1-(i/(ry+.5))**2));R(c,88-w,y+12+dy+i,w*2,1,k)}};
  e(20,8,'#b87a2c',1);e(20,8,'#e0a040');e(17,6,'#c8443c');e(16,5,'#f6c75b');[[78,9],[84,14],[92,8],[97,13],[87,9],[80,13]].forEach(([x,q])=>R(c,x,y+q,3,2,'#d8443c'));[[82,11],[94,10],[90,15],[76,12],[99,11]].forEach(([x,q])=>R(c,x,y+q,2,1,'#4f9a4a'));R(c,88,y+5,1,14,'#b87a2c');R(c,69,y+12,38,1,'#b87a2c')},
 music(){room('#4a3145','#2e2036','#e8864a');const x=88,y=46;disc(c,x,y,34,'#17131f');disc(c,x,y,29,'#2b2438');disc(c,x,y,26,'#17131f');disc(c,x,y,20,'#2b2438');disc(c,x,y,18,'#17131f');disc(c,x,y,10,'#e8864a');const a=t*2;R(c,x+Math.cos(a)*24-2,y+Math.sin(a)*24-2,4,4,'#8d84a8');R(c,x+Math.cos(a)*6-1,y+Math.sin(a)*6-1,3,3,'#fff0b0');him(3,10,62,1+Math.floor(t*2)%2);her(2,130,62,1+Math.floor(t*2)%2);for(let i=0;i<3;i++){const q=(t*.4+i/3)%1,xx=[40,130,62][i],yy=60-q*50;c.globalAlpha=1-q;R(c,xx,yy,4,3,'#ffe27a');R(c,xx+3,yy-8,1,9,'#ffe27a');R(c,xx+3,yy-8,4,2,'#ffe27a');c.globalAlpha=1}},
 plush(){room('#a9c6ea','#7a86b4','#c8443c');c.save();c.translate(28,-14);c.scale(1.5,1.5);c.drawImage(BC.plush,0,0);c.restore();
  const bun=(x,y)=>{R(c,x+1,y-10,3,11,'#e8d8c8');R(c,x+9,y-10,3,11,'#e8d8c8');R(c,x+2,y-8,1,7,'#f0b8b8');R(c,x+10,y-8,1,7,'#f0b8b8');R(c,x,y,13,13,'#e8d8c8');R(c,x+3,y+4,2,2,INK);R(c,x+8,y+4,2,2,INK);R(c,x+5,y+7,3,1,'#e8877a');R(c,x+3,y+10,7,3,'#f7ece0')};
  const k=CLAW.t<0?-1:CLAW.t,mv=(a,b,p)=>a+(b-a)*Math.max(0,Math.min(1,p)),gx=66,gy=27;
  c.save();c.beginPath();c.rect(gx,gy,45,42);c.clip();R(c,gx,gy,45,42,'#a9c6ea');R(c,gx+3,gy+2,2,26,'#c6dcf4');
  R(c,96,55,13,14,'#a57be0');R(c,98,59,2,2,INK);R(c,104,59,2,2,INK);R(c,82,57,12,12,'#c08a5a');R(c,82,54,4,4,'#c08a5a');R(c,90,54,4,4,'#c08a5a');R(c,85,61,2,2,INK);R(c,90,61,2,2,INK);
  let x=k<0?88+Math.sin(t*1.6)*13:mv(88,74,k/.8);if(k>2.4)x=mv(74,100,(k-2.4)/.7);const dy=k<.8?0:k<1.6?mv(0,13,(k-.8)/.8):mv(13,0,(k-1.6)/.8),cy=gy+6+dy,held=k>1.6&&k<3.1;
  if(k<=1.6)bun(68,56);else if(k<3.6)bun(x-6,held?cy+10:mv(cy+10,90,(k-3.1)/.4));
  R(c,x,gy,2,cy-gy,'#e4e4ee');R(c,x-5,cy,12,3,'#d0d0de');R(c,x-6,cy+3,2,6,'#d0d0de');R(c,x+6,cy+3,2,6,'#d0d0de');if(held){R(c,x-5,cy+9,2,2,'#d0d0de');R(c,x+5,cy+9,2,2,'#d0d0de')}c.restore();
  her(2,130,60);if(k>3.6){const y=80-Math.abs(Math.sin(t*3))*3;bun(112,y);for(let i=0;i<3;i++){const q=(t*.6+i/3)%1;c.globalAlpha=1-q;heart(108+i*12,62-q*24);c.globalAlpha=1}}}
 };sheets[id]();
}
const BC={};for(const k in BUILD)BC[k]=outlined(80,80,BUILD[k]);

// the square paper kind that floats on water, on a little wooden raft (22x24)
function waterLantern(c,lit){R(c,1,20,20,3,'#7a4a2a');R(c,1,20,20,1,'#a8693c');const p=lit?['#ffb84e','#ffd98a','#fff3c4']:['#efe6d2','#e2d6bc','#f8f2e4'];R(c,3,2,16,18,p[0]);R(c,5,6,12,14,p[1]);if(lit){R(c,8,10,6,10,p[2]);R(c,10,13,2,5,'#fff')}else R(c,10,14,2,6,'#c9b894');R(c,3,2,1,18,'#8a5a34');R(c,18,2,1,18,'#8a5a34');R(c,3,2,16,1,'#8a5a34');R(c,7,7,2,2,'#e0584e');R(c,10,7,2,2,'#e0584e');R(c,7,8,5,2,'#e0584e');R(c,8,10,3,1,'#e0584e');R(c,9,11,1,1,'#e0584e')}

// the pink axolotl who really wants you to tap him (22x24); m: mouth open
function axo(c,m){const P='#f08cc0',D='#d8488f';[[0,4],[0,8],[1,12]].forEach(([x,y])=>{R(c,x,y,5,2,D);R(c,22-x-5,y,5,2,D)});disc(c,11,8,7,P);R(c,4,8,14,m?9:6,P);R(c,6,13,10,8,P);R(c,8,15,6,5,'#fbd3e6');R(c,4,15,2,3,P);R(c,16,15,2,3,P);R(c,6,21,4,2,P);R(c,12,21,4,2,P);
 R(c,6,4,4,4,'#fff');R(c,12,4,4,4,'#fff');R(c,8,5,2,3,INK);R(c,12,5,2,3,INK);if(m){R(c,6,9,10,6,'#c8323c');for(let i=0;i<5;i++){R(c,6+i*2,9,1,2,'#fff');R(c,7+i*2,13,1,2,'#fff')}}else{R(c,6,10,10,2,'#fff');for(let i=0;i<5;i++)R(c,7+i*2,10,1,2,'#d9a0b4')}}
