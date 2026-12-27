// Saved state and shared helpers
let S={},tab='Home',dest='Coorg',roads='',note='';
try{S=JSON.parse(localStorage.getItem('rh2'))||{};roads=localStorage.getItem('rvroads')||''}catch(e){}
S={user:null,joined:[],trips:[],set:{},mine:[],...S};
let mode='signup',msg='';
if(S.user&&(!S.user.email||(DB_URL&&!S.user.auth)))S.user=null;
const save=()=>{try{localStorage.setItem('rh2',JSON.stringify(S))}catch(e){}};
const esc=s=>String(s).replace(/[<>&"'`]/g,'');
const xy=([a,o])=>[(o-73.8)/4.4*400,(15-a)/4.1*372];
const join=n=>`<button data-a="join" data-v="${n}" aria-pressed="${S.joined.includes(n)}">${S.joined.includes(n)?'Joined ✓':'Join'}</button>`;
const card=(h,p,x='')=>`<div class="card"><h3>${h}</h3><p>${p}</p>${x}</div>`;
const go=(t,l)=>`<button data-t="${t}">${l}</button>`;
const see=n=>`<button data-a="see" data-v="${n}">View route</button>`;
const link=(u,l,c='')=>`<a class="btn ${c}" target="_blank" rel="noopener" href="${u}">${l}</a>`;
const ride=()=>card('Coorg Ride','Sat, 2 Jan · Bengaluru → Coorg<br>12 going <small>(sample)</small>',`<img class="photo" src="assets/coorg.jpg" alt="Hill road"> ${join('Coorg Ride')} ${see('Coorg')}`);
const map=()=>`<svg viewBox="0 0 400 372" role="img" aria-label="Route sketch to ${dest}"><path fill="none" stroke="var(--mute)" stroke-width=".8" d="${roads}"/><polyline fill="none" stroke="var(--red)" stroke-width="3" stroke-dasharray="7 6" points="${[P.Bengaluru,...VIA[dest]||[],P[dest]].map(xy).join(' ')}"/>${Object.entries(P).map(([n,p])=>{const[x,y]=xy(p);return`<circle cx="${x}" cy="${y}" r="${n==dest?8:4}" fill="var(--red)"/><text x="${x>340?x-8:x+8}" y="${y-6}" text-anchor="${x>340?'end':'start'}">${n}</text>`}).join('')}</svg>`;
