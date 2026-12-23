(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const A='/boetsch-propiedades/assets/',MAIN='56993343428';
const nf=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.'),wa=(n,t)=>`https://wa.me/${n}?text=${encodeURIComponent(t)}`;
const ALL=window.PROPS,PROJ=['4621','3794'],P=ALL.filter(p=>!PROJ.includes(p.id));
const SECT=['Santa María de Manquehue','Lo Curro','Vitacura','Lo Barnechea','Las Condes','Cachagua'];
const land=p=>p.tipo==='Sitio'||p.tipo==='Parcela';
const st={tipo:'',sector:'',max:''};let shown=7;

/* opciones */
const opt=(a)=>a.map(([v,t])=>`<option value="${v}">${t}</option>`).join('');
const T=[['Casa','Casas','una casa'],['Departamento','Departamentos','un departamento'],['Terreno','Terrenos','un terreno']];
const M=[30000,40000,55000,70000,100000].map(n=>[n,'UF '+nf(n)]);
const hits=o=>P.filter(p=>(!o.tipo||(o.tipo==='Terreno'?land(p):p.tipo===o.tipo))&&(!o.sector||p.s===o.sector)&&(!o.max||p.uf<=+o.max));
const read=f=>({tipo:f.tipo.value,sector:f.sector.value,max:f.max.value});
const go=s=>$(s).scrollIntoView();
let pick=null;const shut=()=>{if(pick){pick.parentNode.classList.remove('on');pick.remove();pick=null}};
$$('[data-search]').forEach(f=>{
  f.tipo.innerHTML=opt([['','Todas'],...T.map(([v,t])=>[v,t])]);
  f.sector.innerHTML=opt([['','Todos los sectores'],...SECT.map(s=>[s,s])]);
  f.max.innerHTML=opt([['','Sin tope'],...M]);
  f.addEventListener('change',()=>set(read(f)));
  f.addEventListener('submit',e=>{e.preventDefault();shut();set(read(f));go('#propiedades')});
  /* con mouse, lista propia; con teclado o dedo, el selector nativo */
  $$('select',f).forEach(s=>{
    s.addEventListener('mousedown',e=>{
      if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
      e.preventDefault();s.focus({preventScroll:true});const b=s.parentNode,was=b.classList.contains('on');shut();if(was)return;
      pick=document.createElement('div');pick.className='pick';pick.setAttribute('aria-hidden','true');
      pick.innerHTML=[...s.options].map(o=>{const n=hits({...st,[s.name]:o.value}).length;return `<div data-v="${o.value}" class="${o.value===s.value?'sel':''}${n?'':' nil'}">${o.text}<small>${n}</small></div>`}).join('');
      const r=b.getBoundingClientRect();if(r.bottom+400>innerHeight&&r.top>400)pick.classList.add('up');
      pick.onmousedown=e=>{e.preventDefault();const d=e.target.closest('[data-v]');if(d){s.value=d.dataset.v;shut();s.dispatchEvent(new Event('change',{bubbles:true}))}};
      b.append(pick);b.classList.add('on');
    });
    s.addEventListener('blur',shut);s.addEventListener('keydown',shut);
  });
});
addEventListener('scroll',()=>pick&&pick.parentNode.closest('.ask')&&shut(),{passive:true});
document.addEventListener('mousedown',e=>{if(pick&&!e.target.closest('.field'))shut()});
function set(o){Object.assign(st,o);shown=7;draw()}

/* listado */
const row=(a,b)=>b?`<div><dt>${a}</dt><dd>${b}</dd></div>`:'';
const specs=p=>row('Construidos',land(p)?'':p.m+' m²')+row('Terreno',land(p)?(p.st||p.m)+' m²':p.ter&&p.ter+' m²')+row('Terraza',p.terr&&p.terr+' m²')+row('Dormitorios',p.dor)+row('Baños',p.ba);
const brief=p=>[land(p)?`${p.st||p.m} m² de terreno`:`${p.m} m²`,p.dor&&p.dor+' dormitorios',p.ba&&p.ba+' baños'].filter(Boolean).join(', ');
const ARR=d=>`<svg viewBox="0 0 44 15" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"${d<0?' style="transform:scaleX(-1)"':''}><path d="M0 7.5h43M36 1l7 6.5-7 6.5"/></svg>`;
const place=p=>p.s===p.t?p.com:p.s;
const card=(p,c)=>`<a class="p ${c}" href="#casa-${p.id}"><span class="im"><img loading="lazy" src="${A}p/${p.id}-${c?'0':'s'}.webp" alt="${p.t}, ${p.s}"></span><h3>${p.t}</h3><span class="m">${place(p)}</span><span class="t"><span>${brief(p)}</span><b>UF ${nf(p.uf)}</b></span></a>`;
const lede=p=>{let o='';for(const s of p.d.split(/(?<=[.!])\s+/)){if(o&&(o+s).length>210)break;o+=s+' '}return o.trim()};
function feature(p){
  const el=$('.feat');el.hidden=!p;if(!p){el.innerHTML='';return}
  el.innerHTML=`<div class="shots"><a href="#casa-${p.id}" tabindex="-1" aria-hidden="true"><img src="${A}p/${p.id}-0.webp" width="1120" height="840" alt=""></a>
  <div class="ctl"><button type="button" aria-label="Foto anterior">${ARR(-1)}</button><span aria-live="polite">1 de ${p.f}</span><button type="button" aria-label="Foto siguiente">${ARR(1)}</button></div></div>
  <div class="info"><h3>${p.t}</h3><p class="m">${place(p)}</p>${p.d?`<p class="d">${lede(p)}</p>`:''}<dl>${specs(p)}</dl><p class="uf">UF ${nf(p.uf)}</p><a class="lnk" href="#casa-${p.id}">Ver la propiedad</a></div>`;
  let i=0;const a=$('.shots a',el),n=$('.ctl span',el),[l,r]=$$('.ctl button',el);
  const to=async k=>{i=(k+p.f)%p.f;const m=new Image(1120,840);m.alt='';m.src=`${A}p/${p.id}-${i}.webp`;n.textContent=`${i+1} de ${p.f}`;const w=i;try{await m.decode()}catch{}if(w!==i)return;m.className='in';a.append(m);setTimeout(()=>{while(a.children.length>1&&a.lastChild!==a.firstChild&&a.firstChild!==m)a.firstChild.remove()},700)};
  l.onclick=()=>to(i-1);r.onclick=()=>to(i+1);
}
function draw(){
  const r=hits(st),f=r.length&&r.length!==2,rest=f?r.slice(1,shown):r.slice(0,shown);
  $$('[data-search]').forEach(q=>{for(const k in st){q[k].value=st[k];const v=q[k].parentNode;$('.v',v).textContent=q[k].selectedOptions[0].text;v.classList.toggle('set',!!st[k])}});
  feature(f?r[0]:null);
  $('.grid').innerHTML=r.length?rest.map(p=>card(p,r.length===2?'w6':'')).join(''):
   `<div class="none"><h3>No tenemos una propiedad publicada con esas características</h3><p>Cuéntenos qué busca y le avisamos cuando aparezca.</p><a class="lnk" target="_blank" rel="noopener" href="${wa(MAIN,`Hola, busco ${st.tipo?st.tipo.toLowerCase():'una propiedad'}${st.sector?' en '+st.sector:''}${st.max?' hasta UF '+nf(st.max):''}.`)}">Escribir por WhatsApp</a></div>`;
  const c=r.length===1?'1 propiedad':`${r.length} propiedades`;
  $('.count').textContent=r.length?c:'Sin resultados';$('.ask .btn').textContent=r.length?'Ver '+c:'Ver propiedades';
  $('.more').hidden=r.length<=shown;
}
$('.more').onclick=()=>{const n=shown-1;shown+=9;const y=scrollY;draw();scrollTo({top:y,behavior:'instant'});$$('.grid .p')[n]?.focus({preventScroll:true})};
/* segunda foto al pasar el mouse */
$('.grid').addEventListener('pointerover',e=>{const c=e.target.closest('.p');if(!c||c.dataset.h||e.pointerType!=='mouse')return;c.dataset.h=1;const m=new Image;m.alt='';m.className='alt';m.onload=()=>$('.im',c).append(m);m.src=`${A}p/${c.hash.slice(6)}-1.webp`});
$('.sectors').innerHTML=SECT.map(s=>`<li><a href="#propiedades" data-s="${s}">${s}<svg viewBox="0 0 44 15" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M0 7.5h43M36 1l7 6.5-7 6.5"/></svg></a></li>`).join('');
$('.sectors').onclick=e=>{const a=e.target.closest('a');if(a)set({tipo:'',max:'',sector:a.dataset.s})};
draw();

/* evaluación */
const tf=$('#tasar');tf.sector.innerHTML=[...SECT,'Otro sector'].map(s=>`<option>${s}</option>`).join('');
tf.addEventListener('submit',e=>{e.preventDefault();const n=tf.nota.value.trim();open(wa(MAIN,`Hola, soy ${tf.nombre.value.trim()}. Quisiera evaluar una propiedad.\nTipo: ${tf.tipo.value}\nSector: ${tf.sector.value}${n?'\n'+n:''}`),'_blank','noopener')});

/* ficha */
const D=$('.ficha');let pushed=false;
function ficha(){
  const p=ALL.find(p=>'#casa-'+p.id===location.hash);
  if(!p){if(D.open)D.close();return}
  D.innerHTML=`<button class="x" aria-label="Cerrar ficha"><svg viewBox="0 0 18 18" stroke="#fff" stroke-width="1.5" aria-hidden="true"><path d="M1 1l16 16M17 1L1 17"/></svg></button>
  <div class="gal" tabindex="0" aria-label="Fotos">${Array.from({length:p.f},(_,i)=>`<img ${i>1?'loading="lazy"':''} width="1120" height="840" src="${A}p/${p.id}-${i}.webp" alt="${p.t}, foto ${i+1} de ${p.f}">`).join('')}</div>
  <div class="dat"><h2 id="ft">${p.t}</h2><p class="loc">${[...new Set([p.s,p.com])].join(', ')}</p><p class="uf">UF ${nf(p.uf)}</p>
  <dl>${specs(p)}</dl>
  ${p.d?`<p class="d">${p.d}</p>`:'<p class="d"></p>'}${p.v?`<a class="lnk" target="_blank" rel="noopener" href="https://youtu.be/${p.v}">Ver el video</a>`:''}
  <a class="btn" target="_blank" rel="noopener" href="${wa(p.ag?p.ag[1]:MAIN,`Hola, quisiera información sobre ${p.t} (código ${p.id}).`)}">Consultar por WhatsApp</a>
  <p class="cod">${p.ag?`Le responde ${p.ag[0]}. `:''}Código ${p.id}</p></div>`;
  if(!D.open){D.showModal();document.documentElement.style.overflow='hidden'}
  D.scrollTop=0;$('.x',D).onclick=()=>D.close();
}
document.addEventListener('click',e=>{if(e.target.closest('a[href^="#casa-"]'))pushed=true});
D.addEventListener('close',()=>{document.documentElement.style.overflow='';if(location.hash.startsWith('#casa-')){if(pushed)history.back();else history.replaceState(null,'',location.pathname)}pushed=false});
addEventListener('hashchange',ficha);ficha();

/* menú */
const top=$('.top'),bg=$('.burger');
const menu=o=>{top.classList.toggle('menu',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú');document.documentElement.style.overflow=o?'hidden':''};
bg.onclick=()=>menu(!top.classList.contains('menu'));$('#menu').onclick=e=>{if(e.target.closest('a'))menu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&top.classList.contains('menu')){menu(false);bg.focus()}});

/* escena */
const sc=$('.scene'),pin=$('.pin'),rg=$('.range'),h1=$('.scene h1'),ask=$('.ask'),second=$('.second'),calm=matchMedia('(prefers-reduced-motion:reduce)');
const cl=(x,a,b)=>Math.min(1,Math.max(0,(x-a)/(b-a))),io=t=>t*t*(3-2*t);let ly=0,tick=false;
function frame(){
  tick=false;const y=scrollY,end=sc.offsetHeight;
  top.classList.toggle('solid',y>end-90);top.classList.toggle('hide',y>end&&y>ly+2);if(Math.abs(y-ly)>2)ly=y;
  if(calm.matches){top.classList.toggle('dia',y<innerHeight*.5);ask.inert=second.inert=false;return}
  const vh=pin.offsetHeight,p=cl(y,0,(end-vh)*.9),s=pin.style,m=io(cl(p,0,.8)),so=cl(p,.48,.78);
  s.setProperty('--up',(-m*(rg.offsetTop-vh*.165)).toFixed(1)+'px');s.setProperty('--sink',(io(cl(p,0,.5))*vh*.25).toFixed(1)+'px');
  s.setProperty('--dia',(1-io(cl(p,.06,.42))).toFixed(3));s.setProperty('--ask',(1-cl(p,.02,.16)).toFixed(3));s.setProperty('--so',so.toFixed(3));
  top.classList.toggle('dia',p<.2);
  h1.style.visibility=p>.44?'hidden':'';ask.inert=p>.16;ask.style.visibility=p>.16?'hidden':'';second.classList.toggle('on',so>0);second.inert=so<.5;
}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(frame)}},{passive:true});addEventListener('resize',frame);frame();
})();
