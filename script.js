{
const EN=document.documentElement.lang==='en';
const T=EN?{in:'Emails, PDFs, drawings',out:'Done in your ERP'}:{in:'Mejl, PDF:er, ritningar',out:'Klart i affärssystemet'};

// Hero scene: a falu-red works hall; a belt carries messy paperwork in and finished orders out.
const box=document.getElementById('sceneBox');
const s=document.getElementById('scene');
const mq=matchMedia('(prefers-reduced-motion: reduce)');
const SP=118,SPEED=34;
let items=[],G=null,off=0,lastT=0,raf=0;
const seeded=n=>{let x=n;return()=>{x=x*16807%2147483647;return(x-1)/2147483646}};
const paper=r=>{
  const rot=(r()*24-12).toFixed(1);
  if(r()<0.35)return `<g transform="rotate(${rot} 0 -11)"><rect x="-16" y="-22" width="32" height="22" rx="2" fill="#fff" stroke="#8a847c" stroke-width="1.2"/><path d="M-16 -22 L0 -10 L16 -22" fill="none" stroke="#8a847c" stroke-width="1.2"/></g>`;
  let l='';
  for(let k=0;k<4;k++){const y=-26+k*6;const w=10+r()*8;l+=`<path d="M-8 ${y} q${(w/4).toFixed(1)} -2 ${(w/2).toFixed(1)} 0 t${(w/2).toFixed(1)} 0" fill="none" stroke="#9b958d" stroke-width="1.3"/>`}
  return `<g transform="rotate(${rot} 0 -16)"><rect x="-12" y="-32" width="24" height="32" rx="1.5" fill="#fff" stroke="#8a847c" stroke-width="1.2"/>${l}</g>`;
};
const card=`<rect x="-17" y="-26" width="34" height="26" rx="2.5" fill="#fff" stroke="#8a847c" stroke-width="1.2"/><path d="M-17 -20 v-3.5 a2.5 2.5 0 0 1 2.5 -2.5 h29 a2.5 2.5 0 0 1 2.5 2.5 v3.5 Z" fill="#e3a72f"/><path d="M-7 -10 l5 5 l10 -10" fill="none" stroke="#a3281c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
const yAt=(b,a,c,f,x)=>b-a*Math.sin(x/170+f)-c*Math.sin(x/61+f*2);
const draw=()=>{
  const W=box.clientWidth,H=box.clientHeight;
  if(!W||!H)return;
  const g=Math.round(H*0.8);
  const hw=Math.round(Math.min(Math.max(W*0.46,250),580));
  const hx=Math.round((W-hw)/2);
  const hh=Math.round(Math.min(H*0.44,250));
  const hy=g-hh;
  const tn=hw>420?5:4,tw=hw/tn,rh=Math.round(Math.min(hh*0.26,58));
  const dw=Math.round(Math.max(hw*0.13,40)),dh=Math.round(Math.min(hh*0.36,70));
  const dl=hx+Math.round(hw*0.06),dr=hx+hw-Math.round(hw*0.06)-dw;
  G={W,g,hx,hw};
  const r=seeded(7);
  const hill=(b,a,c,f)=>{let d=`M0 ${H} L0 ${yAt(b,a,c,f,0).toFixed(1)}`;for(let x=20;x<=W+20;x+=20)d+=` L${x} ${yAt(b,a,c,f,x).toFixed(1)}`;return d+` L${W+20} ${H} Z`};
  const fb=g-H*0.40,nb=g-H*0.27;
  let pines='';
  for(let i=0,n=Math.ceil(W/16)+1;i<n;i++){
    const x=i*16+r()*10,y=yAt(nb,10,6,1.3,x)+8,h=22+r()*30,w=h*0.42;
    pines+=`<path d="M${x.toFixed(1)} ${(y-h).toFixed(1)} L${(x+w/2).toFixed(1)} ${y.toFixed(1)} L${(x-w/2).toFixed(1)} ${y.toFixed(1)} Z" fill="var(--pine)" opacity="${(0.72+r()*0.28).toFixed(2)}"/>`;
  }
  const cx=hx+Math.round(hw*0.74),cw=Math.max(14,Math.round(hw*0.06)),ct=hy-Math.round(hh*0.62);
  let smoke='';
  for(let k=0;k<4;k++)smoke+=`<circle cx="${cx+cw/2+k*14}" cy="${ct-12-k*16}" r="${7+k*4}" fill="var(--smoke)" opacity="${(0.55-k*0.12).toFixed(2)}"/>`;
  const wall=`M${hx} ${hy} h${hw} v${hh} h${-hw} Z M${dl} ${g} v${-dh} h${dw} v${dh} Z M${dr} ${g} v${-dh} h${dw} v${dh} Z`;
  let roof='';
  for(let i=0;i<tn;i++){const x0=hx+i*tw;roof+=`<path d="M${x0.toFixed(1)} ${hy} V${hy-rh} L${(x0+tw).toFixed(1)} ${hy} Z" fill="var(--roof)"/><rect x="${(x0+3).toFixed(1)}" y="${hy-rh+8}" width="6" height="${rh-10}" fill="var(--win)"/>`}
  const ww=26,wht=Math.round(Math.min(34,hh*0.22)),gap=18;
  const span=dr-(dl+dw)-24,nw=Math.max(0,Math.min(6,Math.floor((span+gap)/(ww+gap))));
  const wx0=dl+dw+12+(span-(nw*ww+(nw-1)*gap))/2,wy=hy+Math.round(hh*0.47);
  let wins='';
  for(let i=0;i<nw;i++){const x=Math.round(wx0+i*(ww+gap));wins+=`<rect x="${x}" y="${wy}" width="${ww}" height="${wht}" fill="var(--win)" stroke="var(--trim)" stroke-width="3"/><path d="M${x+ww/2} ${wy} v${wht} M${x} ${wy+wht/2} h${ww}" stroke="var(--trim)" stroke-width="2"/>`}
  const sw=Math.round(Math.min(hw*0.5,260)),sh=Math.round(Math.max(26,Math.min(hw*0.09,44))),sx=hx+(hw-sw)/2,sy=hy+Math.round(hh*0.12);
  const fs=Math.max(14,Math.round(sh*0.6));
  let rollers='';
  for(let x=8;x<W;x+=24)rollers+=`<circle cx="${x}" cy="${g-6}" r="3.5" fill="#6b655e"/>`;
  let legs='';
  for(let x=40;x<W;x+=120)legs+=`<rect x="${x}" y="${g}" width="6" height="12" fill="var(--belt)"/>`;
  const cnt=Math.ceil((W+SP)/SP)+2,rr=seeded(11);
  let its='';
  for(let i=0;i<cnt;i++)its+=`<g class="it"><g>${paper(rr)}</g><g style="display:none">${card}</g></g>`;
  let labels='';
  if(W>=760){
    const ly=g+Math.round((H-g)/2)+5;
    const lab=(x,t)=>`<text x="${x}" y="${ly}" text-anchor="middle" fill="#f1ede6" font-size="14" font-weight="600" font-family="Archivo, sans-serif">${t}</text>`;
    labels=lab(Math.round(hx/2),T.in)+lab(Math.round((hx+hw+W)/2),T.out);
  }
  s.innerHTML=`<defs>
<linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient>
<pattern id="boards" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="1.4" height="10" fill="#000" opacity=".16"/></pattern>
<linearGradient id="shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#skyG)"/>
<circle cx="${Math.round(W*0.85)}" cy="${Math.round(H*0.2)}" r="${Math.round(Math.min(30,H*0.08))}" fill="var(--sun)"/>
<path d="${hill(fb,16,8,0.4)}" fill="var(--hill2)"/>
<path d="${hill(nb,10,6,1.3)}" fill="var(--hill1)"/>
${pines}
${smoke}
<rect x="${cx}" y="${ct}" width="${cw}" height="${g-ct}" fill="var(--brick)"/>
<rect x="${(cx+cw*0.6).toFixed(1)}" y="${ct}" width="${(cw*0.4).toFixed(1)}" height="${g-ct}" fill="#000" opacity=".2"/>
<rect x="${cx-3}" y="${ct}" width="${cw+6}" height="7" fill="var(--roof)"/>
<rect x="${hx}" y="${hy}" width="${hw}" height="${hh}" fill="var(--interior)"/>
<rect x="0" y="${g}" width="${W}" height="${H-g}" fill="var(--ground)"/>
${legs}
<rect x="0" y="${g-12}" width="${W}" height="12" fill="var(--belt)"/>
<rect x="0" y="${g-12}" width="${W}" height="2" fill="#5a554f"/>
${rollers}
<g id="items">${its}</g>
<path d="${wall}" fill="var(--red)" fill-rule="evenodd"/>
<path d="${wall}" fill="url(#boards)" fill-rule="evenodd"/>
<path d="${wall}" fill="url(#shade)" fill-rule="evenodd"/>
<rect x="${hx}" y="${hy}" width="7" height="${hh}" fill="var(--trim)"/>
<rect x="${hx+hw-7}" y="${hy}" width="7" height="${hh}" fill="var(--trim)"/>
<path d="M${dl-2} ${g} V${g-dh-2} H${dl+dw+2} V${g} M${dr-2} ${g} V${g-dh-2} H${dr+dw+2} V${g}" fill="none" stroke="var(--trim)" stroke-width="4"/>
${wins}
<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" fill="var(--trim)"/>
<text x="${hx+hw/2}" y="${sy+sh/2}" text-anchor="middle" dominant-baseline="central" fill="#a3281c" font-size="${fs}" font-weight="800" letter-spacing=".12em" font-family="Archivo, sans-serif">BRUKET</text>
<rect x="${hx-6}" y="${hy-5}" width="${hw+12}" height="7" fill="var(--roof)"/>
${roof}
${labels}`;
  items=[...s.querySelectorAll('.it')].map(el=>({el,m:el.children[0],n:el.children[1]}));
};
const place=()=>{
  if(!G||!items.length)return;
  const mid=G.hx+G.hw/2,L=items.length*SP;
  items.forEach((it,i)=>{
    const x=((i*SP+off)%L+L)%L-SP;
    it.el.setAttribute('transform',`translate(${x.toFixed(1)} ${G.g-12})`);
    const neat=x>mid;
    it.m.style.display=neat?'none':'';
    it.n.style.display=neat?'':'none';
  });
};
const tick=t=>{
  if(lastT)off+=Math.min(t-lastT,100)/1000*SPEED;
  lastT=t;
  place();
  raf=requestAnimationFrame(tick);
};
const start=()=>{
  cancelAnimationFrame(raf);
  lastT=0;
  if(mq.matches){place();return}
  raf=requestAnimationFrame(tick);
};
const sceneRO=new ResizeObserver(()=>{draw();place()});
sceneRO.observe(box);
mq.addEventListener('change',start);
start();

// Language switch keeps the section you jumped to (both pages share section ids).
for(const a of document.querySelectorAll('.lang a:not([aria-current])')){
  a.addEventListener('click',e=>{
    if(!location.hash)return;
    e.preventDefault();
    location.href=a.href.split('#')[0]+location.hash;
  });
}

// Copy the contact address.
const btn=document.getElementById('copy');
const addr=document.getElementById('addr');
const label=btn.textContent;
btn.addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(addr.textContent.trim());btn.textContent=btn.dataset.done}
  catch(e){const sel=getSelection();const rg=document.createRange();rg.selectNodeContents(addr);sel.removeAllRanges();sel.addRange(rg);btn.textContent=btn.dataset.fail}
  setTimeout(()=>{btn.textContent=label},2500);
});
}
