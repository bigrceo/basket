/* Live Mag 7 basket from Hyperliquid HIP-3 stock perps (dex "xyz"). Equal weight, no simulated data. */
const API='https://api.hyperliquid.xyz/info';
const MAG7=[['NVDA','Nvidia'],['AAPL','Apple'],['MSFT','Microsoft'],['GOOGL','Alphabet'],['AMZN','Amazon'],['META','Meta'],['TSLA','Tesla']];
const W=1/MAG7.length;
const post=async(b,n=4)=>{for(let i=0;;i++){try{const r=await fetch(API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)});if(!r.ok)throw r.status;return await r.json()}catch(e){if(i>=n)throw e;await new Promise(r=>setTimeout(r,500*(i+1)+Math.random()*400))}}};
const $=id=>document.getElementById(id);
const set=(id,h)=>{const e=$(id);if(e)e.innerHTML=h;return e};
const pct=v=>(v>=0?'+':'')+(v*100).toFixed(2)+'%';
const usd=v=>'$'+v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const big=v=>'$'+(v>=1e9?(v/1e9).toFixed(2)+'B':(v/1e6).toFixed(1)+'M');
const cls=(el,v)=>{if(!el)return;el.classList.toggle('up',v>=0);el.classList.toggle('down',v<0)};
let last={},marqDone=false;
async function quotes(){
  const [meta,ctx]=await post({type:'metaAndAssetCtxs',dex:'xyz'});
  const m={};meta.universe.forEach((u,i)=>m[u.name]=ctx[i]);
  const rows=MAG7.map(([t,n])=>{const c=m['xyz:'+t];const px=+c.markPx;return{t,n,px,ch:px/+c.prevDayPx-1,vol:+c.dayNtlVlm}});
  return{rows,basket:rows.reduce((s,r)=>s+r.ch*W,0),vol:rows.reduce((s,r)=>s+r.vol,0)};
}
function render(d){
  if(window.onBasket)try{window.onBasket(d)}catch(e){}
  cls(set('tickN',pct(d.basket)),d.basket);
  const s=[...d.rows].sort((a,b)=>b.ch-a.ch),best=s[0],worst=s[s.length-1];
  set('proof',`<b>${big(d.vol)}</b> traded on the seven Mag 7 perps in 24h. Best today: <b>${best.t} ${pct(best.ch)}</b>. Read live from Hyperliquid.`);
  cls(set('sBest',pct(best.ch)),best.ch);set('sBestL',`${best.n} (${best.t}), top mover 24h`);
  cls(set('sWorst',pct(worst.ch)),worst.ch);set('sWorstL',`${worst.n} (${worst.t}), laggard 24h`);
  set('sVol',big(d.vol));
  const mx=Math.max(...d.rows.map(r=>Math.abs(r.ch*W)),1e-6);
  if($('rows'))set('rows',d.rows.map(r=>{const c=r.ch*W,f=last[r.t]!==undefined&&last[r.t]!==r.px?' flash':'',col=c>=0?'var(--up)':'var(--down)';
    return `<tr><td><div class="tk"><img src="/logos/${r.t}.svg" alt="" width="26" height="26"><div>${r.t}<br><span>${r.n}</span></div></div></td><td class="r${f}">${usd(r.px)}</td><td class="r ${r.ch>=0?'up':'down'}">${pct(r.ch)}</td><td class="r sz ${c>=0?'up':'down'}" style="--c:${col}"><i style="width:${Math.max(6,Math.abs(c)/mx*100)}%"></i>${pct(c)}</td><td class="r hide-s">${big(r.vol)}</td></tr>`}).join(''));
  d.rows.forEach(r=>last[r.t]=r.px);
  cls(set('tot',pct(d.basket)),d.basket);
  set('upd','LIVE · '+new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'}));
  if($('marq')&&!marqDone){marqDone=true}
  if($('marq')){const one=d.rows.map(r=>`<span><img src="/logos/${r.t}.svg" alt=""><b>${r.t}</b> ${usd(r.px)} <span class="${r.ch>=0?'up':'down'}">${pct(r.ch)}</span></span>`).join('')+`<span><b>Mag 7 basket</b> <span class="${d.basket>=0?'up':'down'}">${pct(d.basket)}</span></span>`;set('marq',one+one)}
}
async function tick(){try{render(await quotes())}catch(e){set('upd','Hyperliquid unreachable, retrying…')}}
const RANGES={'24H':[864e5,'15m'],'7D':[7*864e5,'1h'],'30D':[30*864e5,'4h']};
async function series(range){
  const [span,iv]=RANGES[range];const start=Date.now()-span;
  const all=await Promise.all(MAG7.map(([t])=>post({type:'candleSnapshot',req:{coin:'xyz:'+t,interval:iv,startTime:start}})));
  const maps=all.map(c=>new Map(c.map(k=>[k.t,+k.c])));
  const times=[...maps[0].keys()].filter(t=>maps.every(m=>m.has(t))).sort((a,b)=>a-b);
  const base=maps.map(m=>m.get(times[0]));
  return times.map(t=>({t,v:100*maps.reduce((s,m,i)=>s+W*m.get(t)/base[i],0)}));
}
function draw(cv,pts,axis){
  const dpr=devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;cv.width=w*dpr;cv.height=h*dpr;
  const g=cv.getContext('2d');g.scale(dpr,dpr);
  const css=getComputedStyle(cv);const sig=css.getPropertyValue('--signal').trim()||'#FF5B1F',mut=css.getPropertyValue('--muted-2').trim(),line=css.getPropertyValue('--line-2').trim();
  const R=axis?56:0,B=axis?22:4,vs=pts.map(p=>p.v),lo=Math.min(...vs),hi=Math.max(...vs),pad=(hi-lo)*.12||.5;
  const X=i=>i/(pts.length-1)*(w-R),Y=v=>h-B-(v-lo+pad)/(hi-lo+2*pad)*(h-B-8);
  if(axis){g.font='500 11px "Space Grotesk"';g.fillStyle=mut;g.strokeStyle=line;g.lineWidth=1;
    for(let k=0;k<=3;k++){const v=lo-pad+(hi-lo+2*pad)*k/3,y=Y(v);g.beginPath();g.moveTo(0,y);g.lineTo(w-R,y);g.stroke();g.fillText(v.toFixed(1),w-46,y+4)}}
  if(axis){const y=Y(100);g.setLineDash([4,4]);g.strokeStyle=mut;g.beginPath();g.moveTo(0,y);g.lineTo(w-R,y);g.stroke();g.setLineDash([])}
  const grd=g.createLinearGradient(0,0,0,h);grd.addColorStop(0,sig+'55');grd.addColorStop(1,sig+'00');
  const path=()=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(X(i),Y(p.v)):g.moveTo(X(i),Y(p.v)))};
  path();g.lineTo(X(pts.length-1),h-B);g.lineTo(0,h-B);g.fillStyle=grd;g.fill();
  path();g.strokeStyle=sig;g.lineWidth=2;g.stroke();
  const lp=pts[pts.length-1];g.fillStyle=sig;g.fillRect(X(pts.length-1)-4,Y(lp.v)-4,8,8);
  cv._pts=pts;cv._X=X;cv._Y=Y;cv._R=R;
}
async function chart(range){
  const cv=$('chart');if(!cv)return;
  document.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r===range));
  set('chg','loading…');
  try{const pts=await series(range);draw(cv,pts,true);const r=pts[pts.length-1].v/100-1;cls(set('chg',range+' '+pct(r)),r)}catch(e){set('chg','chart unavailable')}
}
async function mini(){const cv=$('mini');if(!cv)return;try{const pts=await series('24H');draw(cv,pts,false);const r=pts[pts.length-1].v/100-1;cls(set('miniChg',pct(r)),r)}catch(e){set('miniChg','–')}}
let cur='7D';
addEventListener('DOMContentLoaded',()=>{
  tick();setInterval(tick,5000);
  const cv=$('chart');
  addEventListener('resize',()=>{for(const c of [cv,$('mini')])if(c&&c._pts)draw(c,c._pts,c===cv)});
  if(!cv){mini();return}chart(cur).then(mini);
  document.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>chart(cur=b.dataset.r));
  const tip=$('tip');
  cv.onmousemove=e=>{if(!cv._pts)return;const r=cv.getBoundingClientRect(),n=cv._pts.length;const i=Math.max(0,Math.min(n-1,Math.round((e.clientX-r.left)/(r.width-cv._R)*(n-1))));const p=cv._pts[i];
    tip.style.display='block';tip.style.left=Math.min(cv._X(i)+24,r.width-170)+'px';tip.style.top=(cv._Y(p.v)-10)+'px';tip.textContent=new Date(p.t).toLocaleString([], {month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})+' · '+p.v.toFixed(2)};
  cv.onmouseleave=()=>tip.style.display='none';
});
