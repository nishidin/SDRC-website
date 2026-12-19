{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* menu */
const mb=$('.menu'),nav=$('#nav');
mb.onclick=()=>mb.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded',false)};

/* hero: three repairs, then night falls and the village lights up */
const hero=$('#top'),scene=$('#scene'),say=$('#say'),done=new Set();
$$('.win').forEach(w=>{w.setAttribute('fill','#24595a');w.style.transition='fill .5s'});
const act={panel(){$('#dust').style.opacity=0},wire(){$('#loose').setAttribute('d','M1262 446Q1262 464 1242 463H1214')},batt(){$('#lvl').style.transform='scaleY(1)'}};
const left={panel:'the panel is still covered in dust',wire:'the wire is still hanging loose',batt:'the battery is flat'};
function repair(k){
  if(done.has(k))return;done.add(k);act[k]();$('#h-'+k).classList.add('fixed');$('#h-'+k).removeAttribute('tabindex');
  const b=$('#b-'+k);b.disabled=true;b.textContent={panel:'Panel wiped',wire:'Wire joined',batt:'Battery swapped'}[k];
  const r=Object.keys(left).filter(x=>!done.has(x));
  if(r.length)say.textContent='Good. Now '+r.map(x=>left[x]).join(', and ')+'.';else night();
}
const dayFill=new Map($$('#scene [data-n]').map(e=>[e,e.getAttribute('fill')]));
function night(){
  hero.style.background='#0c2b4f';dayFill.forEach((v,e)=>e.setAttribute('fill',e.dataset.n));
  $('#sunc').style.transform='translateY(440px)';$('#moon').style.transform='none';$('#stars').style.cssText='opacity:.9;transition:opacity 2s 1s';$('#boat').style.transform='translateX(150px)';
  $$('.win').forEach((w,i)=>setTimeout(()=>w.setAttribute('fill','#ffc31f'),calm?0:900+i*190));$('.lamp').setAttribute('fill','#fff');
  hero.querySelector('h1').classList.add('night');$$('.qbl,.tag').forEach(e=>e.classList.add('night'));
  say.innerHTML='The lights are back. Three small repairs did it, and someone local could be paid to make them. <a href="#field-notes">See what happened on Sagar</a>';
}
for(const k in act){$('#b-'+k).onclick=()=>repair(k);const h=$('#h-'+k);h.onclick=()=>repair(k);h.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();repair(k)}}}
const fit=()=>{const m=innerWidth<=1080&&!(innerWidth>=700&&innerWidth>innerHeight);scene.setAttribute('viewBox',m?'760 184 680 556':'0 0 1440 800');scene.setAttribute('preserveAspectRatio',m?'xMidYMid meet':'xMaxYMax slice')};fit();addEventListener('resize',fit);

/* button groups */
const group=(el,items,fn,first=0)=>{el.innerHTML=items.map(t=>`<button aria-pressed="false">${t}</button>`).join('');const b=[...el.children];const go=i=>{b.forEach((x,j)=>x.setAttribute('aria-pressed',i===j));fn(i)};b.forEach((x,i)=>x.onclick=()=>go(i));go(first);return go};

/* Sagar years */
const Y=[['1994',0,0,'The state renewable energy agency starts installing solar power plants in this remote part of the delta, among the earliest in the country.'],
['1996',1,1,'The first plant opens at Kamalpur, under Rudranagar Gram Panchayat. Its peak capacity is 26 kW.'],
['2006',10,10,'Up to ten plants have been built on the island in a decade.'],
['2012',10,10,'A state coastal project begins the hard job of carrying grid power across the river on transmission towers.'],
['After the grid',0,10,'The solar plants are disconnected, with ageing storage cells given as the reason. Nobody is left with the job of looking after them.'],
['2022',0,10,'SDRC finds unmaintained systems across the area, and women who want to train as the people who repair them. The work is still in progress.']];
const pv=[...$('#pv').children];
group($('#yrs'),Y.map(y=>y[0]),i=>{$('#ytx').textContent=Y[i][3];pv.forEach((p,j)=>p.setAttribute('class',j<Y[i][1]?'on':j<Y[i][2]?'':'none'))},2);

/* 100 workers */
const J=[['Rooftop solar, India',11,'in every 100 people working in India’s rooftop solar sector are women.'],['Design jobs',18,'in every 100 people in design and pre-construction at rooftop solar companies are women.'],['Office jobs',34,'in every 100 people in the corporate side of rooftop solar are women. On rooftops, doing installation and maintenance, the share is lower.'],['Renewables, worldwide',32,'in every 100 people working in renewable energy worldwide are women.']];
const jc=$('#jc');jc.innerHTML='<i></i>'.repeat(100);const order=[...Array(100).keys()].map(i=>(i*37+11)%100);
group($('#jb'),J.map(j=>j[0]),i=>{$('#jn').textContent=J[i][1];$('#jt').textContent=J[i][2];order.forEach((c,r)=>{const e=jc.children[c];e.style.transitionDelay=r*4+'ms';e.className=r<J[i][1]?'w':''})});

/* 55 women */
const Q=[['How old are you?','Half are between 26 and 35. One in ten is under 25.',[['Below 25',10],['26 to 35',49],['36 to 45',34],['Above 45',7]]],
['How far did you study?','As many left school at class VIII as finished class 12.',[['Class VIII',39],['Class 10',10],['Class 12',39],['College',7],['Postgraduate or professional',5]]],
['What do you earn in a month?','65% earn between ₹2,000 and ₹5,000 a month.',[['₹2,000 to 5,000',65],['₹5,000 to 10,000',25],['₹10,000 and above',10]]],
['Who earns the most at home?','One in five is the main earner in her own family.',[['She does',20],['Husband',45],['Parents, in-laws or children',33],['Someone else',2]]],
['Where did the first money come from?','60% began with philanthropic funds. Only 7% used their own.',[['Philanthropic funds',60],['Loans',33],['Own capital',7]]],
['How is the business set up?','40% run a business that is not registered. 13% belong to a co-operative.',[['Unregistered',40],['Proprietorship',37],['Co-operative',13],['Private limited',10]]]];
const box=$('#dots');for(let i=0;i<55;i++)box.append(document.createElement('i'));const D=$$('#dots i');let cur=0;
const share=g=>{const r=g.map(x=>x[1]*.55),n=r.map(Math.floor);let k=55-n.reduce((a,b)=>a+b);r.map((v,i)=>[v-n[i],i]).sort((a,b)=>b[0]-a[0]).slice(0,k).forEach(x=>n[x[1]]++);return n};
function sort(){
  if(!box.clientWidth)return cable();
  const g=Q[cur][2],n=share(g),W=box.clientWidth,s=Math.max(20,Math.min(34,W/19)),gap=s*.26,per=Math.floor((W+gap)/(s+gap));let y=0,d=0;
  box.querySelectorAll('div').forEach(e=>e.remove());
  g.forEach(([l,p],k)=>{const t=document.createElement('div');t.style.top=y+'px';t.innerHTML=`<b>${p}%</b><span>${l}</span>`;box.append(t);y+=42;
    for(let i=0;i<n[k];i++,d++){const e=D[d];e.style.width=e.style.height=s+'px';e.style.transitionDelay=d*7+'ms';e.style.transform=`translate(${(i%per)*(s+gap)}px,${y+Math.floor(i/per)*(s+gap)}px)`}
    y+=Math.ceil(n[k]/per)*(s+gap)+24});
  box.style.height=y+'px';cable();
}
function cable(){}
group($('#qs'),Q.map(q=>q[0]),i=>{cur=i;$('#ans').textContent=Q[i][1];sort()});

/* map */
const PL={sagar:['Sagar Island','sagar2','South 24 Parganas. India’s early solar plants were built here and then shut down. Women trainees are learning to bring rooftop systems back.','A woman holding a solar panel on a rooftop in Sagar'],
dantan:['Dantan','wires','Women from 40 villages in the Dantan, Gopiballavpur and Kesiary blocks, trained as solar technicians. We studied the business with them, from lanterns and home systems to street lights.','Two women wiring a solar product at a workbench in Dantan'],
kolkata:['Kolkata','signing','Our base. Workshops and consultations bring village entrepreneurs into the same room as chambers of commerce, universities and government.','A woman signing in at the 2023 consultation in Kolkata'],
maslandapur:['Maslandapur','masl2','North 24 Parganas. We have known this cluster since before the pandemic. After three years of mentoring it completed training in 2025 to launch as a solar co-operative.','A solar technology workshop with women in Maslandapur'],
bolpur:['Bolpur','e4circle','Birbhum. Santhal and Munda craftswomen whose livelihood depends on handicrafts. They trusted the craft work first, and are now weighing up solar.','Women seated in a circle at a training session near Bolpur'],
purulia:['Purulia','e4women','Postgraduate students, many of them the first in their families to study, heard from a sabai grass weaver who now exports her work. Photograph from the E4 training.','Young women going through training notes']};
const pls=$$('.pl'),pb=$('#place');
const go=k=>{const p=PL[k];pls.forEach(e=>e.classList.toggle('on',e.dataset.k===k));pb.innerHTML=`<img src="img/${p[1]}.jpg" alt="${p[3]}"><h3>${p[0]}</h3><p class="lead">${p[2]}</p>`};
pls.forEach(e=>{e.onclick=()=>go(e.dataset.k);e.onkeydown=v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();go(e.dataset.k)}}});go('dantan');

/* services */
const tb=$$('[role=tab]'),sp=$('#sp');
const pick=i=>{tb.forEach((t,j)=>{t.setAttribute('aria-selected',i===j);t.tabIndex=i===j?0:-1});sp.innerHTML=$('#s'+i).innerHTML;sp.setAttribute('aria-labelledby','t'+i)};
tb.forEach((t,i)=>{t.onclick=()=>pick(i);t.onkeydown=e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(d){e.preventDefault();const n=(i+d+tb.length)%tb.length;pick(n);tb[n].focus()}}});pick(0);

/* footer switch */
const sw=$('#sw');sw.onclick=()=>{const on=$('footer').classList.toggle('lit');sw.setAttribute('aria-pressed',on);sw.querySelector('span').textContent=on?'Switch it off':'Switch the light on'};

/* the cable: runs down the margins, crosses between sections, ends at the bulb */
const main=$('#wrap'),A=$('#cable .a'),B=$('#cable .b');let len=0,y0=0;
cable=()=>{
  const W=main.clientWidth,m=parseFloat(getComputedStyle($('.in')).paddingLeft)/2,r=Math.min(m,26),S=[...$$('.view:not([hidden])>section').slice(1),$('footer')],x=[m,W-m];let side=0,p='',y=0;
  S.forEach((s,i)=>{y=s.offsetTop;
    if(!i){y0=y;p=`M${x[0]} ${y-14}`;return}
    const n=1-side,a=x[side],b=x[n],d=n?1:-1;p+=`V${y-r}Q${a} ${y} ${a+d*r} ${y}H${b-d*r}Q${b} ${y} ${b} ${y+r}`;side=n});
  const o=main.getBoundingClientRect(),q=sw.firstElementChild.getBoundingClientRect(),cx=q.left-o.left+q.width/2,by=q.top-o.top+q.height*.22,ty=by-q.height*.36,c=x[side],d=cx<c?-1:1;p+=`V${ty-r}Q${c} ${ty} ${c+d*r} ${ty}H${cx-d*r}Q${cx} ${ty} ${cx} ${ty+r}V${by}`;
  const same=A.getAttribute('d')===p;A.setAttribute('d',p);B.setAttribute('d',p);if(!same){len=B.getTotalLength();for(const e of[A,B])e.style.strokeDasharray=len}pull()};
function pull(){const t=calm?1:Math.max(0,Math.min(1,(scrollY+innerHeight*.72-y0)/(main.offsetHeight-innerHeight*.35-y0)));for(const e of[A,B])e.style.strokeDashoffset=len*(1-t)}
addEventListener('scroll',pull,{passive:true});
let w0=0;const ro=new ResizeObserver(()=>{if(innerWidth!==w0){w0=innerWidth;sort()}cable()});ro.observe(main);

/* field notes open as their own page; every other link belongs to the home page */
const home=$('#home'),fv=$('#field-view');
function route(first){
  const id=location.hash.slice(1),f=id==='field-notes',was=!fv.hidden;home.hidden=f;fv.hidden=!f;
  document.title=(f?'Field notes, ':'')+'Sustainable Design Research Consortium';
  if(f){scrollTo({top:0,behavior:'instant'});if(!first)$('#fnh').focus({preventScroll:true});sort()}
  else{cable();if(was||first){const e=id&&document.getElementById(id);if(e)e.scrollIntoView({behavior:'instant'});else if(was)scrollTo({top:0,behavior:'instant'})}}
}
addEventListener('hashchange',()=>route(false));route(true);

/* logo */
if(!calm)$$('.logo').forEach(l=>{const pl=()=>{l.classList.remove('play');l.getBoundingClientRect();l.classList.add('play')};const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){pl();o.disconnect()}},{threshold:.4});o.observe(l);(l.closest('a')||l).addEventListener('mouseenter',pl)});

/* posters */
const lb=$('#lb'),li=lb.querySelector('img');$$('.po').forEach(b=>b.onclick=()=>{const i=b.firstElementChild;li.src=i.src;li.alt=i.alt;lb.showModal()});lb.onclick=e=>{if(e.target!==li)lb.close()};

/* the video loads from X only when someone presses play */
$$('.vp').forEach(b=>b.onclick=()=>{const f=document.createElement('iframe');f.src='https://platform.twitter.com/embed/Tweet.html?dnt=true&conversation=none&id='+b.dataset.tweet;f.title=b.getAttribute('aria-label').replace('Play the video: ','');f.allow='autoplay; fullscreen; encrypted-media';f.allowFullscreen=true;f.scrolling='no';
addEventListener('message',e=>{if(e.origin!=='https://platform.twitter.com'||e.source!==f.contentWindow)return;let d=e.data;if(typeof d==='string')try{d=JSON.parse(d)}catch(x){return}const t=d&&d['twttr.embed'],p=t&&t.params&&t.params[0];if(p&&p.height)f.style.height=p.height+'px'});b.replaceWith(f);f.focus()});

/* entrances */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting||e.boundingClientRect.bottom<0&&e.target.offsetParent){e.target.classList.add('go');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.rv').forEach(e=>io.observe(e));
}
