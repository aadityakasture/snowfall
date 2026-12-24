/* Everything personal is encrypted. It opens with the private link plus the password. */
{
const $=i=>document.getElementById(i),N=5,enc=new TextEncoder(),b64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const store=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){return null}};
const link=(location.hash.match(/^#([\w-]{22})$/)||[])[1]||store('ml-link');if(link)store('ml-link',link);
const salt=enc.encode('memory-lane-salt-2026');
const keyFrom=raw=>crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);
const derive=async code=>{const m=await crypto.subtle.importKey('raw',enc.encode(link+':'+code),'PBKDF2',false,['deriveBits']);return new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},m,256))};
const open=async(key,file)=>{const r=await fetch(file.replace(/^v\//,''));if(!r.ok)throw Error('missing '+file);const d=new Uint8Array(await r.arrayBuffer());return crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(0,12)},key,d.slice(12))};
const script=s=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=s;e.onload=ok;e.onerror=no;document.body.append(e)});
async function start(key){const j=JSON.parse(new TextDecoder().decode(await open(key,'v/main.bin')));const got={};
 window.VAULT=p=>got[p]||(got[p]=open(key,j.files[p][0]).then(b=>URL.createObjectURL(new Blob([b],{type:j.files[p][1]}))).catch(e=>{delete got[p];throw e}));
 const e=document.createElement('script');e.textContent=j.content;document.body.append(e);await script('art.js');await script('game.js');$('lock').hidden=true;
 for(const p of Object.keys(j.files))try{await window.VAULT(p)}catch(e){}}
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
function pad(){const s=$('lock');let v='',busy=false;const h=el('h2','',link?'Password?':'Open the link you were sent');s.replaceChildren(h);s.hidden=false;if(!link)return;
 const d=el('div','dots');for(let i=0;i<N;i++)d.append(el('i'));s.append(d);const dots=()=>[...d.children].forEach((q,i)=>q.classList.toggle('on',i<v.length));
 const hit=async n=>{if(busy||v.length>=N)return;v+=n;dots();if(v.length<N)return;busy=true;h.textContent='Opening...';
  try{const raw=await derive(v),key=await keyFrom(raw);await open(key,'v/check.bin');store('ml-key',btoa(String.fromCharCode(...raw)));await start(key);onkeydown=null}
  catch(e){const wrong=e.name==='OperationError';h.textContent=wrong?'Nope, try again':'No connection, try again';d.classList.add('no');setTimeout(()=>{v='';busy=false;dots();d.classList.remove('no')},600)}};
 const k=el('div','keys');for(const n of[1,2,3,4,5,6,7,8,9,'',0,'Del']){if(n===''){k.append(el('span'));continue}const b=el('button','',String(n));b.onclick=()=>{if(n==='Del'){if(!busy){v=v.slice(0,-1);dots()}}else hit(n)};k.append(b)}s.append(k);
 onkeydown=e=>{if(/^[0-9]$/.test(e.key))hit(+e.key);else if(e.key==='Backspace'&&!busy){v=v.slice(0,-1);dots()}}}
(async()=>{const k=link&&store('ml-key');if(k)try{const key=await keyFrom(b64(k));await open(key,'v/check.bin');await start(key);return}catch(e){}pad()})();
}
