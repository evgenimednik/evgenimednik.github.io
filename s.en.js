const R=document.documentElement.dataset.r,EN=true,$=i=>document.getElementById(i),small=matchMedia('(max-width:820px)');
// ролики: код, название, вид, длина. big — крупно в ленте
const F=[
['puhovik','The Jacket Is Taken','Commercial, realism','0:16',1],
['more','The Man Who Locked the Sea','3D cartoon','0:49'],
['zastryalo','The Stuck Ring','Sunlight, pop art','0:28'],
['olivie','Who Invented the Olivier Salad','Puppet-style film','1:13'],
['kuznitsa','KUZNITSA','Commercial, realism','0:48',2],
['gram','One Gram','Sunlight, clay','0:28'],
['samolet','Land the Plane','3D comedy','1:03'],
['gryadka','The Ring in the Carrot Patch','Sunlight, ink drawing','0:27'],
['poezd','The Train That Drinks on the Move','3D cartoon','1:01',1],
['ikra','Caviar in a Sprat Tin','Neon comic','1:12'],
['razmer','How a Ring Changes Size','Sunlight, stickmen','0:28'],
['taiga','40 Years in the Taiga','Hand-drawn drama','1:07'],
['lestnica','Falling Off the Tallest Ladder','3D comedy','1:02'],
['cepochka','The Chain Full of Holes','Sunlight, clay','0:29'],
['flot','A Navy for Soda','Cinematic history','1:29'],
['ryba','The Fish That Wore a Ring','Sunlight, ink drawing','0:30'],
['vedmy','Night Witches','3D cartoon','1:03'],
['teplovoz','Never Switch Off the Engine','3D cartoon','1:03',1],
['lozhki','Grandma’s Spoons','Sunlight, pop art','0:32'],
['medali','Nobel Medals in Acid','3D cartoon','1:02'],
['cunami','The Old Man and the Tsunami','Painted world','0:50'],
['izumrud','The Way of an Emerald','Sunlight, stickmen','0:28'],
['tank','The Doormat Tank','3D cartoon','1:03']].map(([id,t,k,l,big])=>({id,t,k,l,big}));
const nf=id=>F.findIndex(f=>f.id===id),card=(id,big)=>{const i=nf(id),f=F[i];return `<li class="card${big?' big b'+big:''}"><button type="button" data-v="${i}"><figure><img src="${R}p/${id}.jpg" width="480" height="853" alt="" loading="lazy"></figure><strong>${f.t}</strong><span>${f.k}, ${f.l}</span></button></li>`};
document.querySelectorAll('[data-cards]').forEach(u=>u.innerHTML=u.dataset.cards.split(' ').map(i=>card(i)).join(''));
if($('feed')){$('feed').innerHTML=F.map(f=>card(f.id,f.big)).join('')}document.querySelectorAll('.cnt').forEach(e=>e.textContent=F.length);
// меню
$('mb').onclick=()=>$('m').showModal();$('mx').onclick=()=>$('m').close();$('m').onclick=e=>{if(e.target.closest('a'))$('m').close()};
// имя вверху тёмное на светлых блоках
const bar=document.querySelector('.bar'),und=new Set,hid=()=>{const on=[...und];bar.classList.toggle('dk',on.some(e=>e.matches('.day')));bar.classList.toggle('hid',scrollY>50)},bo=new IntersectionObserver(es=>{es.forEach(e=>und[e.isIntersecting?'add':'delete'](e.target));hid()},{rootMargin:'-4% 0px -95% 0px'});document.querySelectorAll('.box,.last').forEach(e=>bo.observe(e));addEventListener('scroll',hid,{passive:true});
// немое видео играет, только пока его видно
const see=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{if(on&&!$('d').open){if(!v.src)v.src=R+'v/'+(small.matches&&v.dataset.m||v.dataset.s);v.play().catch(()=>{})}else v.pause()}),{threshold:.25});
document.querySelectorAll('video[data-s]').forEach(v=>{v.muted=v.loop=v.playsInline=true;if(v.dataset.p)v.poster=R+'p/'+(small.matches&&v.dataset.pm||v.dataset.p);see.observe(v)});
// ворота: ключ поворачивается, створки открываются вместе с прокруткой
if($('gate')){const g=$('gate'),l=g.querySelector('.l'),r=g.querySelector('.r'),key=g.querySelector('.key'),T=$('top');key.innerHTML=Array.from({length:9},(_,i)=>`<img src="${R}p/key.webp" alt="" style="transform:translateZ(${(i-4)*1.6}px);${i>0&&i<8?'filter:brightness(.5)':''}">`).join('');
const c=(x,a,b)=>Math.min(1,Math.max(0,(x-a)/(b-a))),io=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2;let w=0;const go=()=>{w=0;const t=scrollY/innerHeight;if(t>2.2&&g.style.visibility==='hidden')return;const o=c(t,.5,1.4),a=118*o**1.3;key.style.transform=`rotateX(${-180*io(c(t,.03,.5))}deg)`;l.style.transform=`rotateY(${a}deg)`;r.style.transform=`rotateY(${-a}deg)`;g.style.visibility=o<1?'visible':'hidden';$('hello').style.opacity=1-c(t,.08,.4)};
addEventListener('scroll',()=>{if(!w)w=requestAnimationFrame(go)},{passive:true});addEventListener('resize',go);go()}
// черновик и фильм
if($('wipe')){const w=$('wipe'),c=w.querySelector('canvas'),x=c.getContext('2d'),r=w.querySelector('input'),v=document.createElement('video');let k=.5,vis=false,drag=false;v.muted=v.loop=v.playsInline=true;v.preload='none';v.src=R+'v/block.mp4';
const set=n=>{k=Math.min(1,Math.max(0,n));w.style.setProperty('--x',k);r.value=k*100},draw=()=>{if(!vis)return;requestAnimationFrame(draw);if(v.readyState>1){const X=Math.round(540*k);x.drawImage(v,540,0,540,960,0,0,540,960);if(X>0)x.drawImage(v,0,0,X,960,0,0,X,960)}},mv=e=>{const b=w.getBoundingClientRect();set((e.clientX-b.left)/b.width)};
new IntersectionObserver(e=>{const n=e[0].isIntersecting;if(n&&!vis){vis=true;v.play().catch(()=>{});draw()}else if(!n){vis=false;v.pause()}}).observe(w);
w.onpointerdown=e=>{drag=true;w.setPointerCapture(e.pointerId);mv(e)};w.onpointermove=e=>{if(drag)mv(e)};w.onpointerup=w.onpointercancel=()=>drag=false;r.oninput=()=>set(r.value/100)}
// кадры, которые листают пальцем или ползунком: облёт и разборка
const frames=(el,dir,n,def)=>{const c=el.querySelector('canvas'),x=c.getContext('2d'),im=[];let cur=def,ok=false;const put=i=>{cur=i;const q=im[i];if(q&&q.complete&&q.naturalWidth){if(c.width!==q.naturalWidth){c.width=q.naturalWidth;c.height=q.naturalHeight}x.drawImage(q,0,0)}};
const load=()=>{if(ok)return;ok=true;const o=[...Array(n).keys()].sort((a,b)=>(a%8?1:0)-(b%8?1:0));o.unshift(def);let j=0;const nx=()=>{const i=o[j++];if(i===undefined)return;if(im[i])return nx();const q=im[i]=new Image;q.onload=()=>{if(i===cur||!im[cur]?.complete)put(i);nx()};q.onerror=nx;q.src=`${R}k/${dir}/${i+1}.webp`};for(let z=0;z<6;z++)nx()};
new IntersectionObserver((e,ob)=>{if(e[0].isIntersecting){load();ob.disconnect()}},{rootMargin:'500px'}).observe(el);return{put,get cur(){return cur},ready:i=>im[i]?.complete}};
if($('orbit')){const el=$('orbit'),n=90,s=frames(el,small.matches?'krug_m':'krug',n,0),r=$('orbr');let d=null;const to=i=>{i=((Math.round(i)%n)+n)%n;let j=i,z=0;while(!s.ready(j)&&z++<8)j=(j+1)%n;s.put(s.ready(j)?j:i);r.value=i};
el.onpointerdown=e=>{d=[e.clientX,s.cur];el.setPointerCapture(e.pointerId)};el.onpointermove=e=>{if(d)to(d[1]-(e.clientX-d[0])/el.clientWidth*n*.8)};el.onpointerup=el.onpointercancel=()=>d=null;r.oninput=()=>to(+r.value)}
if($('boom')){const s=frames($('boom'),'razbor',40,0),r=$('boomr');r.oninput=()=>s.put(+r.value)}
// переключатели картинок
document.querySelectorAll('.tabs[data-for]').forEach(t=>{const el=$(t.dataset.for);t.onclick=e=>{const b=e.target.closest('button');if(!b)return;t.querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q===b));if(el.tagName==='VIDEO'){el.pause();el.poster='';el.src=`${R}v/st_${b.value}.mp4`;el.play().catch(()=>{})}else el.src=R+b.value}});
// звук по слоям
if($('snd')){const v=$('sv'),b=[...$('snd').querySelectorAll('button[value]')],A=b.map(q=>{const a=new Audio;a.preload='none';a.src=`${R}v/s_${q.value}.m4a`;return a});let on=false;const mute=()=>A.forEach((a,i)=>a.muted=b[i].getAttribute('aria-pressed')!=='true'),stop=()=>{on=false;v.pause();A.forEach(a=>a.pause());$('sp').textContent='Play with sound'};
const start=()=>{on=true;v.currentTime=0;mute();A.forEach(a=>{a.currentTime=0;a.play().catch(()=>{})});v.play();$('sp').textContent='Stop'};v.muted=true;v.src=R+'v/zvuk.mp4';v.onended=()=>{if(on)start()};$('sp').onclick=()=>on?stop():start();b.forEach(q=>q.onclick=()=>{q.setAttribute('aria-pressed',q.getAttribute('aria-pressed')!=='true');mute();if(!on)start()});new IntersectionObserver(e=>{if(!e[0].isIntersecting&&on)stop()}).observe(v)}
// просмотр со звуком
let ci=0;const dv=$('dv'),EV='cepochka cunami flot gram gryadka ikra izumrud kuznitsa lestnica lozhki medali more olivie poezd puhovik razmer ryba samolet taiga tank teplovoz vedmy zastryalo'.split(' ');
const show=i=>{ci=i;const f=F[i],n=F[(i+1)%F.length];dv.innerHTML=EN&&EV.includes(f.id)?`<track kind="subtitles" srclang="en" label="English" default src="${R}v/${f.id}.en.vtt">`:'';dv.poster=`${R}p/${f.id}.jpg`;dv.src=`${R}v/${f.id}.mp4`;if(dv.textTracks[0]&&dv.firstChild)dv.textTracks[0].mode='showing';$('nx').textContent='Next: '+n.t;if(!$('d').open)$('d').showModal();document.querySelectorAll('video[data-s]').forEach(v=>v.pause());dv.play().catch(()=>{})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-v]'),f=e.target.closest('.film');if(b)show(+b.dataset.v);else if(f)show(nf(f.id))});
$('x').onclick=()=>$('d').close();$('nx').onclick=()=>show((ci+1)%F.length);dv.onended=()=>show((ci+1)%F.length);$('d').onclick=e=>{if(e.target.classList.contains('in'))$('d').close()};
$('d').addEventListener('close',()=>{dv.pause();dv.removeAttribute('src');dv.load();document.querySelectorAll('video[data-s]').forEach(v=>{see.unobserve(v);see.observe(v)})});
