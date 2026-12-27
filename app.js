// Rendering and event handlers
function draw(){
nav.innerHTML=S.user?Object.keys(V).map(t=>`<button data-t="${t}" aria-pressed="${t==tab}">${t}</button>`).join(''):'';
main.innerHTML=S.user?V[tab]():login();
if(W){W.dispose();W=null}
const el=document.getElementById('w');
if(el&&window.echarts&&echarts.getMap('world')){el.textContent='';W=echarts.init(el);W.setOption({geo:{map:'world',roam:true,itemStyle:{areaColor:'#44444c'}},series:[{type:'scatter',coordinateSystem:'geo',itemStyle:{color:'#f0443c'},data:Object.values(P).map(p=>[p[1],p[0]])}]})}}
document.onclick=e=>{const b=e.target.closest('button');if(!b)return;const{t,a,v}=b.dataset;if(!t&&!a)return;
if(t)tab=t;
if(a=='join')S.joined=S.joined.includes(v)?S.joined.filter(x=>x!=v):[...S.joined,v];
if(a=='see'){dest=v;tab='Explore Routes'}
if(a=='trip'){if(!S.trips.includes(dest))S.trips.push(dest);tab='Find Rides'}
if(a=='drop')S.trips=S.trips.filter(x=>x!=v);
if(a=='out'){S.user=null;mode=DB_URL?'login':'signup';msg=''}
if(a=='mode'){mode=mode=='login'?'signup':'login';msg=''}
save();draw()};
document.onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);msg='';
if(e.target.id=='g'){S.mine.push([esc(f.get('n')),esc(f.get('s')),+f.get('l')]);save();draw();return}
const email=f.get('email').trim(),password=f.get('pw'),err=document.getElementById('err'),b=e.target.querySelector('.cta');
const api=async(path,body)=>{const r=await fetch(DB_URL+'/auth/v1/'+path,{method:'POST',headers:{apikey:DB_KEY,'Content-Type':'application/json'},body:JSON.stringify(body)});const j=await r.json();if(!r.ok)throw j.msg||j.error_description||'Request failed';return j};
const live=DB_URL&&DB_KEY;let u;
if(mode!='login'&&password!==f.get('pw2')){err.textContent='Passwords don’t match. Type the same password twice.';return}
if(mode=='login'){if(!live){err.textContent='Log in works after the database is connected.';return}}
else{const a=Q.map((q,i)=>+f.get('q'+i)),exp=a[0]+a[1],ok=Q.filter((q,i)=>i>1&&a[i]==q[2]).length;u={n:f.get('n').trim(),phone:f.get('phone').trim(),email,l:exp>=3&&ok==3?2:exp>=2&&ok>=2?1:0}}
if(live){b.disabled=true;
try{if(mode=='login'){const j=await api('token?grant_type=password',{email,password}),m=j.user.user_metadata;u={n:String(m.name||'Rider'),phone:String(m.phone||''),email,l:[0,1,2].includes(m.level)?m.level:0,auth:true}}
else{const j=await api('signup',{email,password,data:{name:u.n,phone:u.phone,level:u.l,consent:true}});
if(!j.access_token){S.email=email;save();mode='login';msg='Check your email to confirm your account, then log in.';draw();return}u.auth=true}}
catch(x){b.disabled=false;err.textContent=typeof x=='string'?x:'Couldn’t connect. Try again.';return}}
S.user=u;S.email=email;tab='Home';save();draw()};
document.addEventListener('change',async e=>{const t=e.target;
if(t.id=='dest'){dest=t.value;draw()}
if(t.dataset&&t.dataset.s){S.set[t.dataset.s]=t.checked;save()}
if(t.id!='mapfile'||!t.files[0])return;
try{let d='',n=0;for(const f of JSON.parse(await t.files[0].text()).features){const g=f.geometry||{};for(const l of g.type=='LineString'?[g.coordinates]:g.type=='MultiLineString'?g.coordinates:[]){const p=l.filter((c,i)=>i%4==0||i==l.length-1).map(c=>xy([c[1],c[0]]));if(p.some(([x,y])=>x>=0&&x<=400&&y>=0&&y<=372)){d+='M'+p.map(([x,y])=>x.toFixed(1)+' '+y.toFixed(1)).join('L');n++}}}
if(!n)throw 0;roads=d;note=n+' road segments imported.';try{localStorage.setItem('rvroads',d)}catch(x){note+=' Too large to keep.'}}
catch(x){note='No roads found in that file.'}draw()});
draw();
window.onresize=()=>W&&W.resize();
