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
// scroll-driven hero design showcase + nav hide (smooth inertial crossfade + depth morph)
const nav=document.querySelector('.nav'),heroSec=document.querySelector('#home');
const heroSlides=[...document.querySelectorAll('.hero-slide')];
const heroNum=document.querySelector('.hero-num'),heroBarFill=document.querySelector('.hero-bar i');
const featCard=document.querySelector('.card.feat'),featTag=featCard?.querySelector('small'),featTitle=featCard?.querySelector('h3'),featMeta=featCard?.querySelector('p'),featLink=featCard?.querySelector('a');
const HERO_ITEMS=[
  {key:'industry'},
  {key:'neer'},
  {key:'home'},
  {key:'momentum'},
  {key:'orc'},
  {key:'green'},
  {key:'aalayam'},
  {key:'internship'}
];
let heroActiveIdx=0,featSwapTimer=0;
function syncHeroCard(idx){
  if(!featCard||idx===heroActiveIdx)return;
  heroActiveIdx=idx;
  const it=HERO_ITEMS[idx];if(!it)return;
  const p=it.key?PROJECTS[it.key]:null;
  clearTimeout(featSwapTimer);
  featCard.classList.add('swap');
  featSwapTimer=setTimeout(()=>{
    if(featTag)featTag.textContent=it.tag||(p?.highlighted?'FEATURED PROJECT':'SELECTED PROJECT');
    if(featTitle)featTitle.textContent=it.title||p?.title||'';
    if(featMeta)featMeta.textContent=it.meta||p?.meta||'';
    if(featLink){
      if(it.key){featLink.dataset.open=it.key;featLink.style.display=''}
      else{featLink.removeAttribute('data-open');featLink.style.display='none'}
    }
    featCard.classList.remove('swap');
  },160);
}
const reduceHero=matchMedia('(prefers-reduced-motion: reduce)').matches;
let heroTarget=0,heroCur=0,heroRaf=0,heroLastT=0;
const smooth=t=>t*t*(3-2*t);
function renderHero(prog){
  const total=heroSlides.length-1,pos=prog*total;
  heroSlides.forEach((s,i)=>{
    const enter=i===0?1:Math.max(0,Math.min(1,pos-(i-1)));
    const leave=i===total?0:Math.max(0,Math.min(1,pos-i));
    const hidden=(i>0&&enter<=0.001)||(i<total&&leave>=0.999);
    if(hidden){
      if(s.style.visibility!=='hidden'){s.style.opacity='0';s.style.visibility='hidden'}
      return;
    }
    if(s.style.visibility!=='visible')s.style.visibility='visible';
    const ein=smooth(enter),eout=smooth(leave);
    const sc=1.08-.08*ein+.03*eout;
    const ty=(1-ein)*2.4-eout*1.8;
    const op=i===0?(1-eout*.35):ein;
    s.style.opacity=op.toFixed(3);
    s.style.transform=`translate3d(0,${ty.toFixed(2)}%,0) scale(${sc.toFixed(4)})`;
  });
  const idx=Math.min(heroSlides.length-1,Math.round(pos));
  syncHeroCard(idx);
  if(heroNum)heroNum.textContent=String(idx+1).padStart(2,'0');
  if(heroBarFill)heroBarFill.style.height=(14+prog*86).toFixed(1)+'%';
}
function tickHero(now){
  const dt=heroLastT?Math.min(.05,(now-heroLastT)/1000):.016;
  heroLastT=now;
  const alpha=1-Math.exp(-dt*11);
  heroCur+=(heroTarget-heroCur)*alpha;
  if(Math.abs(heroTarget-heroCur)<.0004){heroCur=heroTarget;heroRaf=0;heroLastT=0}
  else heroRaf=requestAnimationFrame(tickHero);
  renderHero(heroCur);
}
function updateHeroScroll(){
  const y=scrollY;
  const mOpen=mnav&&mnav.classList.contains('open');
  nav.classList.toggle('hide',!mOpen&&y<innerHeight*.6);
  if(reduceHero||heroSlides.length<2)return;
  const maxScroll=Math.max(1,heroSec.offsetHeight-innerHeight);
  heroTarget=Math.max(0,Math.min(1,y/maxScroll));
  if(!heroRaf)heroRaf=requestAnimationFrame(tickHero);
}
// mobile nav drawer
const navToggle=document.querySelector('.nav-toggle'),mnav=document.querySelector('.mnav');
function closeMobileNav(){
  if(!mnav||!navToggle)return;
  mnav.classList.remove('open');mnav.setAttribute('aria-hidden','true');
  navToggle.setAttribute('aria-expanded','false');
  updateHeroScroll();
}
if(navToggle&&mnav){
  navToggle.addEventListener('click',e=>{
    e.stopPropagation();
    const open=!mnav.classList.contains('open');
    mnav.classList.toggle('open',open);mnav.setAttribute('aria-hidden',String(!open));
    navToggle.setAttribute('aria-expanded',String(open));
    if(open)nav.classList.remove('hide');
  });
  mnav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMobileNav));
  document.addEventListener('click',e=>{if(mnav.classList.contains('open')&&!mnav.contains(e.target)&&!navToggle.contains(e.target))closeMobileNav()});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&mnav.classList.contains('open'))closeMobileNav()});
  addEventListener('resize',()=>{if(innerWidth>900)closeMobileNav()});
}
addEventListener('scroll',updateHeroScroll,{passive:true});
addEventListener('resize',updateHeroScroll);
if(!reduceHero&&heroSlides.length>1)renderHero(0);
updateHeroScroll();
// active link
const links=[...document.querySelectorAll('.pill a,.mnav a')];
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('active',l.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -40% 0px',threshold:0});
document.querySelectorAll('section[id]').forEach(s=>so.observe(s));

// ---- Projects: inline carousel + detail page ----
const ORDER=['industry','neer','green','home','orc','aalayam','momentum','internship'];
const stage=document.querySelector('.pc-stage'),pc=document.querySelector('.pc');
const pd=document.querySelector('.pd'),pdBody=pd.querySelector('.pd-body');
let active=0,slides=[],openKey=null,openSub=null,lastFocus=null,pio=null,pdRafs=[];
const clearPdTimers=()=>{pdRafs.forEach(cancelAnimationFrame);pdRafs=[]};
const gal=k=>[`assets/p/${k}.jpg?v=9`,...Array.from({length:PROJECTS[k].n},(_,i)=>`assets/g/${k}/${String(i+1).padStart(2,'0')}.jpg?v=10`)];
slides=ORDER.map((k,i)=>{
  const p=PROJECTS[k],s=document.createElement('article');s.className='slide';s.tabIndex=0;
  s.innerHTML=`<img src="assets/p/${k}.jpg?v=9" alt="${p.title}">
   <button class="expand" type="button"><span>⤢</span> Expand</button>
   <div class="info"><div class="row"><h2>${p.title}</h2><span class="cnt">${i+1} / ${ORDER.length}</span></div>
   ${p.highlighted?'<span class="hl in-ov">Highlighted Project</span>':''}
   <small>${p.meta}</small><div class="story"><p>${p.story[0]}</p></div></div>`;
  s.addEventListener('click',e=>{if(e.target.closest('.expand')||s.classList.contains('center'))openProject(k,s);else go(i)});
  s.addEventListener('keydown',e=>{if(e.key==='Enter')openProject(k,s)});
  stage.appendChild(s);return s});
let prevOff=[];
function layout(){
  const w=pc.clientWidth,phone=w<540,narrow=w<800,step=phone?w*.76:(narrow?w*.6:Math.min(w*.3,440)),N=slides.length;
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
addEventListener('keydown',e=>{
  if(lb&&lb.classList.contains('open')){
    if(e.key==='Escape')closeLightbox();
    else if(e.key==='ArrowRight')stepLightbox(1);
    else if(e.key==='ArrowLeft')stepLightbox(-1);
    else if(e.key==='+'||e.key==='='){e.preventDefault();zoomLightbox(lbScale*1.35)}
    else if(e.key==='-'||e.key==='_'){e.preventDefault();zoomLightbox(lbScale/1.35)}
    else if(e.key==='0'){e.preventDefault();resetLightboxZoom()}
    return;
  }
  if(openKey){if(e.key==='Escape')closeProject();return}
  const r=pc.getBoundingClientRect();if(r.top<innerHeight*.6&&r.bottom>innerHeight*.4){if(e.key==='ArrowRight')go(active+1);if(e.key==='ArrowLeft')go(active-1)}});
addEventListener('resize',layout);layout();
let tx=null;stage.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
stage.addEventListener('touchend',e=>{if(tx==null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)go(active+(d<0?1:-1));tx=null});

// ---- Lightbox with interactive zoom & pan for renders, drawings & presentation boards ----
let lb=null,lbItems=[],lbIdx=0,lbScale=1,lbX=0,lbY=0,lbDrag=false,lbMoved=false,lbSX=0,lbSY=0,lbOX=0,lbOY=0;
function getLbBaseSize(){
  const img=lb.querySelector('.lb-img'),stageEl=lb.querySelector('.lb-stage');
  const cs=getComputedStyle(stageEl);
  const aw=Math.max(1,stageEl.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight));
  const ah=Math.max(1,stageEl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom));
  const nw=img.naturalWidth||img.offsetWidth||aw,nh=img.naturalHeight||img.offsetHeight||ah;
  const fit=Math.min(aw/nw,ah/nh,1);
  return{w:nw*fit,h:nh*fit};
}
function applyLightboxTransform(animate=false){
  if(!lb)return;
  const img=lb.querySelector('.lb-img'),stageEl=lb.querySelector('.lb-stage'),pct=lb.querySelector('.lb-pct');
  img.style.transition=animate?'width .22s var(--ease),height .22s var(--ease),transform .22s var(--ease)':'none';
  if(lbScale<=1.01){
    lbScale=1;lbX=0;lbY=0;
    img.style.maxWidth='';img.style.maxHeight='';
    img.style.width='';img.style.height='';
    img.style.transform='none';
  }else{
    const base=getLbBaseSize();
    const curW=base.w*lbScale,curH=base.h*lbScale;
    const maxX=Math.max(0,(curW-stageEl.clientWidth)/2+80);
    const maxY=Math.max(0,(curH-stageEl.clientHeight)/2+80);
    lbX=Math.max(-maxX,Math.min(maxX,lbX));
    lbY=Math.max(-maxY,Math.min(maxY,lbY));
    img.style.maxWidth='none';img.style.maxHeight='none';
    img.style.width=`${Math.round(curW)}px`;
    img.style.height=`${Math.round(curH)}px`;
    img.style.transform=`translate3d(${Math.round(lbX)}px,${Math.round(lbY)}px,0)`;
  }
  if(pct)pct.textContent=`${Math.round(lbScale*100)}%`;
  lb.classList.toggle('zoomed',lbScale>1.01);
}
function resetLightboxZoom(animate=true){lbScale=1;lbX=0;lbY=0;applyLightboxTransform(animate)}
function zoomLightbox(nextScale,clientX,clientY,animate=true){
  if(!lb)return;
  const clamped=Math.max(1,Math.min(6,nextScale));
  if(clamped<=1.01){resetLightboxZoom(animate);return}
  const stageEl=lb.querySelector('.lb-stage'),r=stageEl.getBoundingClientRect();
  const cx=clientX!==undefined?clientX-(r.left+r.width/2):0;
  const cy=clientY!==undefined?clientY-(r.top+r.height/2):0;
  const ratio=clamped/lbScale;
  lbX=cx-(cx-lbX)*ratio;
  lbY=cy-(cy-lbY)*ratio;
  lbScale=clamped;
  applyLightboxTransform(animate);
}
function ensureLightbox(){
  if(lb)return lb;
  lb=document.createElement('div');
  lb.className='lb';lb.setAttribute('aria-hidden','true');lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');
  lb.innerHTML=`
    <div class="lb-bar" role="toolbar" aria-label="Zoom controls">
      <button type="button" class="lb-btn" data-z="out" aria-label="Zoom out">−</button>
      <button type="button" class="lb-pct" data-z="reset" title="Reset zoom">100%</button>
      <button type="button" class="lb-btn" data-z="in" aria-label="Zoom in">+</button>
    </div>
    <button type="button" class="lb-close" aria-label="Close image">×</button>
    <button type="button" class="lb-nav lb-prev" aria-label="Previous image">←</button>
    <div class="lb-stage"><img class="lb-img" src="" alt="" draggable="false"></div>
    <figcaption class="lb-cap"><b></b><span></span><em class="lb-hint">${matchMedia('(pointer: coarse)').matches?'Tap to zoom · Swipe to browse':'Click or scroll to zoom · Drag to pan'}</em></figcaption>
    <button type="button" class="lb-nav lb-next" aria-label="Next image">→</button>`;
  const stageEl=lb.querySelector('.lb-stage'),img=lb.querySelector('.lb-img');
  lb.addEventListener('click',e=>{if(e.target===lb||e.target===stageEl)closeLightbox()});
  lb.querySelector('.lb-close').addEventListener('click',closeLightbox);
  lb.querySelector('.lb-prev').addEventListener('click',()=>stepLightbox(-1));
  lb.querySelector('.lb-next').addEventListener('click',()=>stepLightbox(1));
  lb.querySelector('[data-z="in"]').addEventListener('click',()=>zoomLightbox(lbScale*1.4));
  lb.querySelector('[data-z="out"]').addEventListener('click',()=>zoomLightbox(lbScale/1.4));
  lb.querySelector('[data-z="reset"]').addEventListener('click',()=>resetLightboxZoom(true));
  stageEl.addEventListener('wheel',e=>{
    e.preventDefault();
    const factor=e.deltaY<0?1.18:1/1.18;
    zoomLightbox(lbScale*factor,e.clientX,e.clientY,false);
  },{passive:false});
  img.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    lbDrag=true;lbMoved=false;lbSX=e.clientX;lbSY=e.clientY;lbOX=lbX;lbOY=lbY;
    img.setPointerCapture(e.pointerId);
    if(lbScale>1.01)lb.classList.add('panning');
  });
  img.addEventListener('pointermove',e=>{
    if(!lbDrag)return;
    const dx=e.clientX-lbSX,dy=e.clientY-lbSY;
    if(Math.hypot(dx,dy)>5)lbMoved=true;
    if(lbScale>1.01){lbX=lbOX+dx;lbY=lbOY+dy;applyLightboxTransform(false)}
  });
  const endDrag=e=>{
    if(!lbDrag)return;
    lbDrag=false;lb.classList.remove('panning');
    const dx=e.clientX-lbSX,dy=e.clientY-lbSY;
    if(!lbMoved){
      if(lbScale<=1.01)zoomLightbox(2.35,e.clientX,e.clientY,true);
      else resetLightboxZoom(true);
    }else if(lbScale<=1.01&&lbItems.length>1&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2){
      stepLightbox(dx<0?1:-1);
    }
  };
  img.addEventListener('pointerup',endDrag);
  img.addEventListener('pointercancel',()=>{lbDrag=false;lb.classList.remove('panning')});
  document.body.appendChild(lb);
  return lb;
}
function renderLightbox(){
  const it=lbItems[lbIdx];if(!it||!lb)return;
  resetLightboxZoom(false);
  const img=lb.querySelector('.lb-img'),b=lb.querySelector('.lb-cap b'),sp=lb.querySelector('.lb-cap span');
  img.src=it.src;img.alt=it.title||'';
  b.textContent=it.title||'';
  sp.textContent=it.desc||'';
  const multi=lbItems.length>1;
  lb.querySelector('.lb-prev').style.display=multi?'':'none';
  lb.querySelector('.lb-next').style.display=multi?'':'none';
}
function openLightbox(items,idx){
  lbItems=items;lbIdx=idx;
  ensureLightbox();renderLightbox();
  lb.classList.add('open');lb.removeAttribute('aria-hidden');
  lb.querySelector('.lb-close').focus({preventScroll:true});
}
function stepLightbox(dir){
  if(!lbItems.length)return;
  lbIdx=(lbIdx+dir+lbItems.length)%lbItems.length;
  renderLightbox();
}
function closeLightbox(){
  if(!lb)return;
  resetLightboxZoom(false);
  lb.classList.remove('open');lb.setAttribute('aria-hidden','true');
}
function bindZoomables(container){
  const nodes=[...container.querySelectorAll('[data-zoom]')];
  const items=nodes.map(n=>({src:n.dataset.src,title:n.dataset.title,desc:n.dataset.desc}));
  nodes.forEach((n,i)=>{
    n.addEventListener('click',()=>openLightbox(items,i));
    n.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLightbox(items,i)}});
  });
}

const escAttr=s=>String(s||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const stripHtml=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&');
function renderTwinviewSensors(){
  const items=[
    {num:'01',tag:'Thermal',title:'Temperature Sensors',desc:'Track real-time ambient room temperatures to keep spaces comfortable and stop heating or cooling systems from overworking.',qty:'31 units',unit:'$50 – $150',total:'$1,550 – $4,650'},
    {num:'02',tag:'IAQ',title:'Air Quality (IAQ) Sensors',desc:'Measure CO₂, particulate matter (PM2.5), humidity, and VOCs (airborne chemicals) to ensure fresh, healthy air and alert staff when ventilation needs a boost.',qty:'31 units',unit:'$300 – $1,000',total:'$9,300 – $31,000'},
    {num:'03',tag:'Power',title:'Energy Meters (Submeters)',desc:'Monitor real-time electricity use (kWh) across lighting, HVAC, and equipment circuits to spot energy waste and track running costs.',qty:'20 units',unit:'$300 – $2,000',total:'$6,000 – $40,000'},
    {num:'04',tag:'Occupancy',title:'Xovis People Counters',desc:'Ceiling-mounted 3D stereo-vision sensors that anonymously count headcount, occupancy, and foot traffic flow without capturing personal data.',qty:'46 units',unit:'$1,500 – $3,500',total:'$69,000 – $161,000'}
  ];
  return `<div class="twin-sensors mm-reveal">
    <div class="twin-head"><small>Smart Building IoT · Costing Breakdown</small><h4>Twinview Sensors Overview &amp; Costing</h4></div>
    <div class="twin-grid">${items.map(it=>`<article class="twin-card">
      <div class="twin-top"><span>${it.num}</span><small>${it.tag}</small></div>
      <h5>${it.title}</h5>
      <p>${it.desc}</p>
      <dl class="twin-cost">
        <div><dt>Total Number</dt><dd>${it.qty}</dd></div>
        <div><dt>Per Piece</dt><dd>${it.unit}</dd></div>
        <div class="is-sub"><dt>Total Cost</dt><dd>${it.total}</dd></div>
      </dl>
    </article>`).join('')}</div>
    <div class="twin-totals">
      <div class="twin-tot-meta"><small>Estimated Sensor Deployment</small><b>128 Total Sensors</b></div>
      <div class="twin-tot-nums">
        <div class="twin-tot-box"><span>Min Cost</span><strong>$85,850</strong></div>
        <div class="twin-tot-box is-max"><span>Max Cost</span><strong>$236,650</strong></div>
      </div>
    </div>
  </div>`;
}
function showcase(title,srcs,alt,caps={},desc='',isDraw=false,video=null,mediaVideos={},extraHtml='',clearDraw=false){
  if(!srcs.length&&!video)return '';
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const total=srcs.length+(video?1:0);
  const unit=isDraw?'Process':(total===1?'Space':'Spaces');
  const countLabel=`${String(total).padStart(2,'0')} ${unit}`;
  const rows=srcs.map((s,i)=>{
    const id=(s.match(/\/([^/?]+)\.\w+(?:\?|$)/)||[])[1];
    const c=caps[id];
    const num=String(i+1).padStart(2,'0');
    const heading=c?c[0]:`${title} ${num}`;
    const rawBody=c&&c[1]?c[1]:'';
    const body=Array.isArray(rawBody)?rawBody.map(p=>`<p>${p}</p>`).join(''):(rawBody?`<p>${rawBody}</p>`:'');
    const plainDesc=Array.isArray(rawBody)?rawBody.map(stripHtml).join(' '):stripHtml(rawBody);
    const altTxt=c?`${alt} – ${c[0]}`:alt;
    const fig=`<figure class="zig-media" data-zoom data-src="${escAttr(s)}" data-title="${escAttr(heading)}" data-desc="${escAttr(plainDesc)}" tabindex="0" role="button" aria-label="View ${escAttr(heading)} full size">
        <img src="${s}" alt="${escAttr(altTxt)}" loading="lazy">
        <span class="zig-zoom" aria-hidden="true"><i>⤢</i><span>Click to zoom</span></span>
      </figure>`;
    const vidSrc=mediaVideos&&mediaVideos[id];
    const media=vidSrc
      ?`<div class="zig-stack">
        <div class="zig-vid-wrap"><video src="${escAttr(vidSrc)}" ${reduceMotion?'':'autoplay '}muted loop playsinline controls preload="metadata"></video></div>
        ${fig}
      </div>`
      :fig;
    return `<article class="zig-row${i%2?' rev':''}${isDraw?' is-draw':''}${clearDraw?' is-clear':''}">
      ${media}
      <div class="zig-copy">
        <span class="zig-num">${num}</span>
        <h4>${heading}</h4>
        ${body}
      </div>
    </article>`;
  });
  if(video){
    const vi=srcs.length,vnum=String(vi+1).padStart(2,'0');
    rows.push(`<article class="zig-row${vi%2?' rev':''} is-video">
      <div class="zig-media zig-video">
        <iframe src="https://www.youtube.com/embed/${escAttr(video.id)}?rel=0" title="${escAttr(video.title||'Project video')}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>
      </div>
      <div class="zig-copy">
        <span class="zig-num">${vnum}</span>
        <h4>${video.title||'Full Process Video'}</h4>
        <p>${video.caption||''}</p>
        <a class="zig-yt-btn" href="${escAttr(video.url)}" target="_blank" rel="noopener noreferrer">Watch on YouTube <i class="ico-ne" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6"/></svg></i></a>
      </div>
    </article>`);
  }
  return `<section class="pd-zig"><div class="pd-zig-head"><small>${countLabel}</small><h3>${title}</h3>${desc?`<p class="pd-car-desc">${desc}</p>`:''}</div>${extraHtml}<div class="zig-list">${rows.join('')}</div></section>`;
}
function renderNeerMindmap(){
  return `<section class="pd-mm">
    <div class="pd-zig-head"><small>Narrative Derivation · Research Mindmap</small><h3>How the Narrative Was Derived</h3><p class="pd-car-desc">Tracing the macro-future scenario from seabed mineral demand and coastal urbanisation to Singapore's spatial pressures, culminating in Goodman Arts Centre as a flood-adaptive co-living prototype.</p></div>

    <div class="mm-board mm-reveal">
      <div class="mm-stage-tag">Part 01 · Macro Future Scenario</div>
      <div class="mm-root-wrap">
        <span class="mm-context-pill">Green Future · Less Use of Fossil Fuel</span>
        <div class="mm-root">
          <strong>20,000 Minerals Under the Sea</strong>
          <span>Families We Choose</span>
        </div>
      </div>

      <div class="mm-tree">
        <!-- Branch 1: Urbanisation @ Coastal -->
        <div class="mm-col">
          <div class="mm-node is-head">
            <h5>Urbanisation @ Coastal</h5>
            <ul>
              <li>The need for minerals increases</li>
              <li>Countries start competing → found at the seabed</li>
            </ul>
          </div>
          <div class="mm-arrow"><i>↓</i></div>
          <div class="mm-node">
            <h6>Coastal Area Becomes Urbanised</h6>
            <div class="mm-chips"><span>Offshore mining systems</span><span>Marine infrastructure</span><span>Logistic ports</span></div>
          </div>
          <div class="mm-arrow"><i>↓</i></div>
          <div class="mm-chain">
            <span>Underwater mineral demand</span>
            <em>↓</em>
            <span>Industrial expansion + extraction</span>
            <em>↓</em>
            <span>Environmental damage + emissions</span>
            <em>↓</em>
            <span>Climate change</span>
          </div>
          <div class="mm-arrow"><i>↓</i></div>
          <div class="mm-node is-accent">
            <h6>Sea Level Rise</h6>
            <p>Within the next 100 years, <b>1m of sea level rise</b> leads to unstable weather — and <b>4–5m surges</b> occurring once every 2 months.</p>
            <div class="mm-chips"><span>Storms</span><span>King tides</span><span>Extreme weather</span><span>Monsoon</span></div>
          </div>
        </div>

        <!-- Branch 2: How Does It Affect SG? -->
        <div class="mm-col">
          <div class="mm-node is-head">
            <h5>How Does It Affect SG?</h5>
            <span class="mm-link-tag">← Minerals Distribution</span>
            <ul>
              <li>Shipping traffic intensifies</li>
              <li>Logistics network intensifies</li>
              <li>Ports become more important</li>
            </ul>
          </div>
          <div class="mm-arrow"><span>Reason to choose SG</span><i>↓</i></div>
          <div class="mm-node">
            <h6>Free Trade Market</h6>
            <ul>
              <li>Goods move in &amp; out easily</li>
              <li>Low import / export taxes</li>
              <li>Strong global shipping connections</li>
              <li>Fast logistics &amp; business options</li>
            </ul>
          </div>
          <div class="mm-arrow"><i>↓</i></div>
          <div class="mm-node">
            <h6>Urban Effects @ SG</h6>
            <span class="mm-stat-badge">Denser Population · 8–10 Million</span>
            <ul>
              <li>Coastal areas become more industrialised</li>
              <li>More reclamation projects &amp; expansion towards the sea</li>
              <li>Higher density near ports &amp; waterfronts</li>
            </ul>
          </div>
          <div class="mm-arrow"><span>Due to Coastal Urbanisation</span><i>↓</i></div>
          <div class="mm-node">
            <h6>Social Effects @ SG</h6>
            <ul>
              <li>More migrant workers &amp; global talent</li>
              <li>Expensive private housing</li>
            </ul>
          </div>
          <div class="mm-arrow"><span>Due to Sea Level Rise</span><i>↓</i></div>
          <div class="mm-node is-accent">
            <h6>Land &amp; Spatial Impact @ SG</h6>
            <ul>
              <li>Unstable land</li>
              <li>Less land to build traditional architecture</li>
            </ul>
          </div>
        </div>

        <!-- Branch 3: Shared Living Environment -->
        <div class="mm-col">
          <div class="mm-node is-head">
            <h5>Shared Living Environment</h5>
            <span class="mm-link-tag">← Rising Housing Demand</span>
            <p class="mm-lead-line">Shift towards shared / co-living spaces</p>
            <ul>
              <li>Sharing homes &amp; cluster housing</li>
              <li>Forming chosen communities</li>
              <li>Living collectively in dense urban environments</li>
              <li>Multi-shared spaces</li>
              <li>Co-living communal spaces</li>
            </ul>
          </div>
          <div class="mm-bridge-card">
            <small>Cross-Branch Drivers</small>
            <div class="mm-bridge-row"><b>Coastal Urbanisation</b><span>Minerals distribution →</span><b>Singapore Hub</b></div>
            <div class="mm-bridge-row"><b>Sea Level Rise</b><span>Unstable land →</span><b>Rethink Architecture</b></div>
            <div class="mm-bridge-row"><b>Social Effects @ SG</b><span>Rising housing demand →</span><b>Shared Co-Living</b></div>
          </div>
        </div>
      </div>
    </div>

    <div class="mm-stage-connector"><span>Applied to Site</span><i>↓</i></div>

    <div class="mm-board mm-reveal">
      <div class="mm-stage-tag">Part 02 · Site Synthesis</div>
      <div class="mm-root-wrap">
        <div class="mm-root">
          <strong>Site: Goodman Arts Centre</strong>
          <span>Eastern Coastal Zone · Singapore</span>
        </div>
      </div>

      <div class="mm-tree">
        <!-- Site Branch 1 -->
        <div class="mm-col">
          <div class="mm-node is-head">
            <h5>Sea Level Rise</h5>
            <ul>
              <li>Relatively near the Eastern Coastal Zone</li>
              <li>Weaker side for future flooding vulnerability</li>
              <li>Low-lying terrain</li>
            </ul>
          </div>
          <div class="mm-arrow"><i>↓</i></div>
          <div class="mm-node">
            <h6>Higher &amp; More Frequent Flooding Risks</h6>
            <div class="mm-chips"><span>Seasonal flooding</span><span>Lasts several days to a few weeks</span></div>
          </div>
          <div class="mm-arrow"><i>↓</i></div>
          <div class="mm-node is-accent">
            <h6>Amphibious Adaptation</h6>
            <ul>
              <li>Buildings must adapt to floating systems</li>
              <li>Adapt to frequent flooding as part of everyday life</li>
            </ul>
          </div>
        </div>

        <!-- Site Branch 2 -->
        <div class="mm-col">
          <div class="mm-node is-head">
            <h5>Urbanisation @ Coastal</h5>
            <ul>
              <li>Goodman Arts Centre becomes surrounded by denser development</li>
              <li>Art spaces evolve into mixed-use community hubs</li>
            </ul>
          </div>
        </div>

        <!-- Site Branch 3 -->
        <div class="mm-col">
          <div class="mm-node is-head">
            <h5>Shared Living</h5>
            <span class="mm-link-tag">Goodman Open Community Fits</span>
            <ul>
              <li>Shared living environment</li>
              <li>Artist co-living environment</li>
              <li>Social gathering landscapes</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mm-converge">
        <div class="mm-converge-bar"><span>Because of this</span></div>
        <div class="mm-synthesis">
          <small>Design Thesis</small>
          <h4>Goodman becomes the ideal prototype for a future flood-adaptive communal living environment shaped by sea level rise and changing social structures.</h4>
        </div>
        <div class="mm-arrow"><span>Cultivation</span><i>↓</i></div>
        <div class="mm-outcomes">
          <div><b>01</b><span>Becomes a Form of Survival</span></div>
          <div><b>02</b><span>Self-Sustaining Living</span></div>
          <div><b>03</b><span>Community Living</span></div>
          <div><b>04</b><span>Flood Adaptation</span></div>
        </div>
      </div>
    </div>
  </section>`;
}
const AALAYAM_MATERIALS=[
  {id:'teak',name:'Rich Teakwood',cat:'surfaces',catLabel:'Walls & Floors',origin:'Burma & South India',where:['All Interior Floorings','Ceilings'],
   desc:'Dense, naturally oil-rich tropical hardwood used across all interior floorings and ceilings in Aalayam, prized for its deep honey grain, termite resistance, and warm patina that deepens over decades.',
   stats:[['Cooling',78],['Durability',96],['Craft Heritage',95]],
   tex:'mat-teak',
   links:[['About Teakwood','https://en.wikipedia.org/wiki/Teak']]},
  {id:'carved',name:'Carved Timber Detail',cat:'craft',catLabel:'Craft & Accents',origin:'Karaikudi Woodcraft',where:['Door Lintels','Courtyard Brackets','Feature Panels'],
   desc:'Hand-chiselled floral and botanical relief motifs inspired by Karaikudi artisans, bringing storytelling, shadow play, and artisanal warmth to thresholds.',
   stats:[['Cooling',70],['Durability',90],['Craft Heritage',100]],
   tex:'mat-carved',
   links:[['Chettinad Architecture','https://en.wikipedia.org/wiki/Chettinad_architecture']]},
  {id:'slats',name:'Timber Ceiling Slats',cat:'structure',catLabel:'Structure & Roof',origin:'Contemporary Tropical Craft',where:['Verandah Soffits','Dining Ceiling','Suite Canopies'],
   desc:'Linear timber battens that soften acoustics, filter dappled sunlight, and create a calm rhythmic canopy bridging traditional warmth with modern minimalism.',
   stats:[['Cooling',84],['Durability',88],['Craft Heritage',82]],
   tex:'mat-slats',
   links:[['About Timber Louvres','https://en.wikipedia.org/wiki/Louver']]},
  {id:'terracotta',name:'Terracotta Roof Tile',cat:'structure',catLabel:'Structure & Roof',origin:'Mangalore Clay Craft',where:['Pitched Courtyard Roof','Deep Overhangs'],
   desc:'Kiln-fired interlocking clay tiles engineered for heavy monsoon rains and passive thermal insulation — keeping the rooms beneath naturally cool.',
   stats:[['Cooling',95],['Durability',92],['Craft Heritage',96]],
   tex:'mat-terracotta',
   links:[['About Mangalore Tiles','https://en.wikipedia.org/wiki/Mangalore_tiles']]},
  {id:'brass',name:'Hammered Antique Brass',cat:'craft',catLabel:'Craft & Accents',origin:'South Indian Metalwork',where:['Oonjal Swing Chains','Pendant Lamps','Trim Accents'],
   desc:'Hand-beaten brass with subtle dimpled facets that catch warm evening light, developing a rich living patina that celebrates age and touch.',
   stats:[['Cooling',65],['Durability',94],['Craft Heritage',94]],
   tex:'mat-brass',
   links:[['About Brass','https://en.wikipedia.org/wiki/Brass']]},
  {id:'marble',name:'Veined Marble',cat:'craft',catLabel:'Craft & Accents',origin:'Classic Heritage Stone',where:['Kitchen Island Countertop'],
   desc:'Polished cream marble threaded with warm ochre-gold veins, used exclusively as the kitchen island top surface — adding a cool, luminous focal point that balances the rich timber floorings.',
   stats:[['Cooling',94],['Durability',90],['Craft Heritage',88]],
   tex:'mat-marble',
   links:[['About Marble','https://en.wikipedia.org/wiki/Marble']]},
  {id:'stone',name:'Natural Stone Paving',cat:'surfaces',catLabel:'Walls & Floors',origin:'Cleft Natural Sandstone',where:['Arrival Court','Open-to-Sky Courtyard','Garden Paths'],
   desc:'Textured cleft stone slabs that offer slip-resistant grip during tropical rain and ground the outdoor arrival experience in raw earthiness.',
   stats:[['Cooling',88],['Durability',98],['Craft Heritage',86]],
   tex:'mat-stone',
   links:[['About Sandstone','https://en.wikipedia.org/wiki/Sandstone']]},
  {id:'stucco',name:'Textured Stucco Plaster',cat:'surfaces',catLabel:'Walls & Floors',origin:'Chettinad Lime Plaster',where:['Interior & Courtyard Walls','Archways'],
   desc:'Breathable hand-trowelled matte lime plaster inspired by traditional egg-white Chettinad walls — naturally regulating indoor humidity and softening glare.',
   stats:[['Cooling',92],['Durability',85],['Craft Heritage',95]],
   tex:'mat-stucco',
   links:[['About Lime Plaster','https://en.wikipedia.org/wiki/Lime_plaster']]},
  {id:'textile',name:'Traditional Woven Textile',cat:'craft',catLabel:'Craft & Accents',origin:'Chettinad Handloom',where:['Lounge Cushions','Swing Throws','Suite Accents'],
   desc:'Earthy terracotta and warm cream geometric weaves celebrating South Indian handloom heritage while adding tactile softness for guests.',
   stats:[['Cooling',80],['Durability',78],['Craft Heritage',98]],
   tex:'mat-textile',
   links:[['Chettinad Handloom','https://en.wikipedia.org/wiki/Chettinad_cotton']]},
  {id:'jute',name:'Natural Jute Weave',cat:'surfaces',catLabel:'Walls & Floors',origin:'Sustainable Plant Fibre',where:['Bedroom Rugs','Reading Nooks','Courtyard Lounge'],
   desc:'Chunky braided natural jute rugs that introduce organic warmth, barefoot comfort, and biodegradable sustainability across guest rooms.',
   stats:[['Cooling',82],['Durability',76],['Craft Heritage',84]],
   tex:'mat-jute',
   links:[['About Natural Jute','https://en.wikipedia.org/wiki/Jute']]},
  {id:'hardware',name:'Antique Brass Hardware',cat:'craft',catLabel:'Craft & Accents',origin:'Turned Heritage Metalwork',where:['Door Knobs','Cabinet Pulls','Swing Finials'],
   desc:'Solid turned antique brass fittings designed to be touched every day — small tactile rituals that connect guests to the craft of the house.',
   stats:[['Cooling',60],['Durability',96],['Craft Heritage',92]],
   tex:'mat-hardware',
   links:[['Chettinad Heritage','https://en.wikipedia.org/wiki/Chettinad']]}
];
const AALAYAM_COLORS=[
  {name:'Warm Ivory',hex:'#E5D5BE'},
  {name:'Ochre Mustard',hex:'#C89236'},
  {name:'Terracotta Clay',hex:'#A8442C'},
  {name:'Deep Teak',hex:'#63341C'},
  {name:'Courtyard Green',hex:'#4D5E43'},
  {name:'Burnished Brass',hex:'#A88842'}
];
function renderAalayamMaterials(){
  const cnt=k=>k==='all'?AALAYAM_MATERIALS.length:AALAYAM_MATERIALS.filter(m=>m.cat===k).length;
  const cats=[['all','All Materials',cnt('all')],['structure','Structure & Roof',cnt('structure')],['surfaces','Walls & Floors',cnt('surfaces')],['craft','Craft & Accents',cnt('craft')]];
  return `<section class="pd-mat" data-mat-studio>
    <div class="pd-zig-head">
      <small>03 Process · Interactive Material Studio</small>
      <h3>Material Selection</h3>
      <p class="pd-car-desc">Tap any material to inspect its Chettinad heritage, see where it lives in Aalayam, shift the tropical daylight mood, or open real-life architectural references.</p>
    </div>
    <div class="mat-toolbar">
      <div class="mat-filters" role="tablist" aria-label="Filter materials">
        ${cats.map(([k,lbl,cnt],i)=>`<button type="button" class="mat-pill${i===0?' active':''}" data-mat-cat="${k}" role="tab" aria-selected="${i===0}">${lbl} <span>${cnt}</span></button>`).join('')}
      </div>
      <div class="mat-moods" role="group" aria-label="Lighting mood">
        <button type="button" class="mat-mood active" data-mat-mood="sun">☀ Morning</button>
        <button type="button" class="mat-mood" data-mat-mood="rain">🌧 Monsoon</button>
        <button type="button" class="mat-mood" data-mat-mood="dusk">🕯 Lantern</button>
      </div>
    </div>
    <div class="mat-stage mood-sun" data-mat-stage>
      <div class="mat-grid" data-mat-grid>
        ${AALAYAM_MATERIALS.map((m,i)=>`<button type="button" class="mat-card${i===0?' active':''}" data-mat-id="${m.id}" data-cat="${m.cat}">
          <span class="mat-swatch ${m.tex}" aria-hidden="true"></span>
          <span class="mat-meta"><b>${m.name}</b><small>${m.catLabel}</small></span>
        </button>`).join('')}
      </div>
      <aside class="mat-detail" data-mat-detail aria-live="polite"></aside>
    </div>
    <div class="mat-footer">
      <div class="mat-palette">
        <span class="mat-pal-lbl">Colour Palette <small>(click to copy)</small></span>
        <div class="mat-drops">
          ${AALAYAM_COLORS.map(c=>`<button type="button" class="mat-drop" data-copy-hex="${c.hex}" title="Copy ${c.name} (${c.hex})"><i style="background:${c.hex}"></i><span>${c.name}</span><em>${c.hex}</em></button>`).join('')}
        </div>
      </div>
      <button type="button" class="mat-board-btn" data-zoom data-src="assets/g/aalayam/07.jpg?v=10" data-title="Aalayam — Physical Material Board" data-desc="Full flatlay of Chettinad-inspired timber, terracotta, marble, brass, stone, stucco, jute, and handloom textiles.">⤢ View Full Material Board</button>
    </div>
  </section>`;
}
function bindAalayamMaterials(container){
  const studio=container.querySelector('[data-mat-studio]');
  if(!studio)return;
  const stage=studio.querySelector('[data-mat-stage]');
  const detail=studio.querySelector('[data-mat-detail]');
  const cards=[...studio.querySelectorAll('.mat-card')];
  const renderDetail=id=>{
    const m=AALAYAM_MATERIALS.find(x=>x.id===id)||AALAYAM_MATERIALS[0];
    cards.forEach(c=>c.classList.toggle('active',c.dataset.matId===m.id));
    detail.innerHTML=`
      <div class="mat-hero-sw ${m.tex}"><span>${m.origin}</span></div>
      <small class="mat-d-cat">${m.catLabel}</small>
      <h4>${m.name}</h4>
      <p>${m.desc}</p>
      <div class="mat-where"><small>Used in Aalayam</small><div>${m.where.map(w=>`<span>${w}</span>`).join('')}</div></div>
      <div class="mat-stats">${m.stats.map(([lbl,val])=>`<div class="mat-stat"><div><span>${lbl}</span><b>${val}%</b></div><i style="--v:${val}%"></i></div>`).join('')}</div>
      <div class="mat-links">${m.links.map(([lbl,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${lbl} <i class="ico-ne" aria-hidden="true"><svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6"/></svg></i></a>`).join('')}</div>`;
  };
  cards.forEach(c=>c.addEventListener('click',()=>renderDetail(c.dataset.matId)));
  studio.querySelectorAll('[data-mat-cat]').forEach(btn=>btn.addEventListener('click',()=>{
    const cat=btn.dataset.matCat;
    studio.querySelectorAll('[data-mat-cat]').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-selected',b===btn)});
    let firstVis=null;
    cards.forEach(c=>{
      const show=cat==='all'||c.dataset.cat===cat;
      c.hidden=!show;
      if(show&&!firstVis)firstVis=c;
    });
    const curActive=cards.find(c=>c.classList.contains('active')&&!c.hidden);
    if(!curActive&&firstVis)renderDetail(firstVis.dataset.matId);
  }));
  studio.querySelectorAll('[data-mat-mood]').forEach(btn=>btn.addEventListener('click',()=>{
    studio.querySelectorAll('[data-mat-mood]').forEach(b=>b.classList.toggle('active',b===btn));
    stage.classList.remove('mood-sun','mood-rain','mood-dusk');
    stage.classList.add('mood-'+btn.dataset.matMood);
  }));
  studio.querySelectorAll('[data-copy-hex]').forEach(btn=>btn.addEventListener('click',()=>{
    const hex=btn.dataset.copyHex,em=btn.querySelector('em');
    if(navigator.clipboard)navigator.clipboard.writeText(hex).catch(()=>{});
    em.textContent='Copied!';
    btn.classList.add('copied');
    setTimeout(()=>{em.textContent=hex;btn.classList.remove('copied')},1200);
  }));
  renderDetail(AALAYAM_MATERIALS[0].id);
}
function openSubproject(parentKey,subId){
  const parent=PROJECTS[parentKey];if(!parent||!parent.subprojects)return;
  const idx=parent.subprojects.findIndex(x=>x.id===subId);if(idx<0)return;
  const sub=parent.subprojects[idx],nextSub=parent.subprojects[(idx+1)%parent.subprojects.length];
  openKey=parentKey;openSub=subId;pd.classList.add('is-sub');
  clearPdTimers();
  pd.querySelector('.pd-close').textContent=`← Back to ${parent.title}`;
  pdBody.innerHTML=`
   <header class="pd-hero" style="background-image:url(${sub.cover})"><div class="pd-hero-in">
     <h1>${sub.title}</h1><p>${sub.meta}</p></div></header>
   <section class="pd-intro"><div class="pd-text"><small>${parent.title} · ${sub.num}</small><h2>${sub.title}</h2>${parent.tags?`<ul class="tagrow">${parent.tags.map(t=>`<li>${t}</li>`).join('')}</ul>`:''}</div>
     <div class="pd-text"><p>${sub.summary}</p></div></section>
   ${showcase('Spaces & Renders',sub.spaces,sub.title,parent.captions,'',false)}
   ${showcase('Process & Plans',sub.drawings,sub.title,parent.captions,'',true)}
   <footer class="pd-next"><a class="pd-conv dark" href="#" data-back-parent><i>←</i> <span>Back to ${parent.title}</span></a><div class="pd-next-col"><a href="#" data-sub-next="${nextSub.id}">${nextSub.title} →</a></div></footer>`;
  pdBody.querySelector('[data-back-parent]').addEventListener('click',e=>{e.preventDefault();openProject(parentKey)});
  pdBody.querySelector('[data-sub-next]').addEventListener('click',e=>{e.preventDefault();openSubproject(parentKey,nextSub.id)});
  bindZoomables(pdBody);
  bindAalayamMaterials(pdBody);
  pd.scrollTop=0;
  pio&&pio.disconnect();
  pio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');pio.unobserve(e.target)}}),{root:pd,threshold:.08});
  pdBody.querySelectorAll('.pd-text,.pd-zig-head,.zig-row').forEach(el=>pio.observe(el));
  pd.querySelector('.pd-close').focus({preventScroll:true});
}
function openProject(key,from){
  closeMobileNav();
  const p=PROJECTS[key];if(!p)return;openKey=key;openSub=null;pd.classList.remove('is-sub');lastFocus=from||lastFocus;
  pd.querySelector('.pd-close').textContent='← Back to projects';
  const nk=ORDER[(ORDER.indexOf(key)+1)%ORDER.length];
  const src=i=>`assets/g/${key}/${String(i).padStart(2,'0')}.jpg?v=16`;
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroMedia=p.heroVideo?`<video class="pd-hero-vid${p.heroSharp?' sharp':''}" src="${p.heroVideo}" poster="assets/p/${key}.jpg?v=6" ${reduceMotion?'':'autoplay '}muted loop playsinline preload="metadata"></video><div class="pd-vid-ctrls"><button type="button" class="pd-vid-btn" data-vid-play>${reduceMotion?'Play':'Pause'}</button></div>`:'';
  const bodyContent=p.subprojects
    ?`<section class="sub-list">${p.subprojects.map((s,i)=>`<article class="sub-row${i%2?' rev':''}" data-sub="${s.id}" tabindex="0" role="button" aria-label="Open ${s.title}"><div class="sub-img"><img src="${s.cover}" alt="${s.title}"></div><div class="sub-copy"><span class="sub-num">${s.num}</span><h3>${s.title}</h3><p>${s.summary}</p><span class="sub-cta">Explore Project <i>→</i></span></div></article>`).join('')}</section>`
    :(p.sections?p.sections.map(s=>showcase(s.title,s.imgs,p.title+' – '+s.title,p.captions,(p.sectionDesc||{})[s.title]||'',/draw|plan|elev|sect/i.test(s.title))).join(''):showcase('Spaces',p.spaces.map(src),p.title,p.captions,'',false,null,p.mediaVideos||{})+(p.hasMindmap?renderNeerMindmap():'')+showcase('Process',p.drawings.map(src),p.title,p.captions,'',true,p.video||null,p.mediaVideos||{},p.hasSensors?renderTwinviewSensors():'',!!p.clearDraw)+(p.hasMaterials?renderAalayamMaterials():''));
  pdBody.innerHTML=`
   <header class="pd-hero${p.heroFade?' has-fade':''}" style="background-image:url(assets/p/${key}.jpg?v=9)">${heroMedia}<div class="pd-hero-in">
     ${p.highlighted?'<span class="hl in-ov">Highlighted Project</span>':''}
     <h1>${p.title}</h1><p>${p.meta}</p></div></header>
   <section class="pd-intro"><div class="pd-text"><small>About the project</small><h2>${p.title}</h2>${p.tags?`<ul class="tagrow">${p.tags.map(t=>`<li>${t}</li>`).join('')}</ul>`:''}</div>
     <div class="pd-text">${p.story.map(t=>`<p>${t}</p>`).join('')}</div></section>
   ${bodyContent}
   <footer class="pd-next"><a class="pd-conv dark" href="#contact"><span>Start a conversation</span> <i>→</i></a><div class="pd-next-col"><small>Next project</small><a href="#" data-next="${nk}">${PROJECTS[nk].title} →</a></div></footer>`;
  clearPdTimers();
  pdBody.querySelectorAll('[data-sub]').forEach(row=>{
    row.addEventListener('click',()=>openSubproject(key,row.dataset.sub));
    row.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openSubproject(key,row.dataset.sub)}});
  });
  bindZoomables(pdBody);
  bindAalayamMaterials(pdBody);
  const hv=pdBody.querySelector('.pd-hero-vid');
  if(hv){
    const pb=pdBody.querySelector('[data-vid-play]');
    pb.addEventListener('click',()=>{if(hv.paused){hv.play().catch(()=>{});pb.textContent='Pause'}else{hv.pause();pb.textContent='Play'}});
    if(p.heroFade){
      const hero=pdBody.querySelector('.pd-hero');
      let prevT=0;
      hv.addEventListener('timeupdate',()=>{
        if(hv.currentTime<prevT-1){hero.classList.remove('has-fade');void hero.offsetWidth;hero.classList.add('has-fade')}
        prevT=hv.currentTime;
      });
    }
    if(!reduceMotion)hv.play().catch(()=>{pb.textContent='Play'});
  }
  pdBody.querySelector('[data-next]').addEventListener('click',e=>{e.preventDefault();pd.scrollTo(0,0);openProject(nk)});
  pdBody.querySelector('.pd-conv').addEventListener('click',e=>{e.preventDefault();closeProject(false);document.getElementById('contact').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
  pd.scrollTop=0;document.body.classList.add('lock');pd.classList.add('open');pd.removeAttribute('aria-hidden');
  pio&&pio.disconnect();
  pio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');pio.unobserve(e.target)}}),{root:pd,threshold:.08});
  pdBody.querySelectorAll('.pd-text,.pd-zig-head,.zig-row,.sub-row,.mm-reveal').forEach(el=>pio.observe(el));
  pd.querySelector('.pd-close').focus({preventScroll:true});
}
function closeProject(restoreFocus=true){
  if(!openKey)return;
  closeLightbox();
  if(openSub){openProject(openKey);return}
  clearPdTimers();pdBody.querySelectorAll('video').forEach(v=>v.pause());pdBody.querySelectorAll('iframe').forEach(f=>{f.src=f.src});pd.classList.remove('open');pd.setAttribute('aria-hidden','true');
  document.body.classList.remove('lock');const i=ORDER.indexOf(openKey);openKey=null;go(i);
  restoreFocus&&lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true});
}
const thSec=document.getElementById('thesis');if(thSec)bindZoomables(thSec);
pd.querySelector('.pd-close').addEventListener('click',()=>closeProject());
document.querySelectorAll('[data-open]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();openProject(el.dataset.open,el)}));

// ---- Role flipper ----
(()=>{
const roles=['An Architect','A 3D Visualiser','A Creative Explorer','A Designer'];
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
