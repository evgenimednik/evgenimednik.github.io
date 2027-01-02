const R=document.documentElement.dataset.r,EN=true,$=i=>document.getElementById(i),small=matchMedia('(max-width:760px)'),touch=matchMedia('(hover:none)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// работы: код, название, ярлык, вид (real реализм, d3 3D-анимация, stick стикмены, ink рисованные), [страница вместо ролика]
const F=[
['scooter','Electric Scooter','Commercial','real'],
['kinder','Kinder Surprise','AI Short Film','d3'],
['olivie','Who Invented the Olivier Salad','AI Short Film','d3'],
['flot','A Navy for Soda','AI Short Film','d3'],
['ikra','Caviar in a Sprat Tin','AI Graphic Novel','ink'],
['taiga','40 Years in the Taiga','AI Animated Drama','ink'],
['shuba','Herring Under a Fur Coat','AI Short Film','d3'],
['golova','Head in the Accelerator','Animated Short Film','stick'],
['izhma','The Man Who Swept an Empty Runway','Animated Short Film','stick'],
['vaucher','A Factory for Two Bottles','Satirical Cartoon','ink'],
['gram','One Gram','Branded Content, Clay','d3'],
['samolet','Land the Plane','Animated Comedy','stick'],
['bts','Blockout to Film','Behind the Scenes of Electric Scooter','real','tricks/'],
['gryadka','The Ring in the Carrot Patch','Branded Content, Ink','ink'],
['more','The Man Who Locked the Sea','Animated Short Film','stick'],
['styles','One Scene, Twelve Styles','AI Concept','d3','tricks/#styles'],
['teplovoz','Never Switch Off the Engine','Animated Short Film','stick'],
['zastryalo','The Stuck Ring','Branded Content, Pop Art','ink'],
['cunami','The Old Man and the Tsunami','Animated Short Film','stick'],
['tank','The Doormat Tank','Animated Short Film','stick'],
['razmer','How a Ring Changes Size','Branded Content','ink'],
['medali','Nobel Medals in Acid','Animated Short Film','stick'],
['poezd','The Train That Drinks on the Move','Animated Short Film','stick'],
['cepochka','The Chain Full of Holes','Branded Content, Clay','d3'],
['vedmy','Night Witches','Animated Short Film','stick'],
['ryba','The Fish That Wore a Ring','Branded Content, Ink','ink'],
['lestnica','Falling Off the Tallest Ladder','Animated Comedy','stick']].map(([id,t,k,g,u])=>({id,t,k,g,u})),
REEL={id:'reel',t:'Showreel 2026',k:'AI Films and Commercials'},Q=F.filter(f=>!f.u);
// сцены из «Электроскутера» в разделе «Реализм»: открывают сам фильм
const SC=[['sc1','Same faces, new place'],['sc2','Product up close'],['sc3','One light, one mood']].map(([id,t])=>({id,t,k:'Scene from Electric Scooter',o:'scooter'}));
const home=R+(EN?'':'ru/'),card=f=>{const in_=`<figure><img src="${R}c/${f.id}.jpg" alt="" loading="lazy"><video data-c="${R}c/${f.id}.mp4" muted loop playsinline preload="none"></video></figure><strong>${f.t}</strong><span>${f.k}</span>`;return `<li class="card" data-g="${f.g}">${f.u?`<a href="${home}${f.u}">${in_}</a>`:`<button type="button" data-v="${f.o||f.id}">${in_}</button>`}</li>`};
const wide=(i,n)=>{const f=F.find(f=>f.id===i),q=small.matches?'_m':'_w';return `<li style="--i:${n}"><button type="button" data-v="${i}"><video data-s="c/${i}${q}.mp4" data-p="c/${i}${q}.jpg" muted loop playsinline preload="none"></video><b>${f.t}<span>${f.k}</span></b></button></li>`};
// жанры идут по кругу: сначала выбранный, за ним остальные
if($('loop')){const J=[['real','Realism','scooter',[['real','']]],['d3','3D animation','kinder',[['d3','']]],['toon','Cartoons','ikra',[['stick','Stickmen'],['ink','Comics and drawings']]]],st=$('loop').dataset.first,a=Math.max(0,J.findIndex(j=>j[0]===st));
$('loop').innerHTML=[0,1,2].map(n=>J[(a+n)%3]).map(([g,t,top,parts],n)=>`<section class="band gen${n||!st?'':' first'}" id="${g}">${n||!st?`<h2>${t}</h2>`:''}<ul class="stack one">${wide(top,0)}</ul>${parts.map(([k,h])=>`${h?`<h3>${h}</h3>`:''}<ul class="grid">${F.filter(f=>f.g===k&&f.id!==top).concat(k==='real'?SC:[]).map(card).join('')}</ul>`).join('')}</section>`).join('')}
document.querySelectorAll('[data-cards]').forEach(u=>{const l=u.dataset.cards;u.innerHTML=(l.split(' ').map(i=>F.find(f=>f.id===i))).map(card).join('')});
// главные работы находят одна на другую. На компьютере в карточке два вертикальных кадра рядом, на телефоне один
document.querySelectorAll('[data-stack]').forEach(u=>u.innerHTML=u.dataset.stack.split(' ').map(wide).join(''));
// круг из двенадцати стилей
if($('ring'))$('ring').firstElementChild.innerHTML='3d comic felt shadow clay ink voxel oil paper game toon lowpoly'.split(' ').map((s,i)=>`<img src="${R}c/st_${s}.jpg" alt="" style="--n:${i}">`).join('');
document.querySelectorAll('.cnt').forEach(e=>e.textContent=F.length);
// карточка оживает под мышью, на телефоне — когда целиком на экране
const live=(c,on)=>{const v=c.querySelector('video');if(on&&!calm){if(!v.src)v.src=v.dataset.c;v.play().then(()=>v.classList.add('on')).catch(()=>{})}else{v.classList.remove('on');v.pause()}};
if(touch){const o=new IntersectionObserver(es=>es.forEach(e=>live(e.target,e.isIntersecting)),{rootMargin:'-22% 0px -22% 0px',threshold:.7});document.querySelectorAll('.card').forEach(c=>o.observe(c))}
else document.querySelectorAll('.card').forEach(c=>{c.onmouseenter=()=>live(c,1);c.onmouseleave=()=>live(c,0);c.onfocusin=()=>live(c,1);c.onfocusout=()=>live(c,0)});
const bar=document.querySelector('.bar'),hv=document.querySelector('.hero video'),sk=[...document.querySelectorAll('.stack:not(.one) li')];let tick=0,shut=false;const run=$('run'),deep=()=>run?run.offsetHeight:0;
const onroll=()=>{tick=0;bar.classList.toggle('on',scrollY>(hv?deep()+innerHeight*.7:40));if(hv){const off=shut||scrollY>deep()+innerHeight*1.05;if(off!==hv.paused&&!calm&&hv.src&&!$('d').open)off?hv.pause():hv.play().catch(()=>{})}
if(!calm)sk.forEach((l,i)=>{const n=sk[i+1];if(!n)return;const a=l.getBoundingClientRect(),k=Math.min(1,Math.max(0,1-(n.getBoundingClientRect().top-a.top-16)/a.height));l.firstElementChild.style.transform=k?`scale(${1-.07*k})`:'';l.style.setProperty('--k',(k*.6).toFixed(3))})};
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(onroll)},{passive:true});addEventListener('resize',onroll);onroll();
if($('ring'))new IntersectionObserver(e=>$('ring').classList.toggle('go',e[0].isIntersecting)).observe($('ring'));
// обновили страницу или вернулись назад: то же место (сам браузер промахивается, потому что карточки собираются скриптом)
if(hv)try{history.scrollRestoration='manual';if(!location.hash&&performance.getEntriesByType('navigation')[0].type!=='navigate')scrollTo({top:+sessionStorage.y||0,behavior:'instant'});addEventListener('pagehide',()=>{try{sessionStorage.y=scrollY}catch{}})}catch{}
// вход: рисованные двери открывает прокрутка. Вниз: ключ входит, поворачивается, бьёт вода, створки распахиваются. Наверх: всё в обратную сторону, двери закрыты
const root=document.documentElement;if(root.classList.contains('d')&&$('gate')){const g=$('gate'),K=$('key'),c=$('gc'),x=c.getContext('2d'),[l,r]=g.querySelectorAll('.leaf'),lock=g.querySelector('.lock>img'),hint=$('gs');let p=-1,used=false,going=false,ready=false,tl=0,hitT=-9,hitK=1,acc=0,P=[],W,H,len=1;
const pic=n=>{const i=new Image;i.src=`${R}p/${n}.webp`;return i},S=['drop0','drop1','foam0','foam1','foam2'].map(pic),need=[pic('gate_l'),pic('gate_r'),pic('key'),lock,...g.querySelectorAll('i img')];
// стержень круглый и не вращается (5 слоёв), крутится только головка (15 слоёв)
const lay=(n,z,cl)=>[...Array(n)].map((_,i)=>`<img src="${R}p/key.webp" alt="" style="transform:translateZ(${((i-(n-1)/2)*z).toFixed(1)}px)${i&&i<n-1?';filter:brightness(.55)':''}${cl}">`).join('');K.innerHTML=`<div>${lay(15,.9,';clip-path:inset(-5% 67.5% -5% -5%)')}</div>${lay(5,1.6,'')}`;const KR=K.firstElementChild,KS=[...K.children].slice(1);
const seg=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a))),io=k=>k*k*(3-2*k),aim=()=>seg(scrollY,0,len),
size=()=>{const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;len=Math.max(1,deep()*.8);c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)},
spit=(n,w)=>{for(acc+=n;acc>=1;acc--){if(P.length>240)continue;const f=Math.random()<.2?2+(Math.random()*3|0):Math.random()*2|0,s=Math.random()<.5?-1:1;P.push({x:W/2+s*Math.random()*W*.03*w,y:H*(.1+.8*Math.random()),vx:s*(80+Math.random()*640)*w,vy:(60-Math.random()*560)*w,z:(f>1?28+Math.random()*70:10+Math.random()*26)*(W<820?.75:1),f,t:0,l:.6+Math.random()*.7,a:Math.random()*6})}};
// путь прокрутки 0…1: до 0,34 ключ входит; 0,38–0,56 поворот; 0,6–1 створки
const draw=now=>{const dt=Math.min(.05,(now-tl)/1000)||.016,to=aim(),was=p;tl=now;
if(p<0||!used)p=to;else{const m=dt*1.5;p+=Math.min(m,Math.max(-m,(to-p)*(1-Math.exp(-dt*11))));if(Math.abs(to-p)<.0006)p=to}
const dp=was<0?0:p-was,v=Math.min(1,Math.abs(dp)/dt*2.5),q=seg(p,0,.34),turn=io(seg(p,.38,.56)),o=seg(p,.6,1),s=.98*(1-q)**1.5,u=.75+s;
if(was>=0&&used){if(was<.34&&p>=.34){hitT=now;hitK=1}if(was>.6&&p<=.6){hitT=now;hitK=2.2;spit(14,.5)}}
const e=(now-hitT)/1000,hit=e<.5?Math.exp(-e*14)*Math.sin(e*70)*hitK:0;
K.style.transform=`translateX(${(-s*100).toFixed(2)}%)`;KR.style.transform=`rotateX(${(-180*turn).toFixed(1)}deg)`;const cp=`inset(-5% ${u<1?((1-u)*100).toFixed(2):-5}% -5% 31.5%)`;for(const i of KS)i.style.clipPath=cp;
const a=116*o**1.4,sh=hit*3+(turn>0&&o<.25?Math.sin(now/15)*(1+3.4*turn)*(1-o*4)*v:0);l.style.transform=`translateX(${sh.toFixed(2)}px) rotateY(${a.toFixed(2)}deg)`;r.style.transform=`translateX(${(sh*.7).toFixed(2)}px) rotateY(${(-a).toFixed(2)}deg)`;l.style.setProperty('--sh',a/150);r.style.setProperty('--sh',a/150);hint.style.opacity=1-seg(p,.03,.12);
// ролик за дверями начинается с первого кадра, когда щель открылась
const no=o<=0;if(no!==shut||was<0){shut=no;if(no){hv.pause();if(hv.readyState)hv.currentTime=0}else hv.play().catch(()=>{})}
if(dp>0){if(o>0&&o<.7)spit(dp*620,.6+o*1.5);else if(turn>0&&!o)spit(dp*230,.3+.5*turn)}
x.clearRect(0,0,W,H);P=P.filter(p=>(p.t+=dt)<p.l&&p.y<H+80);for(const p of P){const e=p.f>1;p.vy+=1300*dt*(e?.35:1);p.x+=p.vx*dt;p.y+=p.vy*dt;const k=p.t/p.l,z=p.z*Math.min(1,k*8)*(e?1+k:1)*(k>.75?(1-k)*4:1);x.save();x.translate(p.x,p.y);x.rotate(e?p.a+p.t:Math.atan2(p.vy,p.vx)+1.57);if(S[p.f].complete&&S[p.f].width)x.drawImage(S[p.f],-z/2,-z/2,z,z);x.restore()}
root.classList.toggle('g',p<.88);g.classList.toggle('by',p>.9);g.classList.toggle('on',p<1||P.length>0);
if(p!==to||P.length||e<.5)requestAnimationFrame(draw);else going=false},
go=()=>{if(ready&&!going){going=true;tl=performance.now();requestAnimationFrame(draw)}};
shut=aim()<.6;size();['wheel','touchstart','pointerdown','keydown'].forEach(e=>addEventListener(e,()=>used=true,{passive:true}));addEventListener('scroll',go,{passive:true});addEventListener('resize',()=>{size();go()});
hint.onclick=()=>{used=true;scrollTo({top:len,behavior:'smooth'})};
Promise.race([Promise.all(need.map(i=>i.decode().catch(()=>{}))),new Promise(f=>setTimeout(f,2500))]).then(()=>{ready=true;go()})}
// соседние полосы темнеют, только когда мышь сама двинулась, а не от прокрутки под ней
const pk=document.querySelector('.pick');if(pk){let m=0;addEventListener('scroll',()=>{m=0;pk.classList.remove('mv')},{passive:true});pk.addEventListener('pointermove',e=>{if((m+=Math.abs(e.movementX)+Math.abs(e.movementY))>6)pk.classList.add('mv')})}
// немое видео играет, только пока его видно
const see=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{if(on&&!$('d').open){if(!v.src)v.src=R+(small.matches&&v.dataset.m||v.dataset.s);if(!calm)v.play().then(()=>{if(v===hv&&shut){v.pause();v.currentTime=0}}).catch(()=>{})}else v.pause()}),{rootMargin:'25% 0px',threshold:0}),bg=document.querySelectorAll('video[data-s]');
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
let cur=null;const dv=$('dv'),EV='cepochka cunami flot golova gram gryadka ikra izhma kinder lestnica medali more olivie poezd razmer ryba samolet shuba taiga tank teplovoz vaucher vedmy zastryalo'.split(' ');
const show=f=>{cur=f;dv.innerHTML=EN&&EV.includes(f.id)?`<track kind="subtitles" srclang="en" label="English" default src="${R}v/${f.id}.en.vtt">`:'';dv.poster=f.id==='reel'?R+(small.matches?'c/hero_m.jpg':'c/reel.jpg'):'';dv.src=`${R}v/${f.id}${f.id==='reel'&&small.matches?'_m':''}.mp4`;if(dv.firstChild)dv.textTracks[0].mode='showing';$('dn').textContent=f.t;$('dk').textContent=f.k;if(!$('d').open)$('d').showModal();bg.forEach(v=>v.pause());dv.play().catch(()=>{})},next=()=>{const o=$('loop')?[...new Set([...$('loop').querySelectorAll('[data-v]')].map(b=>b.dataset.v))].map(i=>F.find(f=>f.id===i)):Q;show(o[(o.indexOf(cur)+1)%o.length])};
document.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b)show(b.dataset.v==='reel'?REEL:F.find(f=>f.id===b.dataset.v))});
$('x').onclick=()=>$('d').close();$('nx').onclick=next;
$('d').addEventListener('close',()=>{dv.pause();dv.removeAttribute('src');dv.load();bg.forEach(v=>{see.unobserve(v);see.observe(v)})});
