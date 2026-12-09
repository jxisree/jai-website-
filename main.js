// ---- Opening animation: five slabs morph into the Gagalin name, then the shutters open ----
(()=>{
const L=document.querySelector('.loader'),B=document.body;
const quick=matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const clamp=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v));
const easeIO=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const parseRGB=c=>(c.match(/\d+/g)||[246,247,244]).slice(0,3).map(Number);
const mixRGB=(a,b,t)=>`rgb(${Math.round(a[0]+(b[0]-a[0])*t)},${Math.round(a[1]+(b[1]-a[1])*t)},${Math.round(a[2]+(b[2]-a[2])*t)})`;
const NS='http://www.w3.org/2000/svg';
const svgEl=(tag,attrs={})=>{const n=document.createElementNS(NS,tag);for(const[k,v]of Object.entries(attrs))n.setAttribute(k,v);return n};

async function morphSquaresToName(duration){
  const W=innerWidth,H=innerHeight;
  const slabs=[...L.querySelectorAll('.slabs i')];
  const rows=[...L.querySelectorAll('.word .row')];
  if(!slabs.length||!rows.length){L.classList.add('s2','no-morph');return}
  const slabBoxes=slabs.map(s=>{const r=s.getBoundingClientRect();return{cx:r.left+r.width/2,cy:r.top+r.height/2,w:r.width,h:r.height,rgb:parseRGB(getComputedStyle(s).backgroundColor)}});
  const svg=svgEl('svg',{class:'morph',viewBox:`0 0 ${W} ${H}`,width:W,height:H});
  const defs=svgEl('defs');svg.appendChild(defs);
  const SLAB_MAP=[0,0,1,1,2,2,3,4,4,4,4];
  const rowFilters=[],items=[];
  let idx=0,maxFont=48;
  L.insertBefore(svg,L.querySelector('.hud'));
  rows.forEach((row,ri)=>{
    const cs=getComputedStyle(row),fs=parseFloat(cs.fontSize),tc=parseRGB(cs.color),tcStr=cs.color;
    maxFont=Math.max(maxFont,fs);
    const probe=document.createElement('i');probe.className='base-probe';row.appendChild(probe);
    const baseY=probe.getBoundingClientRect().bottom;probe.remove();
    const fid=`sq-morph-${ri}`;
    const flt=svgEl('filter',{id:fid,filterUnits:'userSpaceOnUse',x:0,y:0,width:W,height:H,'color-interpolation-filters':'sRGB'});
    const blur=svgEl('feGaussianBlur',{in:'SourceGraphic',stdDeviation:0,result:'b'});
    const cm=svgEl('feColorMatrix',{in:'b',mode:'matrix',values:'1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0'});
    flt.append(blur,cm);defs.appendChild(flt);
    const grp=svgEl('g',{filter:`url(#${fid})`});svg.appendChild(grp);
    rowFilters.push({grp,blur,cm,maxBlur:clamp(fs*.062,2.5,11),items:[]});
    [...row.querySelectorAll('.ch')].forEach(ch=>{
      const r=ch.getBoundingClientRect(),src=slabBoxes[SLAB_MAP[idx++]||0];
      const txt=svgEl('text',{x:r.left+r.width/2,y:baseY,'text-anchor':'middle',fill:tcStr,opacity:0});
      txt.style.font=`400 ${fs}px 'Gagalin',"Arial Black",Impact,sans-serif`;
      txt.textContent=ch.textContent;grp.appendChild(txt);
      const b=txt.getBBox(),bw=b.width||r.width*.8,bh=b.height||fs*.72;
      const tcx=(b.width?b.x+b.width/2:r.left+r.width/2),tcy=(b.height?b.y+b.height/2:r.top+r.height/2);
      const rect=svgEl('rect',{x:src.cx-src.w/2,y:src.cy-src.h/2,width:src.w,height:src.h,rx:6,fill:mixRGB(src.rgb,src.rgb,0)});
      grp.appendChild(rect);
      const item={rect,txt,src,tc,tcStr,tcx,tcy,bw:bw*1.04,bh:bh*1.04,delay:(idx-1)*.02,rowIdx:ri};
      items.push(item);rowFilters[ri].items.push(item);
    });
  });
  L.classList.add('s2');
  const maxDelay=Math.max(...items.map(it=>it.delay)),span=1-maxDelay;
  await new Promise(done=>{
    const start=performance.now();
    const frame=now=>{
      const raw=clamp((now-start)/duration);
      const rowAvg=[0,0];
      items.forEach(it=>{
        const u=clamp((raw-it.delay)/span);
        const pMove=easeIO(clamp(u/.56));
        const pMorph=clamp((u-.26)/.68);
        const m=easeIO(pMorph);
        rowAvg[it.rowIdx]+=pMorph;
        const cx=it.src.cx+(it.tcx-it.src.cx)*pMove;
        const cy=it.src.cy+(it.tcy-it.src.cy)*pMove;
        const sqScale=1-.48*m;
        const w=(it.src.w+(it.bw-it.src.w)*pMove)*sqScale;
        const h=(it.src.h+(it.bh-it.src.h)*pMove)*sqScale;
        const rx=6+(Math.min(w,h)*.46-6)*m;
        const rectOp=1-clamp((m-.18)/.68);
        it.rect.setAttribute('x',cx-w/2);it.rect.setAttribute('y',cy-h/2);
        it.rect.setAttribute('width',Math.max(.5,w));it.rect.setAttribute('height',Math.max(.5,h));
        it.rect.setAttribute('rx',Math.max(0,rx));
        it.rect.setAttribute('fill',mixRGB(it.src.rgb,it.tc,pMove));
        it.rect.setAttribute('opacity',rectOp.toFixed(3));
        const textOp=clamp((m-.06)/.58);
        const tScale=m<.75?.65+.4*easeIO(m/.75):1.05-.05*easeIO((m-.75)/.25);
        it.txt.setAttribute('opacity',textOp.toFixed(3));
        it.txt.setAttribute('transform',`translate(${it.tcx},${it.tcy}) scale(${tScale.toFixed(4)}) translate(${-it.tcx},${-it.tcy})`);
      });
      rowFilters.forEach(rf=>{
        const avg=rf.items.length?rowAvg[rowFilters.indexOf(rf)]/rf.items.length:0;
        const k=avg<=0||avg>=1?0:Math.pow(Math.sin(Math.PI*avg),.85);
        rf.blur.setAttribute('stdDeviation',(rf.maxBlur*k).toFixed(2));
        rf.cm.setAttribute('values',`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${(1+18*k).toFixed(2)} ${(-8*k).toFixed(2)}`);
      });
      if(raw<1)requestAnimationFrame(frame);
      else{rowFilters.forEach(rf=>rf.grp.removeAttribute('filter'));done();}
    };
    requestAnimationFrame(frame);
  });
}

B.classList.add('lock');
(async()=>{
  L.classList.add('s1');
  await wait(quick?0:820);
  if(quick){L.classList.add('s2','no-morph');}
  else{
    await Promise.race([document.fonts?.load('400 64px Gagalin').catch(()=>{}),wait(1000)]);
    await morphSquaresToName(1300);
    await wait(240);
  }
  await Promise.race([document.readyState==='complete'?0:new Promise(r=>addEventListener('load',r,{once:true})),wait(4000)]);
  L.classList.add('s3');B.classList.add('ready');await wait(quick?0:900);
  B.classList.remove('lock');await wait(quick?0:700);L.remove();
})();
})();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// count-up
document.querySelectorAll('[data-count]').forEach(el=>{const t=+el.dataset.count;let n=0;setTimeout(()=>{const id=setInterval(()=>{el.textContent=++n+'+';if(n>=t)clearInterval(id)},120)},1500)});
// parallax + nav hide
let last=0;const nav=document.querySelector('.nav'),bg=document.querySelector('[data-parallax]');
addEventListener('scroll',()=>{const y=scrollY;bg.style.marginTop=y*.25+'px';nav.classList.toggle('hide',y<innerHeight*.8);last=y;},{passive:true});
// active link
const links=[...document.querySelectorAll('.pill a')];
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('active',l.hash==='#'+e.target.id))}),{threshold:.5});
document.querySelectorAll('section[id]').forEach(s=>so.observe(s));

// ---- Projects: inline carousel + detail page ----
const ORDER=['industry','green','home','orc','aalayam','momentum','internship'];
const stage=document.querySelector('.pc-stage'),pc=document.querySelector('.pc');
const pd=document.querySelector('.pd'),pdBody=pd.querySelector('.pd-body');
let active=0,slides=[],openKey=null,lastFocus=null,pio=null,pdRafs=[];
const clearPdTimers=()=>{pdRafs.forEach(cancelAnimationFrame);pdRafs=[]};
const gal=k=>[`assets/p/${k}.jpg?v=5`,...Array.from({length:PROJECTS[k].n},(_,i)=>`assets/g/${k}/${String(i+1).padStart(2,'0')}.jpg?v=5`)];
slides=ORDER.map((k,i)=>{
  const p=PROJECTS[k],s=document.createElement('article');s.className='slide';s.tabIndex=0;
  s.innerHTML=`<img src="assets/p/${k}.jpg?v=5" alt="${p.title}">
   <button class="expand" type="button"><span>⤢</span> Expand</button>
   <div class="info"><div class="row"><h2>${p.title}</h2><span class="cnt">${i+1} / ${ORDER.length}</span></div>
   ${p.highlighted?'<span class="hl in-ov">Highlighted Project</span>':''}
   <small>${p.meta}</small><div class="story"><p>${p.story[0]}</p></div></div>`;
  s.addEventListener('click',e=>{if(e.target.closest('.expand')||s.classList.contains('center'))openProject(k,s);else go(i)});
  s.addEventListener('keydown',e=>{if(e.key==='Enter')openProject(k,s)});
  stage.appendChild(s);return s});
let prevOff=[];
function layout(){
  const w=pc.clientWidth,narrow=w<800,step=narrow?w*.6:Math.min(w*.3,440),N=slides.length;
  slides.forEach((s,i)=>{
    let o=((i-active)%N+N)%N;if(o>N/2)o-=N;const a=Math.abs(o);
    if(prevOff[i]!==undefined&&Math.abs(o-prevOff[i])>N/2){s.style.transition='none';requestAnimationFrame(()=>requestAnimationFrame(()=>s.style.transition=''))}
    prevOff[i]=o;
    s.classList.toggle('center',o===0);
    s.style.transform=`translate(-50%,-50%) translateX(${o*step}px) rotateY(${-o*22}deg) scale(${o===0?1:Math.max(.62,.82-(a-1)*.1)})`;
    s.style.zIndex=10-a;s.style.opacity=a>2?0:(o===0?1:Math.max(.35,.8-(a-1)*.3));
    s.style.pointerEvents=a>2?'none':'auto'});
}
function go(n){active=(n+slides.length)%slides.length;layout()}
// auto-rotate; pauses on hover/focus, while a project is open, or with reduced motion
let hovering=false;
pc.addEventListener('mouseenter',()=>hovering=true);pc.addEventListener('mouseleave',()=>hovering=false);
pc.addEventListener('focusin',()=>hovering=true);pc.addEventListener('focusout',()=>hovering=false);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(!hovering&&!openKey&&!document.hidden)go(active+1)},3200);
pc.querySelector('.prev').addEventListener('click',()=>go(active-1));
pc.querySelector('.next').addEventListener('click',()=>go(active+1));
addEventListener('keydown',e=>{if(openKey){if(e.key==='Escape')closeProject();return}
  const r=pc.getBoundingClientRect();if(r.top<innerHeight*.6&&r.bottom>innerHeight*.4){if(e.key==='ArrowRight')go(active+1);if(e.key==='ArrowLeft')go(active-1)}});
addEventListener('resize',layout);layout();
let tx=null;stage.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
stage.addEventListener('touchend',e=>{if(tx==null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)go(active+(d<0?1:-1));tx=null});

function carousel(title,srcs,alt,caps={}){
  if(!srcs.length)return '';
  const item=s=>{
    const id=(s.match(/\/([^/?]+)\.\w+(?:\?|$)/)||[])[1];
    const c=caps[id];
    const capHtml=c?`<figcaption class="cap"><b>${c[0]}</b>${c[1]?`<span>${c[1]}</span>`:''}</figcaption>`:'';
    return `<figure class="track-item"${c?' tabindex="0"':''}><img src="${s}" alt="${c?`${alt} – ${c[0]}`:alt}">${capHtml}</figure>`;
  };
  return `<section class="pd-car"><div class="pd-car-head"><div><h3>${title}</h3></div>
    <div class="pd-car-nav"><button type="button" data-dir="-1" aria-label="Scroll left">←</button><button type="button" data-dir="1" aria-label="Scroll right">→</button></div></div>
    <div class="track">${srcs.map(item).join('')}</div></section>`;
}
function openProject(key,from){
  const p=PROJECTS[key];if(!p)return;openKey=key;lastFocus=from||lastFocus;
  const nk=ORDER[(ORDER.indexOf(key)+1)%ORDER.length];
  const src=i=>`assets/g/${key}/${String(i).padStart(2,'0')}.jpg?v=5`;
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroMedia=p.heroVideo?`<video class="pd-hero-vid" src="${p.heroVideo}" poster="assets/p/${key}.jpg?v=5" ${reduceMotion?'':'autoplay '}muted loop playsinline preload="metadata"></video><div class="pd-vid-ctrls"><button type="button" class="pd-vid-btn" data-vid-play>${reduceMotion?'Play':'Pause'}</button><button type="button" class="pd-vid-btn" data-vid-mute>Sound Off</button></div>`:'';
  pdBody.innerHTML=`
   <header class="pd-hero" style="background-image:url(assets/p/${key}.jpg?v=5)">${heroMedia}<div class="pd-hero-in">
     ${p.highlighted?'<span class="hl in-ov">Highlighted Project</span>':''}
     <h1>${p.title}</h1><p>${p.meta}</p></div></header>
   <section class="pd-intro"><div class="pd-text"><small>About the project</small><h2>${p.title}</h2>${p.tags?`<ul class="tagrow">${p.tags.map(t=>`<li>${t}</li>`).join('')}</ul>`:''}</div>
     <div class="pd-text">${p.story.map(t=>`<p>${t}</p>`).join('')}</div></section>
   ${p.sections?p.sections.map(s=>carousel(s.title,s.imgs,p.title+' – '+s.title,p.captions)).join(''):carousel('Spaces',p.spaces.map(src),p.title,p.captions)+carousel('Drawings',p.drawings.map(src),p.title,p.captions)}
   <footer class="pd-next"><a class="pd-conv dark" href="#about"><span>Start a conversation</span> <i>→</i></a><div class="pd-next-col"><small>Next project</small><a href="#" data-next="${nk}">${PROJECTS[nk].title} →</a></div></footer>`;
  clearPdTimers();
  const hv=pdBody.querySelector('.pd-hero-vid');
  if(hv){
    const pb=pdBody.querySelector('[data-vid-play]'),mb=pdBody.querySelector('[data-vid-mute]');
    pb.addEventListener('click',()=>{if(hv.paused){hv.play().catch(()=>{});pb.textContent='Pause'}else{hv.pause();pb.textContent='Play'}});
    mb.addEventListener('click',()=>{hv.muted=!hv.muted;mb.textContent=hv.muted?'Sound Off':'Sound On'});
    if(!reduceMotion)hv.play().catch(()=>{pb.textContent='Play'});
  }
  pdBody.querySelectorAll('.pd-car').forEach(c=>{const t=c.querySelector('.track');
    let down=false,sx=0,sl=0,paused=false,touching=false,resumeAt=0,pos=0,dir=1,holdUntil=0,last=0;
    const pauseBrief=(ms=1400)=>{resumeAt=performance.now()+ms;t.classList.remove('auto')};
    c.addEventListener('mouseenter',()=>{paused=true;t.classList.remove('auto')});c.addEventListener('mouseleave',()=>{paused=false;pos=t.scrollLeft});
    c.addEventListener('focusin',()=>{paused=true;t.classList.remove('auto')});c.addEventListener('focusout',()=>{paused=false;pos=t.scrollLeft});
    t.addEventListener('touchstart',()=>{touching=true;t.classList.remove('auto')},{passive:true});
    t.addEventListener('touchend',()=>{setTimeout(()=>{touching=false;pos=t.scrollLeft},1200)},{passive:true});
    t.addEventListener('wheel',()=>pauseBrief(1400),{passive:true});
    c.querySelectorAll('[data-dir]').forEach(b=>b.addEventListener('click',()=>{pauseBrief(1500);t.scrollBy({left:b.dataset.dir*t.clientWidth*.7,behavior:'smooth'})}));
    t.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;sx=e.clientX;sl=t.scrollLeft;t.classList.remove('auto');t.classList.add('drag')});
    addEventListener('pointerup',()=>{if(!down)return;down=false;t.classList.remove('drag');pos=t.scrollLeft});
    t.addEventListener('pointermove',e=>{if(down){t.scrollLeft=sl-(e.clientX-sx)}});
    t.addEventListener('dragstart',e=>e.preventDefault());
    t.addEventListener('click',e=>{const it=e.target.closest('.track-item');if(!it||matchMedia('(hover: hover)').matches)return;const on=it.classList.toggle('show');t.querySelectorAll('.track-item.show').forEach(x=>x!==it&&x.classList.remove('show'));paused=on;if(!on)pos=t.scrollLeft});
    if(!reduceMotion){
      const slot=pdRafs.length;pdRafs.push(0);
      const step=now=>{
        if(!t.isConnected||!openKey)return;
        const dt=last?Math.min(.05,(now-last)/1000):0;last=now;
        const cr=c.getBoundingClientRect(),max=t.scrollWidth-t.clientWidth;
        if(!paused&&!down&&!touching&&!document.hidden&&now>=resumeAt&&cr.bottom>0&&cr.top<innerHeight&&max>4){
          if(!t.classList.contains('auto')){t.classList.add('auto');pos=t.scrollLeft}
          if(now>=holdUntil){
            pos+=dir*52*dt;
            if(pos>=max){pos=max;dir=-1;holdUntil=now+700}
            else if(pos<=0){pos=0;dir=1;holdUntil=now+700}
            t.scrollLeft=pos;
          }
        }
        pdRafs[slot]=requestAnimationFrame(step);
      };
      pdRafs[slot]=requestAnimationFrame(step);
    }});
pdBody.querySelector('[data-next]').addEventListener('click',e=>{e.preventDefault();pd.scrollTo(0,0);openProject(nk)});
pdBody.querySelector('.pd-conv').addEventListener('click',e=>{e.preventDefault();closeProject(false);document.getElementById('about').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
  pd.scrollTop=0;document.body.classList.add('lock');pd.classList.add('open');pd.removeAttribute('aria-hidden');
  pio&&pio.disconnect();
  pio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');pio.unobserve(e.target)}}),{root:pd,threshold:.08});
  pdBody.querySelectorAll('.pd-text,.pd-car').forEach(el=>pio.observe(el));
  pd.querySelector('.pd-close').focus({preventScroll:true});
}
function closeProject(restoreFocus=true){
  if(!openKey)return;clearPdTimers();pdBody.querySelectorAll('video').forEach(v=>v.pause());pd.classList.remove('open');pd.setAttribute('aria-hidden','true');
  document.body.classList.remove('lock');const i=ORDER.indexOf(openKey);openKey=null;go(i);
  restoreFocus&&lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true});
}
pd.querySelector('.pd-close').addEventListener('click',()=>closeProject());
document.querySelectorAll('[data-open]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();openProject(el.dataset.open,el)}));

// ---- Role flipper ----
(()=>{
const roles=['An Architect','A 3D Visualiser','A Creative Explorer'];
const leaf=document.getElementById('leaf'),front=document.getElementById('role'),under=document.getElementById('roleUnder'),sizer=document.querySelector('.sizer');
sizer.textContent=roles.reduce((a,b)=>b.length>a.length?b:a);
let i=0;under.textContent=roles[1];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const T=[
 {transform:'rotateX(0deg)',offset:0},
 {transform:'rotateX(80deg)',offset:.45},
 {transform:'rotateX(150deg)',offset:.8},
 {transform:'rotateX(180deg)',offset:1}];
const F=[{opacity:1,offset:0},{opacity:1,offset:.8},{opacity:0,offset:1}];
const faces=[...leaf.querySelectorAll('.face')];
const opt={duration:1100,easing:'cubic-bezier(.55,.05,.3,1)',fill:'forwards'};
async function flip(){
  under.classList.remove('shade');void under.offsetWidth;under.classList.add('shade');
  if(!reduce){
    const as=[leaf.animate(T,opt),...faces.map(f=>f.animate(F,opt))];
    window.__flipAnims=as;
    await as[0].finished;
    i=(i+1)%roles.length;front.textContent=roles[i];as.forEach(x=>x.cancel());
  }else{i=(i+1)%roles.length;front.textContent=roles[i]}
  under.textContent=roles[(i+1)%roles.length];
}
(function loop(){setTimeout(async()=>{if(!document.hidden)await flip();loop()},2800)})();
})();

// ---- Contact form ----
// To send straight from the site, create a free form at formspree.io and paste its URL here.
// Left empty, the form opens the visitor's email app with the message pre-filled.
const FORM_ENDPOINT='';
(()=>{
const f=document.getElementById('contactForm'),st=f.querySelector('.cstatus'),btn=f.querySelector('button span');
const say=(m,ok)=>{st.textContent=m;st.className='cstatus '+(ok?'ok':'err')};
f.addEventListener('submit',async e=>{
  e.preventDefault();
  f.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
  const bad=[...f.querySelectorAll('[required]')].filter(x=>!x.value.trim()||!x.checkValidity());
  if(bad.length){bad.forEach(x=>x.setAttribute('aria-invalid','true'));bad[0].focus();say('Please fill in your name, a valid email and a message.',false);return}
  const d=Object.fromEntries(new FormData(f));if(d._gotcha)return;
  if(FORM_ENDPOINT){
    btn.textContent='Sending…';
    try{const r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify(d)});
      if(!r.ok)throw 0;f.reset();say('Thank you! Your message has been sent.',true)}
    catch(_){say('Something went wrong. Please email jaisree0620@gmail.com directly.',false)}
    btn.textContent='Send message';
  }else{
    const body=`${d.message}\n\n— ${d.name} (${d.email})`;
    location.href=`mailto:jaisree0620@gmail.com?subject=${encodeURIComponent('[Portfolio] '+d.subject)}&body=${encodeURIComponent(body)}`;
    say('Opening your email app… if nothing happens, write to jaisree0620@gmail.com.',true);
  }
});
})();
