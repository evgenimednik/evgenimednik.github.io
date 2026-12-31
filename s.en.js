const R=document.documentElement.dataset.r,EN=true,$=i=>document.getElementById(i),small=matchMedia('(max-width:760px)'),touch=matchMedia('(hover:none)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// работы: код, название, ярлык, раздел, [страница вместо ролика]
const F=[
['scooter','Electric Scooter','Commercial','ad'],
['olivie','Who Invented the Olivier Salad','AI Short Film','film'],
['flot','A Navy for Soda','AI Short Film','film'],
['gram','One Gram','Branded Content, Clay','ad'],
['taiga','40 Years in the Taiga','AI Animated Drama','film'],
['samolet','Land the Plane','Animated Comedy','anim'],
['ikra','Caviar in a Sprat Tin','AI Graphic Novel','film'],
['bts','Blockout to Film','Behind the Scenes of Electric Scooter','bts','tricks/'],
['gryadka','The Ring in the Carrot Patch','Branded Content, Ink','ad'],
['more','The Man Who Locked the Sea','Animated Short Film','anim'],
['styles','One Scene, Twelve Styles','AI Concept','bts','tricks/#styles'],
['teplovoz','Never Switch Off the Engine','Animated Short Film','anim'],
['zastryalo','The Stuck Ring','Branded Content, Pop Art','ad'],
['cunami','The Old Man and the Tsunami','Animated Short Film','anim'],
['tank','The Doormat Tank','Animated Short Film','anim'],
['razmer','How a Ring Changes Size','Branded Content','ad'],
['medali','Nobel Medals in Acid','Animated Short Film','anim'],
['poezd','The Train That Drinks on the Move','Animated Short Film','anim'],
['cepochka','The Chain Full of Holes','Branded Content, Clay','ad'],
['vedmy','Night Witches','Animated Short Film','anim'],
['ryba','The Fish That Wore a Ring','Branded Content, Ink','ad'],
['lestnica','Falling Off the Tallest Ladder','Animated Comedy','anim']].map(([id,t,k,g,u])=>({id,t,k,g,u})),
REEL={id:'reel',t:'Showreel 2026',k:'AI Films and Commercials'},Q=F.filter(f=>!f.u);
const home=R+(EN?'':'ru/'),card=(f,w)=>{const q=w&&!small.matches?'_w':'',in_=`<figure><img src="${R}c/${f.id}${q}.jpg" alt="" loading="lazy"><video data-c="${R}c/${f.id}${q}.mp4" muted loop playsinline preload="none"></video></figure><strong>${f.t}</strong><span>${f.k}</span>`;return `<li class="card${w?' w':''}" data-g="${f.g}">${f.u?`<a href="${home}${f.u}">${in_}</a>`:`<button type="button" data-v="${f.id}">${in_}</button>`}</li>`};
document.querySelectorAll('[data-cards]').forEach(u=>{const l=u.dataset.cards;u.innerHTML=(l==='*'?F:l.split(' ').map(i=>F.find(f=>f.id===i))).map((f,i)=>card(f,l==='*'&&!i)).join('')});
// главные работы: широкие карточки находят одна на другую
document.querySelectorAll('[data-stack]').forEach(u=>u.innerHTML=u.dataset.stack.split(' ').map((i,n)=>{const f=F.find(f=>f.id===i),q=small.matches?'':'_w';return `<li style="--i:${n}"><button type="button" data-v="${i}"><video data-s="c/${i}${q}.mp4" data-p="c/${i}${q}.jpg" muted loop playsinline preload="none"></video><b>${f.t}<span>${f.k}</span></b></button></li>`}).join(''));
// круг из двенадцати стилей
if($('ring'))$('ring').firstElementChild.innerHTML='3d comic felt shadow clay ink voxel oil paper game toon lowpoly'.split(' ').map((s,i)=>`<img src="${R}c/st_${s}.jpg" alt="" style="--n:${i}">`).join('');
document.querySelectorAll('.cnt').forEach(e=>e.textContent=F.length);
// карточка оживает под мышью, на телефоне — когда целиком на экране
const live=(c,on)=>{const v=c.querySelector('video');if(on&&!calm){if(!v.src)v.src=v.dataset.c;v.play().then(()=>v.classList.add('on')).catch(()=>{})}else{v.classList.remove('on');v.pause()}};
if(touch){const o=new IntersectionObserver(es=>es.forEach(e=>live(e.target,e.isIntersecting)),{rootMargin:'-22% 0px -22% 0px',threshold:.7});document.querySelectorAll('.card').forEach(c=>o.observe(c))}
else document.querySelectorAll('.card').forEach(c=>{c.onmouseenter=()=>live(c,1);c.onmouseleave=()=>live(c,0);c.onfocusin=()=>live(c,1);c.onfocusout=()=>live(c,0)});
if($('flt'))$('flt').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('flt').querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q===b));document.querySelectorAll('.card').forEach(c=>c.hidden=b.value&&c.dataset.g!==b.value)};
const bar=document.querySelector('.bar'),hv=document.querySelector('.hero video'),sk=[...document.querySelectorAll('.stack li')];let tick=0;
const onroll=()=>{tick=0;bar.classList.toggle('on',scrollY>(hv?innerHeight*.7:40));if(hv){const off=scrollY>innerHeight*1.05;if(off!==hv.paused&&!calm&&hv.src&&!$('d').open)off?hv.pause():hv.play().catch(()=>{})}
if(!calm)sk.forEach((l,i)=>{const n=sk[i+1];if(!n)return;const a=l.getBoundingClientRect(),k=Math.min(1,Math.max(0,1-(n.getBoundingClientRect().top-a.top-16)/a.height));l.firstElementChild.style.transform=k?`scale(${1-.07*k})`:'';l.style.setProperty('--k',(k*.6).toFixed(3))})};
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(onroll)},{passive:true});addEventListener('resize',onroll);onroll();
if($('ring'))new IntersectionObserver(e=>$('ring').classList.toggle('go',e[0].isIntersecting)).observe($('ring'));
// немое видео играет, только пока его видно
const see=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{if(on&&!$('d').open){if(!v.src)v.src=R+(small.matches&&v.dataset.m||v.dataset.s);if(!calm)v.play().catch(()=>{})}else v.pause()}),{rootMargin:'25% 0px',threshold:0}),bg=document.querySelectorAll('video[data-s]');
bg.forEach(v=>{v.muted=true;if(v.dataset.p)v.poster=R+(small.matches&&v.dataset.pm||v.dataset.p);see.observe(v)});
// черновик и фильм
if($('wipe')){const w=$('wipe'),c=w.querySelector('canvas'),x=c.getContext('2d'),r=w.querySelector('input'),v=document.createElement('video');let k=.5,vis=false,drag=false;v.muted=v.loop=v.playsInline=true;v.preload='none';v.src=R+'v/block.mp4';
const set=n=>{k=Math.min(1,Math.max(0,n));w.style.setProperty('--x',k);r.value=k*100},draw=()=>{if(!vis)return;requestAnimationFrame(draw);if(v.readyState>1){const X=Math.round(540*k);x.drawImage(v,540,0,540,960,0,0,540,960);if(X>0)x.drawImage(v,0,0,X,960,0,0,X,960)}},mv=e=>{const b=w.getBoundingClientRect();set((e.clientX-b.left)/b.width)};
new IntersectionObserver(e=>{const n=e[0].isIntersecting;if(n&&!vis){vis=true;v.play().catch(()=>{});draw()}else if(!n){vis=false;v.pause()}}).observe(w);
w.onpointerdown=e=>{drag=true;w.setPointerCapture(e.pointerId);mv(e)};w.onpointermove=e=>{if(drag)mv(e)};w.onpointerup=w.onpointercancel=()=>drag=false;r.oninput=()=>set(r.value/100)}
// кадры, которые листают пальцем или ползунком
const frames=(el,dir,n,def)=>{const c=el.querySelector('canvas'),x=c.getContext('2d'),im=[];let cur=def,ok=false;const put=i=>{cur=i;const q=im[i];if(q&&q.complete&&q.naturalWidth){if(c.width!==q.naturalWidth){c.width=q.naturalWidth;c.height=q.naturalHeight}x.drawImage(q,0,0)}};
const load=()=>{if(ok)return;ok=true;const o=[...Array(n).keys()].sort((a,b)=>(a%8?1:0)-(b%8?1:0));o.unshift(def);let j=0;const nx=()=>{const i=o[j++];if(i===undefined)return;if(im[i])return nx();const q=im[i]=new Image;q.onload=()=>{if(i===cur||!im[cur]?.complete)put(i);nx()};q.onerror=nx;q.src=`${R}k/${dir}/${i+1}.webp`};for(let z=0;z<6;z++)nx()};
new IntersectionObserver((e,ob)=>{if(e[0].isIntersecting){load();ob.disconnect()}},{rootMargin:'500px'}).observe(el);return{put,get cur(){return cur},ready:i=>im[i]?.complete}};
if($('orbit')){const el=$('orbit'),n=90,s=frames(el,small.matches?'krug_m':'krug',n,0),r=$('orbr');let d=null;const to=i=>{i=((Math.round(i)%n)+n)%n;let j=i,z=0;while(!s.ready(j)&&z++<8)j=(j+1)%n;s.put(s.ready(j)?j:i);r.value=i};
el.onpointerdown=e=>{d=[e.clientX,s.cur];el.setPointerCapture(e.pointerId)};el.onpointermove=e=>{if(d)to(d[1]-(e.clientX-d[0])/el.clientWidth*n*.8)};el.onpointerup=el.onpointercancel=()=>d=null;r.oninput=()=>to(+r.value)}
if($('boom')){const s=frames($('boom'),'razbor',40,0),r=$('boomr');r.oninput=()=>s.put(+r.value)}
document.querySelectorAll('.tabs[data-for]').forEach(t=>{const el=$(t.dataset.for);t.onclick=e=>{const b=e.target.closest('button');if(!b)return;t.querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q===b));if(el.tagName==='VIDEO'){el.pause();el.poster='';el.src=`${R}v/st_${b.value}.mp4`;el.play().catch(()=>{})}else el.src=R+b.value}});
// звук по слоям
if($('snd')){const v=$('sv'),b=[...$('snd').querySelectorAll('button[value]')],A=b.map(q=>{const a=new Audio;a.preload='none';a.src=`${R}v/s_${q.value}.m4a`;return a});let on=false;const mute=()=>A.forEach((a,i)=>a.muted=b[i].getAttribute('aria-pressed')!=='true'),stop=()=>{on=false;v.pause();A.forEach(a=>a.pause());$('sp').textContent='Play with sound'};
const start=()=>{on=true;v.currentTime=0;mute();A.forEach(a=>{a.currentTime=0;a.play().catch(()=>{})});v.play();$('sp').textContent='Stop'};v.muted=true;v.src=R+'v/zvuk.mp4';v.onended=()=>{if(on)start()};$('sp').onclick=()=>on?stop():start();b.forEach(q=>q.onclick=()=>{q.setAttribute('aria-pressed',q.getAttribute('aria-pressed')!=='true');mute();if(!on)start()});new IntersectionObserver(e=>{if(!e[0].isIntersecting&&on)stop()}).observe(v)}
// просмотр со звуком
let cur=null;const dv=$('dv'),EV='cepochka cunami flot gram gryadka ikra lestnica medali more olivie poezd razmer ryba samolet taiga tank teplovoz vedmy zastryalo'.split(' ');
const show=f=>{cur=f;dv.innerHTML=EN&&EV.includes(f.id)?`<track kind="subtitles" srclang="en" label="English" default src="${R}v/${f.id}.en.vtt">`:'';dv.poster=f.id==='reel'?R+'c/hero_w.jpg':'';dv.src=`${R}v/${f.id}.mp4`;if(dv.firstChild)dv.textTracks[0].mode='showing';$('dn').textContent=f.t;$('dk').textContent=f.k;if(!$('d').open)$('d').showModal();bg.forEach(v=>v.pause());dv.play().catch(()=>{})},next=()=>show(Q[(Q.indexOf(cur)+1)%Q.length]);
document.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b)show(b.dataset.v==='reel'?REEL:F.find(f=>f.id===b.dataset.v))});
$('x').onclick=()=>$('d').close();$('nx').onclick=next;
$('d').addEventListener('close',()=>{dv.pause();dv.removeAttribute('src');dv.load();bg.forEach(v=>{see.unobserve(v);see.observe(v)})});
