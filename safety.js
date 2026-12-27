// Safety Hub, SOS and check-in timer
let SF={name:'',phone:'',blood:'',med:'',due:0};
try{Object.assign(SF,JSON.parse(localStorage.getItem('rvsafe'))||{})}catch(e){}
const keep=()=>{try{localStorage.setItem('rvsafe',JSON.stringify(SF))}catch(e){}};
let loc='';
const msgs=()=>{const t=encodeURIComponent('I need help. Please call me.'+loc),w=document.getElementById('wa'),m=document.getElementById('sms');if(w)w.href='https://wa.me/?text='+t;if(m)m.href='sms:'+SF.phone.replace(/[^0-9+]/g,'')+'?&body='+t};
const ticks=a=>a.map(x=>`<label><input type="checkbox" class="chk"> ${x}</label>`).join('');
const field=(k,l,t='text')=>`<label>${l}<input data-k="${k}" type="${t}" maxlength="80" value="${esc(SF[k])}"></label>`;
const near=q=>link('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+' near me'),q);
const safety=()=>`<h2>Safety Hub</h2>`+card('Emergency contact and medical ID',field('name','Contact name')+field('phone','Contact phone','tel')+field('blood','Your blood group')+field('med','Allergies, conditions, medicines'),(SF.phone?`<a class="btn cta" href="tel:${SF.phone.replace(/[^0-9+]/g,'')}">Call ${esc(SF.name)||'contact'}</a><br>`:'')+'<small>Saved on this phone only. Also set up your phone’s own medical ID and crash alerts.</small>')
+card('Ride check-in timer',SF.due?'Check in by '+new Date(SF.due).toLocaleTimeString():'Set how long until you should be safe.',SF.due?'<button class="cta" data-x="safe">I’m safe</button>':'<button data-x="t60">1 hour</button> <button data-x="t90">90 min</button> <button data-x="t180">3 hours</button>')+'<p><small>Alerts only on this phone while the site is open. Nobody else is notified.</small></p>'
+card('Fit to ride?',ticks(['No alcohol or drugs','Slept well and feel alert','Not unwell or on medicine that causes drowsiness']),'')
+card('Bike and gear check',ticks(['Tyre pressure and tread','Both brakes','Chain, clutch and cables','Lights, horn, indicators, mirrors','Fuel and oil, no leaks','Full-face ISI-marked helmet, strapped','Jacket, gloves, boots, knee guards','Licence, RC, insurance, PUC','First-aid and puncture kit, water','Route and return time shared']),'<p id="ready" role="status">Tick everything before you start.</p>')
+card('Find help nearby',['Hospital','Police station','Fuel station','Puncture repair'].map(near).join(' '),'')
+card('If there’s a crash','<ul><li>Make the area safe and warn traffic.</li><li>Call 112 and follow the operator’s instructions.</li><li>Don’t move the injured person unless there is immediate danger.</li><li>Leave the helmet on unless you can’t check or support breathing.</li><li>Press firmly on heavy bleeding with clean cloth.</li><li>If they aren’t breathing normally, start CPR.</li></ul>','<small>A first-aid course is the best preparation.</small>')
+card('On the road','<ul><li>Keep a two-second gap, more in rain.</li><li>Stagger in groups; single file on bends.</li><li>Brief hand signals, a lead and a sweep.</li><li>Take a break about every 90 minutes.</li><li>Check the weather and avoid riding when exhausted.</li></ul>','');
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-x]');if(!b)return;const x=b.dataset.x;
if(x=='loc'){const n=document.getElementById('locs'),no=()=>n.textContent='Location unavailable. Tell them where you are.';n.textContent='Finding you…';if(navigator.geolocation)navigator.geolocation.getCurrentPosition(p=>{loc=' My location: https://maps.google.com/?q='+p.coords.latitude+','+p.coords.longitude;msgs();n.textContent='Location added. Choose WhatsApp or text.'},no,{timeout:8000});else no();return}
SF.due=x=='safe'?0:Date.now()+x.slice(1)*60000;keep();draw()});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.k){SF[t.dataset.k]=t.value;keep();msgs()}
if(t.className=='chk'){const all=[...document.querySelectorAll('.chk')],n=all.filter(c=>!c.checked).length;document.getElementById('ready').textContent=n?n+' checks left.':'All checks done. Ride safe.'}});
let rang=0;
if(window.setInterval)window.setInterval(()=>{if(SF.due&&Date.now()>SF.due&&rang!=SF.due){rang=SF.due;document.getElementById('sos').open=true;document.getElementById('locs').textContent='Check-in overdue. Are you safe? Mark it in Safety Hub.';if(navigator.vibrate)navigator.vibrate([500,200,500])}},15000);
msgs();
