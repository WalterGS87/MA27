import { STANDALONE_CSS, STANDALONE_READONLY_JS } from "./standaloneTemplate.js";

let initialized = false;

export function runMundoAtomicoEngine(data) {
  if (initialized) return;
  initialized = true;
  (()=>{
'use strict';
const id=s=>document.getElementById(s),all=s=>Array.from(document.querySelectorAll(s)),parse=s=>JSON.parse(id(s).textContent);
const draft=!!id('editor'),sourceRoot=draft?id('root').cloneNode(true):null;
const db=data.catalog,images={},original=structuredClone(data.story),key='mundo-atomico-ensayo-v1';
const safe=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=k=>'<svg aria-hidden="true" class="ico"><use href="#'+k+'"/></svg>';
const outward='<svg class="diag" aria-hidden="true"><use href="#flecha"/></svg>';
const issue=n=>db.issues[n-1],getPic=k=>images[k]||'/img/'+k+'.webp';
document.addEventListener('error',e=>{
 const img=e.target;
 if(!(img instanceof HTMLImageElement))return;
 const src=img.getAttribute('src');
 if(!src||src.startsWith('data:'))return;
 const tries=Number(img.dataset.retry||0);
 if(tries<3){
  img.dataset.retry=String(tries+1);
  const base=src.split('?')[0];
  setTimeout(()=>{img.src=base+'?r='+(tries+1)+'&t='+Date.now()},350*(tries+1)*(tries+1));
 }
},true);
const ref=(n,text)=>'<a href="'+issue(n).url+'" target="_blank" rel="noopener noreferrer">'+text+'</a>';
const basic=t=>String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const fold=t=>basic(t)
 .replace(/\b(?:c n (?:de la )?e a|cnea)\b/g,'cnea').replace(/\bi a m e\b/g,'iame').replace(/\bi a\b/g,'ia')
 .replace(/\bpulqui (?:ii|2)\b/g,'pulqui ii').replace(/\bcybernet/g,'cibernet').replace(/radioactiv/g,'radiactiv')
 .replace(/\balberto einstein\b/g,'albert einstein').replace(/\bev(it)?a (?:maria )?duarte(?: de peron)?\b/g,'eva peron')
 .replace(/\bevita\b/g,'eva peron').replace(/\bia\b/g,'inteligencia artificial').replace(/\blunar(es)?\b/g,'luna').replace(/\bee uu\b/g,'estados unidos');
const stops=new Set('por del las de a la los el y sobre al en un una para con que cual se habla aparece mencionan menciona donde hay encuentro revista notas nota fasciculo numero'.split(' '));
function words(t){
 let full=fold(t).split(' ').filter(Boolean),keep=full.filter(x=>!stops.has(x));
 return keep.length?keep:full;
}
const singular=s=>s==='mujeres'?'mujer':s==='luces'?'luz':s.length<5?s:s.replace(/([lnrd])es$/,'$1').replace(/([aeiou])s$/,'$1');
const toKeys=t=>words(t).map(singular);
const dictionary=new Map();
const categories={n:'física nuclear',g:'',p:'',m:'medicina salud',i:'',l:'',a:'',q:'química',c:'arte cultura',f:'física',v:'transporte',b:'biología',d:'matemática',h:'historia'};
const covers=['Telescopio bajo un cielo estrellado','Figura humana entre industrias y una explosión','Figura de túnica clara sobre el globo terrestre','Un avión naranja, una nube y un rectángulo de lluvia','Retrato de Juan Domingo Perón','Una figura de perfil y una copa junto a la palabra yodo','Edificio iluminado con órbitas sobre la entrada','Esferas metálicas enlazadas','Una mano extrae un mineral de una vagoneta','Una gota de petróleo entre tuberías','Una familia sobre un libro bajo el microscopio','Un perfil hecho de tiras de película','Cerebro en un gran perfil con siluetas humanas','Una manzana atravesada por líneas de colores','Cirujanos en el interior de un corazón','Un ojo detrás de una pantalla transparente','Una mano junto a un dispositivo con ramificaciones luminosas','Grandes engranajes sobre una escena industrial','Una instalación de investigación rodeada de órbitas','Estructura de bloques en una excavación','Una planta conectada con instrumental de laboratorio','Retrato de Albert Einstein','Paloma con una cinta de banderas y órbitas'];
const interiors={
'4-51':['El problema de la lluvia artificial','Cráneo, cardo y tierra seca en la apertura del artículo de Walter Georgii.'],
'4-52':['Cómo se forma una nube','Diagrama de una nube con anotaciones de alturas y temperaturas.'],
'5-22':['Cybernética','Dos fotografías de equipos de cálculo y sus operadores al pie del artículo.'],
'21-60':['El calculador electrónico Gamma','Máquina de cálculo y su cable sobre fondo celeste y crema.'],
'11-89':['Los próximos viajes interplanetarios','Tres naves en las proximidades de la Luna, ilustración al pie de la nota.'],
'11-91':['Abre nuevos horizontes','Cuatro fotos circulares de pruebas de propulsión alrededor de una mesa de control.'],
'14-27':['Cómo calcula la máquina electrónica','Explicaciones de la suma en el sistema binario y anotaciones al margen.'],
'4-5':['El anuncio de Huemul','Foto de Juan Perón y Ronald Richter en la página del anuncio.'],
'5-8':['Periodistas en Huemul','Fotografía del desembarco de periodistas en la isla.'],
'7-16':['Los trabajos en la isla Huemul','Comienzo del artículo y vista aérea de la isla.'],
'7-17':['Ronald Richter','Retrato de Richter junto al texto sobre Huemul.'],
'2-23':['Cómo se proyectó el Pulqui II','Apertura de la nota con el nombre del avión destacado en perspectiva.'],
'4-83':['El vuelo del Pulqui II','Fotografías de un avión en tierra y en vuelo.']
};
const show=data.muestra,oldPages=new Set(Object.keys(interiors));
Object.assign(interiors,show.pages);
for(const {n,idx} of db.issues){
 interiors[n+'-'+idx]??=['Sumario del n.º '+n,'Sumario y créditos de Mundo Atómico, n.º '+n+'.'];
}
const records={};
const base=(n,p,title,alt)=>({n,p,title,alt,id:n+'-'+p,art:n+'-'+p,loc:p===1?'Tapa':'Pág. '+p});
db.issues.forEach(i=>{records[i.n+'-1']=base(i.n,1,'Tapa del n.º '+i.n,covers[i.n-1])});
Object.entries(interiors).forEach(([k,[t,a]])=>{let [n,p]=k.split('-').map(Number);records[k]=base(n,p,t,a)});
const rows=db.issues.flatMap(i=>i.rows.map(([p,title,author,cat,kw,note,pdf,tags],j)=>{
 const place=i.n+'-'+p;
 const k=oldPages.has(place)||['5-90','7-91','8-91'].includes(place)?place:'r'+i.n+'-'+j;
 const groups=Array.from(cat,c=>db.tags[c]).join(' · ');
 const name='N.º '+i.n;
 const loc=pdf?'Pág. '+p+(pdf===p?'':' · PDF '+pdf):'Sin localizar';
 const heading=fold(title+' '+author),primary=new Set(toKeys(heading));
 const tagsText=tags.join(' ');
 const fallback=Array.from(cat,c=>categories[c]).join(' ');
 const tokens=toKeys([title,author,i.date,kw,note,tagsText,fallback].join(' '));
 const keys=new Set(tokens);
 const item={id:k,pageArt:interiors[place]?place:null,n:i.n,p,title,author,cat,note,pdf,tags,heading,primary,tokens,keys,groups,name,loc};
 for(const label of tags){
  const index=basic(label);
  if(!dictionary.has(index))dictionary.set(index,{label,key:fold(label),initial:/^\d/.test(index)?'0–9':index.charAt(0).toUpperCase(),refs:[]});
  dictionary.get(index).refs.push(item);
 }
 if(!records[k])records[k]={...item,art:item.pageArt||i.n+'-1',alt:interiors[place]?.[1]||covers[i.n-1]};
 return item;
}));
const vocabulary=new Set(rows.flatMap(r=>r.tokens));
const named=['title','deck','intro','question','statement','author','journal'];
function valid(b){return b&&Array.isArray(b.items)&&b.items.length<=600&&new Set(b.items.map(x=>x.id)).size===b.items.length&&b.items.every(x=>Object.hasOwn(records,x.id)&&typeof x.title==='string'&&typeof x.text==='string')&&named.every(k=>typeof b[k]==='string')}
const siteName=document.querySelector('meta[name="application-name"]')?.content||'Mundo Atómico 2.7';
const pageTitle=()=>{const t=story.title.trim();return t&&t!==siteName?t+' · '+siteName:siteName};
let story=original;
if(draft)try{
 const data=JSON.parse(localStorage.getItem(key));
 if(valid(data)){
  if(data.title==='El futuro era atómico'||data.title==='mundoatomico2.7')data.title=siteName;
  story=data;
 }
}catch{}
const has=k=>story.items.some(x=>x.id===k);
function marker(k){if(!draft)return '';const label=has(k)?'Quitar de mi curaduría':'Agregar a mi curaduría';return '<button class="mark" data-add="'+k+'" aria-label="'+label+'" title="'+label+'" aria-pressed="'+has(k)+'">'+icon('marca')+'</button>'}
// El ancho real de las notas determina el avance, también en la copia descargable.
const carril=id('essay'),navNotas=id('navNotas'),anterior=id('notaAnterior'),siguiente=id('notaSiguiente');
function medirNotas(){
 const total=story.items.length;
 const [a,b]=carril.children;
 const paso=b?b.getBoundingClientRect().left-a.getBoundingClientRect().left:0;
 const limite=Math.max(0,carril.scrollWidth-carril.clientWidth);
 const ultimo=paso>0?Math.round(limite/paso):0;
 const inicio=ultimo?Math.min(ultimo,Math.max(0,Math.round(carril.scrollLeft/paso))):0;
 return {total,paso,limite,ultimo,inicio}
}
function estadoNotas(){
 const {total,limite,ultimo,inicio}=medirNotas(),visibles=total-ultimo;
 navNotas.hidden=ultimo===0;
 carril.tabIndex=ultimo?0:-1;
 anterior.disabled=carril.scrollLeft<=1;
 siguiente.disabled=carril.scrollLeft>=limite-1;
 if(!ultimo)return;
 const texto=(visibles===1?'Nota '+(inicio+1):'Notas '+(inicio+1)+'–'+(inicio+visibles))+' de '+total;
 if(id('rangoNotas').textContent!==texto)id('rangoNotas').textContent=texto;
 navNotas.style.setProperty('--tramo',100*visibles/total+'%');
 const avance=Math.max(0,Math.min(1,carril.scrollLeft/limite));
 navNotas.style.setProperty('--avance',100*avance*ultimo/visibles+'%')
}
function moverNotas(accion){
 const {paso,inicio,ultimo,limite}=medirNotas();
 const destino=accion==='Home'?0:accion==='End'?ultimo:inicio+accion;
 const left=Math.max(0,Math.min(limite,paso*destino));
 const reducido=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 carril.scrollTo({left,behavior:reducido?'auto':'smooth'})
}
anterior.onclick=()=>moverNotas(-1);
siguiente.onclick=()=>moverNotas(1);
carril.addEventListener('scroll',estadoNotas,{passive:true});
carril.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||navNotas.hidden)return;
 if(!['Home','End','ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();
 if(e.target!==carril)carril.focus({preventScroll:true});
 moverNotas(e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:e.key)
});
if('ResizeObserver' in window)new ResizeObserver(estadoNotas).observe(carril);
window.addEventListener('resize',estadoNotas);

// En pantallas táctiles se conserva el desplazamiento del navegador.
let arrastre=null;
carril.addEventListener('pointerdown',e=>{
 if(e.pointerType!=='mouse'||e.button!==0||navNotas.hidden||!e.target.closest('.sheet'))return;
 arrastre={id:e.pointerId,x:e.clientX,origen:carril.scrollLeft,activo:false}
});
carril.addEventListener('pointermove',e=>{
 if(e.pointerId!==arrastre?.id)return;
 if(!(e.buttons&1)){finArrastre(e);return}
 const delta=arrastre.x-e.clientX;
 if(!arrastre.activo){
  if(Math.abs(delta)<6)return;
  arrastre.activo=true;
  ocultarAnticipo();
  carril.setPointerCapture(e.pointerId);
  carril.classList.add('arrastrando')
 }
 carril.scrollLeft=arrastre.origen+delta
});
function finArrastre(e){
 if(e.pointerId!==arrastre?.id)return;
 const inicio=arrastre;
 arrastre=null;
 if(!inicio.activo)return;
 const delta=carril.scrollLeft-inicio.origen;
 const {paso}=medirNotas();
 const avance=Math.abs(delta)>Math.min(52,paso*.2)?Math.sign(delta)*Math.max(1,Math.round(Math.abs(delta)/paso)):0;
 carril.classList.remove('arrastrando');
 if(paso)carril.scrollTo({left:(Math.round(inicio.origen/paso)+avance)*paso,behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
}
for(const ev of ['pointerup','pointercancel','lostpointercapture'])carril.addEventListener(ev,finArrastre);
function paintStory(){
 const title=story.title.trim()||siteName;
 document.title=pageTitle();
 id('mainTitle').classList.toggle('custom',title!==siteName);
 id('mainTitle').textContent=title;
 Object.entries({bajada:'deck',pregunta:'question',entrada:'intro',statement:'statement',firma:'author',credit:'author'}).forEach(([k,v])=>id(k).textContent=story[v]);
 carril.innerHTML=story.items.map((x,j)=>{
 const m=records[x.id],i=issue(m.n),isRef=m.id.startsWith('r')&&!m.pageArt;
 return '<article class="piece" aria-label="Nota '+(j+1)+' de '+story.items.length+'"><button class="sheet" data-view="'+m.art+'" aria-label="Ampliar '+safe(m.alt)+'"><img draggable="false" loading="lazy" src="'+getPic(m.art)+'" alt="'+safe(m.alt)+'">'+icon('ampliar')+'</button><div class="source">'+ref(m.n,'N.º '+m.n+' · '+i.date+' · '+m.loc)+marker(m.id)+'</div><h3>'+safe(x.title||m.title)+'</h3><p>'+safe(x.text)+'</p>'+(isRef?'<p class="small">Se muestra la tapa del fascículo. '+safe(m.author?'Firma de la nota: '+m.author+'.':'')+'</p>':'')+'</article>';
 }).join('')||(draft?'<p>Elegí una tapa o una referencia del archivo para comenzar tu ensayo.</p>':'');
 estadoNotas()
}
const trio=[16,11,4,22,15];
function showFan(index){
 let n=trio[index];
 id('covers').innerHTML='<button class="selectedCover crop'+n+'" data-view="'+n+'-1" aria-label="Ampliar tapa del n.º '+n+'"><img src="'+getPic(n+'-1')+'" fetchpriority="high" alt="'+covers[n-1]+'">'+icon('ampliar')+'</button>';
 id('issueCap').textContent='Tapa n.º '+n+'  /  '+issue(n).date.slice(-4);
 all('#switch button').forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
}
for(const [name,k] of Object.entries({corazon:'15-1',luna:'11-89',lluvia:'4-1'}))id(name).src=getPic(k);
id('switch').innerHTML=trio.map((n,j)=>'<button data-rotate="'+j+'" aria-label="Elegir tapa del n.º '+n+'"></button>').join('');
const viewer=id('viewer');
// Los índices vinculan cada firma con el texto, la página y el tipo de colaboración.
const anticipo=id('anticipo'), ficha=id('ficha');
const cabeceraFicha=i=>'Año '+i.ficha.volume+(i.ficha.special?' · '+i.ficha.special:'');
const fechaFicha=i=>i.date[0].toUpperCase()+i.date.slice(1);
const editorFicha=()=>safe(db.editorial.name)+' · '+safe(db.editorial.city);
const lineasFicha=i=>i.rows.filter(r=>r[2]).map(([p,title,author])=>({p,title,author,role:i.ficha.roles[p]})).concat(i.ficha.extra||[]).sort((a,b)=>a.p-b.p);
const firmasFicha=i=>[...new Set(lineasFicha(i).filter(r=>!r.role&&r.author!=='Redacción').map(r=>r.author))];
function avancesFicha(i){
 const firmas=firmasFicha(i);
 return firmas.slice(0,4).join(', ')+(firmas.length>4?', entre otras firmas.':'.')
}
function temasFicha(i){return i.ficha.topics.map(safe).join(' <span class="puntoTema">·</span> ')}
function camposFicha(i,breve){
 const tapa=i.ficha.cover?'<div><dt>Arte de tapa</dt><dd>'+safe(i.ficha.cover)+'</dd></div>':'';
 return '<dl><div><dt>Editorial</dt><dd>'+editorFicha()+'</dd></div>'+
 '<div><dt>Temas principales</dt><dd>'+temasFicha(i)+'</dd></div>'+
 (breve?'<div><dt>Escriben</dt><dd>'+safe(avancesFicha(i))+'</dd></div>':tapa)+'</dl>'
}
id('gallery').innerHTML=db.issues.map(i=>{
 const n=i.n,desc='resumenTomo'+n;
 return '<div class="ejemplar" data-tomo="'+n+'">'+
 '<button class="cover" data-view="'+n+'-1" aria-label="Ampliar la tapa del n.º '+n+'" aria-describedby="'+desc+'"><img src="'+getPic(n+'-1')+'" alt="'+safe(covers[n-1])+'" loading="lazy"></button>'+
 '<button class="pieTapa" data-ficha="'+n+'" aria-label="Ficha editorial del n.º '+n+' de '+i.date.slice(-4)+'" aria-haspopup="dialog" aria-controls="ficha"><b>N.º '+n+'</b><span>'+i.date.slice(-4)+'</span>'+icon('infoTomo')+'</button>'+
 '<span hidden id="'+desc+'">'+safe(covers[n-1])+'. '+fechaFicha(i)+'. '+editorFicha()+'. '+safe(i.ficha.topics.join(', '))+'. Escriben '+safe(avancesFicha(i))+'</span></div>'
}).join('');
function abrirFicha(n){
 const i=issue(n);
 if(viewer.open)viewer.close();
 ocultarAnticipo();
 id('tituloFicha').textContent='Ficha editorial · N.º '+n;
 const lines=lineasFicha(i);
 const credits=lines.map(({p,title,author,role})=>
  '<li><div><b>'+safe(author)+'</b>'+(role?'<span class="tipoFirma">'+safe(role)+'</span>':'')+
  '<p>'+safe(title)+'</p></div><span class="pagFirma">'+(role==='Solo en el sumario'?'':('Pág. '+p))+'</span></li>').join('');
 const index=n+'-'+i.idx;
 id('cuerpoFicha').innerHTML='<div class="datosPortada">'+
  '<button class="miniTapa" data-view="'+n+'-1" aria-label="Ampliar tapa del n.º '+n+'"><img alt="'+safe(covers[n-1])+'" src="'+getPic(n+'-1')+'">'+icon('ampliar')+'</button>'+
  '<div><p class="anioFicha">'+cabeceraFicha(i)+'</p><p class="fechaFicha">'+fechaFicha(i)+'</p>'+camposFicha(i,false)+'</div></div>'+
  '<div class="accionesFicha"><button class="btn border" data-view="'+index+'">'+icon('pagina')+'Sumario original</button>'+
  '<button class="link" data-num="'+n+'">Ver las '+i.rows.length+' referencias</button></div>'+
  '<h3>Quiénes escribieron y colaboraron</h3>'+
  '<p class="criterio">Firmas identificadas en los artículos y el sumario, en orden de página. Cuando difieren, se conserva la firma del artículo.</p>'+
  '<ul class="firmasFicha">'+credits+'</ul>'+
  '<div class="fuentesFicha">Datos de edición según el <a href="'+db.editorial.source+'" target="_blank" rel="noopener noreferrer">Archivo Histórico de Revistas Argentinas</a> y el '+ref(n,'fascículo n.º '+n+' (PDF)')+'.</div>';
 ficha.showModal();
 id('cuerpoFicha').scrollTop=0
}
// El anticipo no captura el puntero. Así se puede recorrer la fila sin que una ficha tape la siguiente zona activa.
let activoFicha=null, demoraFicha=0;
function ocultarAnticipo(){
 clearTimeout(demoraFicha);
 if(activoFicha)activoFicha.classList.remove('enLectura');
 activoFicha=null;
 anticipo.hidden=true
}
function situarFicha(){
 if(!activoFicha||anticipo.hidden)return;
 const b=activoFicha.getBoundingClientRect(),w=anticipo.offsetWidth,h=anticipo.offsetHeight;
 const pageWidth=document.documentElement.clientWidth||innerWidth;
 const x=pageWidth-b.right>=b.left?b.right+14:b.left-w-14;
 const y=b.top+(b.height-h)/2;
 anticipo.style.left=Math.max(10,Math.min(x,pageWidth-w-10))+'px';
 anticipo.style.top=Math.max(10,Math.min(y,innerHeight-h-10))+'px'
}
function mostrarAnticipo(el){
 const i=issue(+(el.dataset.tomo||el.dataset.view.split('-')[0]));
 if(!i||document.querySelector('dialog[open]'))return;
 anticipo.innerHTML='<div class="rotuloFicha">'+icon('infoTomo')+'Ficha editorial<span>'+cabeceraFicha(i)+'</span></div>'+
  '<div class="cabFicha"><b>N.º '+i.n+'</b><span>'+fechaFicha(i)+'</span></div>'+camposFicha(i,true);
 el.classList.add('enLectura');
 anticipo.hidden=false;
 situarFicha()
}
function prepararFicha(el,desdeTeclado=false){
 if(!el||document.querySelector('dialog[open]'))return;
 if(activoFicha===el&&!anticipo.hidden)return;
 ocultarAnticipo();activoFicha=el;
 if(desdeTeclado)mostrarAnticipo(el);
 else demoraFicha=setTimeout(()=>mostrarAnticipo(el),130)
}
const selectorTomo='.ejemplar,.selectedCover,.feature[data-view$="-1"],.sheet[data-view$="-1"]';
document.addEventListener('pointerover',e=>{
 if(e.pointerType==='touch')return;
 const el=e.target.closest(selectorTomo);
 if(el&&!el.contains(e.relatedTarget))prepararFicha(el)
});
document.addEventListener('pointerout',e=>{
 if(activoFicha&&activoFicha.contains(e.target)&&!activoFicha.contains(e.relatedTarget))ocultarAnticipo()
});
document.addEventListener('focusin',e=>{
 const el=e.target.closest(selectorTomo);
 if(el&&e.target.matches(':focus-visible'))prepararFicha(el,true)
});
document.addEventListener('focusout',e=>{
 if(activoFicha&&activoFicha.contains(e.target)&&!activoFicha.contains(e.relatedTarget))ocultarAnticipo()
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&activoFicha){ocultarAnticipo();e.preventDefault();e.stopImmediatePropagation()}
});
document.addEventListener('pointerdown',ocultarAnticipo);
window.addEventListener('blur',ocultarAnticipo);
window.addEventListener('resize',situarFicha);
window.addEventListener('scroll',()=>{
 if(activoFicha?.contains(document.activeElement)&&document.activeElement.matches(':focus-visible'))situarFicha();
 else ocultarAnticipo()
},{passive:true});

function see(k){
 ocultarAnticipo();
 let m=records[k];const n=m.n;
 id('viewlabel').textContent='N.º '+n+' · '+issue(n).date+' · '+m.loc;
 id('photo').src=getPic(m.art);id('photo').alt=m.alt;id('zoom').classList.remove('large');
 const fichaBtn=ficha.open?'':'<button class="vFicha link" data-ficha="'+n+'" aria-haspopup="dialog">'+icon('infoTomo')+'Ficha editorial</button>';
 id('vfoot').innerHTML=ref(n,'Abrir PDF en Drive '+outward)+fichaBtn+'<button class="btn border" data-num="'+n+'">Ver sumario</button>'+marker(k);
 viewer.showModal();id('art').scrollTo(0,0);
}
id('zoom').onclick=()=>{id('zoom').classList.toggle('large');id('art').scrollTo(0,0)};
const q=id('q'),period=id('issue'),cat=id('theme');
function group(label,arr){const g=document.createElement('optgroup');g.label=label;arr.forEach(([t,k])=>g.append(new Option(t,k)));period.append(g)}
group('Años',[1950,1951,1952,1953,1954,1955].map(y=>[y,y]));
group('Fascículos',db.issues.map(i=>['N.º '+i.n+' · '+i.date.slice(-4),'n'+i.n]));
const themes=Object.entries(db.tags).sort((a,b)=>a[1].localeCompare(b[1],'es'));
themes.forEach(([k,v])=>cat.add(new Option(v,k)));
id('allCats').innerHTML=themes.map(([k,v])=>'<button data-theme="'+k+'">'+safe(v)+'</button>').join('');
const shortcuts=['Huemul','Einstein','Oppenheimer','Balseiro','Inteligencia artificial','Perón','Aviación','Viajes espaciales'];
for(const label of shortcuts){
 const key=basic(label);
 const criteria=toKeys(label),refs=rows.filter(m=>criteria.every(w=>m.keys.has(w)));
 if(refs.length&&!dictionary.has(key))dictionary.set(key,{key,label,initial:key[0].toUpperCase(),viaSearch:true,refs});
}
const alphabet=[...dictionary.values()].sort((a,b)=>a.label.localeCompare(b.label,'es',{sensitivity:'base'}));
const letters=[...new Set(alphabet.map(k=>k.initial))];
const picks=['Pulqui II','Evita','CNEA','Inteligencia artificial','Mujeres científicas','Einstein','Petróleo'];
const topicBtn=(label,exact=false)=>'<button '+(exact?'data-tag':'data-query')+'="'+safe(label)+'">'+safe(label)+'</button>';
let current=0,selected='',initial='A';
function listLetter(letter){
 initial=letter;
 all('#letters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.letter===letter));
 id('entries').innerHTML=alphabet.filter(k=>k.initial===letter).map(k=>topicBtn(k.label,!k.viaSearch)).join('');
 id('entries').scrollTop=0;
}
id('letters').innerHTML=letters.map(l=>'<button data-letter="'+safe(l)+'">'+safe(l)+'</button>').join('');
id('dictTitle').textContent='Índice de palabras clave ('+alphabet.length.toLocaleString('es-AR')+')';
function openIndex(){
 id('dictionary').hidden=false;
 listLetter(initial);
 id('dictionary').scrollIntoView({block:'start'});
 id('closeDict').focus({preventScroll:true});
}
function closeIndex(){id('dictionary').hidden=true}
id('closeDict').onclick=()=>{closeIndex();id('archivo').scrollIntoView();q.focus({preventScroll:true})};
function fits(m){return (!cat.value||m.cat.includes(cat.value))&&(!period.value||period.value==='n'+m.n||issue(m.n).date.endsWith(period.value))}
function rank(m,terms,full){
 if(selected)return m.tags.some(label=>basic(label)===selected)?1:0;
 if(!terms.length)return 1;
 let score=1;
 for(const word of terms){
  if(m.primary.has(word))score+=8;
  else if(m.keys.has(word))score+=4;
  else if(word.length>=3&&!vocabulary.has(word)&&m.tokens.some(t=>t.startsWith(word)))score+=1;
  else return 0;
 }
 if(full&&m.heading.includes(full))score+=20;
 return score;
}
function hints(){
 let query=fold(q.value);
 let next=alphabet;
 if(query&&!selected){
  let tokens=words(query);
  next=alphabet.filter(k=>k.key!==query&&tokens.every(w=>k.key.split(' ').some(t=>t.startsWith(w)))&&k.refs.some(fits));
  next.sort((a,b)=>Number(b.key.startsWith(query))-Number(a.key.startsWith(query))||b.refs.length-a.refs.length);
 }else if(!period.value&&!cat.value&&!selected){
  id('hints').innerHTML=picks.map(w=>topicBtn(w)).join('');return;
 }else{
  next=alphabet.filter(k=>k.key!==query&&k.refs.some(m=>fits(m)&&(!selected||m.tags.some(t=>basic(t)===selected))));
  next.sort((a,b)=>b.refs.length-a.refs.length);
 }
 id('hints').innerHTML=next.slice(0,6).map(k=>topicBtn(k.label)).join('');
}
function render(){
 const terms=toKeys(q.value),full=fold(q.value);
 const matches=rows.filter(fits).map(m=>({m,score:rank(m,terms,full)})).filter(h=>h.score).sort((a,b)=>b.score-a.score).map(h=>h.m);
 const last=Math.max(0,Math.ceil(matches.length/7)-1);
 current=Math.min(Math.max(current,0),last);
 const total=matches.length,nums=new Set(matches.map(x=>x.n)).size;
 id('count').textContent=total?total+(total===1?' referencia en ':' referencias en ')+nums+(nums===1?' número':' números'):'Sin coincidencias';
 id('clear').disabled=!cat.value&&!period.value&&!q.value;
 const notice=selected?'<button class="link related" data-query="'+safe(q.value)+'">Incluir coincidencias en títulos, firmas y notas</button>':'';
 id('results').innerHTML=notice+(matches.slice(current*7,current*7+7).map(m=>'<article class="result">'+ref(m.n,'<span>'+m.name+' · PDF '+outward+'</span><small>'+m.loc+'</small>')+'<div><h3>'+safe(m.title)+'</h3><div class="small">'+safe([m.author,issue(m.n).date,m.groups].filter(Boolean).join(' · '))+'</div>'+(m.note?'<p>'+safe(m.note)+'</p>':'')+'<div class="tags">'+m.tags.map(t=>topicBtn(t,true)).join('')+'</div>'+(m.pageArt?'<button class="link" data-view="'+m.pageArt+'">Ver página</button>':'')+'</div>'+marker(m.id)+'</article>').join('')||'<p>Probá con otro término, buscá por apellido o quitá un filtro. El índice A–Z reúne las palabras de la curaduría.</p>');
 id('pag').hidden=!last;id('pg').textContent=(current+1)+' de '+(last+1);id('back').disabled=current===0;id('next').disabled=current===last;
 hints();
}
function restart(){current=0;render()}
q.oninput=()=>{selected='';closeIndex();restart()};
period.onchange=cat.onchange=()=>{closeIndex();restart()};
function reset(value=''){period.value=value;cat.value=q.value=selected='';closeIndex();restart()}
id('clear').onclick=()=>{reset();q.focus({preventScroll:true})};
for(const [name,dir]of [['back',-1],['next',1]])id(name).onclick=()=>{current+=dir;render();id('listtop').scrollIntoView()};
function menu(open){id('menu').hidden=!open;id('showMenu').setAttribute('aria-expanded',open)}
id('showMenu').onclick=()=>menu(id('menu').hidden);
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||document.querySelector('dialog[open]'))return;
 if(!id('menu').hidden){menu(false);id('showMenu').focus()}
 else if(!id('dictionary').hidden)id('closeDict').click();
});
document.addEventListener('click',e=>{
 if(!e.target.closest('#showMenu'))menu(false);
 const b=e.target.closest('button');if(!b)return;
 const x=b.dataset;
 if(x.close!=null)b.closest('dialog').close();
 if(x.rotate!=null)showFan(+x.rotate);
 if(x.ficha)abrirFicha(+x.ficha);
 if(x.view)see(x.view);
 if(x.num){if(viewer.open)viewer.close();if(ficha.open)ficha.close();closeOverlays();reset('n'+x.num);id('archivo').scrollIntoView();period.focus({preventScroll:true})}
 if(x.letter)listLetter(x.letter);
 if(x.index!=null){
  const first=basic(q.value).charAt(0).toUpperCase();
  if(letters.includes(first))initial=first;
  openIndex()
 }
 if(x.search!=null){closeIndex();id('archivo').scrollIntoView();q.focus({preventScroll:true});q.select()}
 if(x.query||x.tag||x.theme){
  if(!b.closest('#hints')){period.value='';cat.value=x.theme||''}
  selected=x.tag?basic(x.tag):'';
  q.value=x.tag||x.query||'';
  closeIndex();restart();id('archivo').scrollIntoView();q.focus({preventScroll:true})
 }
});
paintStory();showFan(0);render();
// Proyección de imágenes impresas. La fuente completa siempre se abre en el visor.
const cine=id('cine'), sala=id('sala'), consultas=id('consultas'), entrada=id('consulta');
// El audio queda fuera de la proyección para que cambiar de pantalla no lo reinicie.
const banda=id('banda'), musica=id('musica'), avisoAudio=id('avisoAudio');
const musicaLectura=musica.cloneNode(true);
musicaLectura.id='musicaLectura';
musicaLectura.hidden=true;
document.body.append(musicaLectura);
banda.volume=.32;
let fueraDeVista=false, audioIniciado=false;
function sincronizarMusica(){
 const suena=!banda.paused&&!banda.ended&&!banda.error;
 const accion=suena?'Pausar música':'Reproducir música';
 for(const control of [musica,musicaLectura]){
  control.setAttribute('aria-pressed',String(suena));
  control.setAttribute('aria-label',accion);
  control.title=accion+' · Nocturnal Analog';
 }
 musicaLectura.hidden=!(audioIniciado&&fueraDeVista&&!sala.open);
}
function avisoMusica(){
 avisoAudio.textContent='No se pudo reproducir la música. Tocá el parlante para volver a intentarlo.';
 avisoAudio.hidden=false;
 sincronizarMusica()
}
async function alternarMusica(){
 avisoAudio.hidden=true;
 if(!banda.paused){banda.pause();return}
 try{
  if(banda.error)banda.load();
  await banda.play()
 }catch(e){if(e.name!=='AbortError')avisoMusica()}
}
musica.onclick=musicaLectura.onclick=alternarMusica;
banda.addEventListener('playing',()=>{audioIniciado=true;avisoAudio.hidden=true;sincronizarMusica()});
for(const evento of ['play','pause','ended'])banda.addEventListener(evento,sincronizarMusica);
banda.addEventListener('error',avisoMusica);
if('IntersectionObserver' in window){
 const observarMusica=new IntersectionObserver(([entry])=>{
  fueraDeVista=!entry.isIntersecting;
  sincronizarMusica()
 });
 observarMusica.observe(musica)
}
const {scenes,questions}=show;
const quiet=window.matchMedia?.('(prefers-reduced-motion: reduce)');
let escena=0, playing=!quiet?.matches, visible=true,elapsed=0,lastBeat=0,hold=0;
const duration=12500, planes=id('planos');
let precarga=null;
function buildPlane(s){
 const [key,,,credit,[x,y,r,b],h,color,warm]=s;
 const plane=document.createElement('div');
 plane.className='fotograma';
 plane.style.setProperty('--azul',color);plane.style.setProperty('--rojo',warm);
 const frame=document.createElement('span');frame.className='negativo';
 const img=new Image();img.alt='';img.draggable=false;
 const calibrate=()=>{
  if(!img.naturalHeight)return;
  frame.style.aspectRatio=(img.naturalWidth*(r-x))/(img.naturalHeight*(b-y))+'';
  plane.classList.add('lista')
 };
 img.onload=calibrate;
 img.style.cssText='width:'+10000/(r-x)+'%;height:'+10000/(b-y)+'%;left:'+(-100*x/(r-x))+'%;top:'+(-100*y/(b-y))+'%';
 img.src=getPic(key);frame.append(img);plane.append(frame);
 if(img.complete)calibrate();
 frame.style.setProperty('--zoom',h);
 return plane;
}
function cue(num,manual=false){
 escena=(num+scenes.length)%scenes.length;
 const s=scenes[escena],[key,title,topic,credit]=s,m=records[key];
 const plane=buildPlane(s);
 for(const p of Array.from(planes.children)){
  p.classList.add('saliendo');
  setTimeout(()=>p.remove(),1300)
 }
 planes.append(plane);
 precarga=new Image();precarga.fetchPriority='low';precarga.src=getPic(scenes[(escena+1)%scenes.length][0]);
 id('tituloPase').textContent=title;
 id('paseAuthor').textContent=credit;
 id('fuentePase').textContent='N.º '+m.n+' · '+m.loc+' · '+issue(m.n).date.slice(-4);
 id('originalPase').dataset.view=key;
 id('preguntaPase').dataset.ask=topic;
 id('preguntaPase').querySelector('span').textContent=questions[topic].q;
 id('nPase').textContent=(escena+1)+' / '+scenes.length;
 all('#pistas button').forEach((b,i)=>b.setAttribute('aria-pressed',i===escena));
 elapsed=0;lastBeat=0;cine.style.setProperty('--progress',0);
 if(manual)wake();
}
id('pistas').innerHTML=scenes.map(([k,t],i)=>'<button aria-label="'+safe(t)+'" title="'+safe(t)+'" data-pase="'+i+'"></button>').join('');
id('pistas').onclick=e=>{let b=e.target.closest('[data-pase]');if(b)cue(+b.dataset.pase,true)};
id('nextPase').onclick=()=>cue(escena+1,true);
id('prevPase').onclick=()=>cue(escena-1,true);
function play(val){
 playing=val;
 let b=id('playPase');b.title=val?'Pausar proyección':'Reproducir proyección';
 b.setAttribute('aria-label',b.title);b.innerHTML=icon(val?'pausa':'reproducir');
 cine.classList.toggle('enPausa',!val);
 lastBeat=0;wake()
}
id('playPase').onclick=()=>play(!playing);
quiet?.addEventListener?.('change',e=>{if(e.matches)play(false)});
function blocked(){return viewer.open||ficha.open||consultas.open||id('editor')?.open}
function clockCycle(){
 const stopped=!playing||document.hidden||(!visible&&!sala.open)||blocked()||cine.querySelector('.proyInfo button:focus-visible');
 cine.classList.toggle('inactiva',!!stopped);
 if(stopped){lastBeat=0;return}
 const now=performance.now();
 if(lastBeat)elapsed+=Math.min(now-lastBeat,350);
 lastBeat=now;
 if(elapsed>=duration)cue(escena+1);
 else cine.style.setProperty('--progress',elapsed/duration)
}
if('IntersectionObserver'in window){
 const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting&&entry.intersectionRatio>.09},{threshold:[0,.1]});
 io.observe(cine)
}
let usingFullscreen=false;
function wake(){
 clearTimeout(hold);cine.classList.remove('limpia');
 if(sala.open&&playing)hold=setTimeout(()=>{if(!blocked()&&!cine.matches(':focus-visible')&&!cine.querySelector(':focus-visible'))cine.classList.add('limpia')},4300)
}
function leaveScreen(){
 if(!sala.open)return;
 sala.close();id('salon').append(cine);
 if(usingFullscreen&&document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});
 usingFullscreen=false;
 cine.classList.remove('limpia');
 id('abrirSala').setAttribute('aria-label','Pantalla completa');
 id('abrirSala').querySelector('span').textContent='Pantalla completa';
 id('abrirSala').focus({preventScroll:true});
 wake()
}
function closeOverlays(){
 if(consultas.open)consultas.close();
 leaveScreen()
}
id('abrirSala').onclick=()=>{
 if(sala.open){leaveScreen();return}
 sala.append(cine);
 id('abrirSala').setAttribute('aria-label','Salir de pantalla completa');
 id('abrirSala').querySelector('span').textContent='Salir';
 sala.showModal();cine.focus({preventScroll:true});
 if(document.fullscreenEnabled&&!document.fullscreenElement){
  document.documentElement.requestFullscreen?.().then(()=>{
   usingFullscreen=true;
   if(!sala.open&&document.fullscreenElement){usingFullscreen=false;document.exitFullscreen().catch(()=>{})}
  }).catch(()=>{})
 }
 wake();
};
document.addEventListener('fullscreenchange',()=>{if(usingFullscreen&&!document.fullscreenElement)leaveScreen()});
sala.oncancel=e=>{e.preventDefault();leaveScreen()};
['pointermove','pointerdown','focusin'].forEach(name=>cine.addEventListener(name,wake));
consultas.addEventListener('close',wake);viewer.addEventListener('close',wake);ficha.addEventListener('close',wake);
let touch;
cine.addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true});
cine.addEventListener('touchend',e=>{
 if(!touch)return;let p=e.changedTouches[0],delta=p.clientX-touch.clientX;
 if(Math.abs(delta)>55&&Math.abs(delta)>Math.abs(p.clientY-touch.clientY)*1.5)cue(escena+(delta>0?-1:1),true);
 touch=null;
},{passive:true});
document.addEventListener('keydown',e=>{
 if(blocked()||(!sala.open&&!cine.contains(e.target)))return;
 wake();
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();cue(escena+(e.key==='ArrowLeft'?-1:1),true)}
 if(e.code==='Space'&&e.target===cine){e.preventDefault();play(!playing)}
});
cue(0);play(playing);setInterval(clockCycle,125);

// Respuestas editoriales y referencias. Las consultas se procesan en este navegador.
const topicsQA=Object.keys(questions);
const chooseBtn=k=>'<button type="button" data-ask="'+k+'">'+safe(questions[k].q)+'</button>';
function moreQuestions(keys,other){
 const seen=new Set([...keys,other]);
 id('recomendadas').innerHTML=keys.map(chooseBtn).join('');
 id('restantes').innerHTML=topicsQA.filter(k=>!seen.has(k)).map(chooseBtn).join('');
 id('todasPreguntas').open=false;
}
function readPage(k){
 const m=records[k];
 return '<button class="qaSource" data-view="'+k+'">'+icon('pagina')+'<span><b>N.º '+m.n+' · '+m.loc+' · '+issue(m.n).date.slice(-4)+'</b>'+safe(m.title)+'</span></button>';
}
function paintAnswer(k){
 const data=questions[k];
 id('respuesta').innerHTML='<p class="qaLabel">Lectura de la revista</p><h3>'+safe(data.q)+'</h3>'+data.a.map(p=>'<p>'+safe(p)+'</p>').join('')+'<h4>Ver las páginas originales</h4><div class="qaSources">'+data.refs.map(readPage).join('')+'</div>';
 const extra=k==='peron'?['humor','ia','luna']:['peron','humor'];
 moreQuestions([...new Set([...data.related,...extra])].filter(x=>x!==k).slice(0,6),k);
}
function readQuestion(k){
 if(!Object.hasOwn(questions,k))return;
 entrada.value='';
 paintAnswer(k);
 if(!consultas.open)consultas.showModal();
 id('lectura').scrollTop=0;id('respuesta').focus({preventScroll:true});
}
document.addEventListener('click',e=>{
 let trigger=e.target.closest('[data-ask]');
 if(trigger)readQuestion(trigger.dataset.ask)
});
const omitQA=new Set('como cual cuales cuando quienes quien porque donde que fue fueron es son eran era durante hacia tenia tuvieron del se los las una los hay las sobre para decia dice cuentan cuenta menciona publica publicaba muestran muestra aparecia aparece aparecian revista revistas puedo ver hablan hablaban habla importancia tuvo libros contenido notas numero numeros busca buscar quiero saber mundo atomico fasciculos fasciculo argentina argentino argentinos segun cosas'.split(' '));
const qWords=t=>words(t).filter(w=>w.length>1&&!omitQA.has(w)).map(singular);
const searchable=topicsQA.map(k=>[k,questions[k].aliases.map(a=>fold(a)),new Set(qWords(questions[k].q))]);
function answerFor(value){
 const txt=' '+fold(value)+' ',tokens=[...new Set(qWords(value))];
 let best=0,winner='';
 for(const [k,aliases,head] of searchable){
  if(fold(value)===fold(questions[k].q))return k;
  const matching=aliases.filter(a=>txt.includes(' '+a+' ')||a.split(' ').every(w=>tokens.includes(singular(w))));
  const hit=Math.max(0,...matching.map(a=>a.length+8*a.split(' ').length));
  const overlap=tokens.filter(t=>head.has(t)).length;
  const score=(hit?100+hit:overlap>=2&&overlap>=.6*tokens.length?60:0)+overlap;
  if(score>best&&score>=60){winner=k;best=score}
 }
 return winner;
}
function matchSources(value){
 const terms=[...new Set(qWords(value))];
 let found=rows.map(r=>{
  const hits=terms.filter(w=>r.keys.has(w)),strong=hits.filter(w=>r.primary.has(w));
  return {r,hits,score:hits.length*4+strong.length}
 }).filter(x=>x.hits.length).sort((a,b)=>b.score-a.score);
 const answer=id('respuesta');
 answer.innerHTML='<p class="qaLabel">Búsqueda en las referencias</p><h3>'+safe(value)+'</h3>';
 if(!found.length){
  answer.innerHTML+='<p>No encontré una respuesta ni referencias para esa consulta. Probá con un apellido, una institución o un tema, por ejemplo «petróleo».</p>';
 }else{
  const items=found.filter(x=>x.hits.length===found[0].hits.length).slice(0,7);
  answer.innerHTML+='<p>No hay una respuesta escrita para esa pregunta. Estas son las referencias que comparten más palabras con tu consulta.</p><div class="qaFind">'+items.map(({r,hits})=>'<article><h4>'+safe(r.title)+'</h4><p>'+safe([r.author,issue(r.n).date].filter(Boolean).join(' · '))+'</p>'+ref(r.n,'N.º '+r.n+' · '+r.loc+' · Abrir PDF')+(r.pageArt?'<button class="link" data-view="'+r.pageArt+'">Ver página</button>':'')+'</article>').join('')+'</div>';
 }
 moreQuestions(['peron','humor','cnea','luna','ia','universidad'],'');
}
id('preguntar').onsubmit=e=>{
 e.preventDefault();const value=entrada.value.trim();
 if(!value){entrada.focus();return}
 const k=answerFor(value);
 if(k)paintAnswer(k);else matchSources(value);
 id('lectura').scrollTop=0;id('respuesta').focus({preventScroll:true});
};

if(!draft)return;
const ed=id('editor');
function status(){
 all('.qty').forEach(e=>e.textContent=story.items.length);
 let n=Array.from(story.journal).length;
 id('chars').textContent=n.toLocaleString('es-AR')+' caracteres con espacios. '+(n<5000?'La consigna 1 pide entre 5.000 y 7.500.':n>7500?'Supera el máximo de 7.500.':'Dentro de la extensión de la consigna 1.');
 id('export').disabled=story.items.length===0;
}
function save(){
 try{localStorage.setItem(key,JSON.stringify(story));id('saveStatus').textContent='Guardado en este navegador'}catch{id('saveStatus').textContent='Sin guardado local. Descargá el proyecto.'}
 status();
}
function populate(){
 all('[data-field]').forEach(e=>{e.value=story[e.dataset.field];e.oninput=()=>{story[e.dataset.field]=e.value;save()}});
 id('exportMessage').textContent='';
 status();
}
function items(){
 id('items').innerHTML=story.items.map((x,j)=>{
 let m=records[x.id];
 return '<article class="item"><div><img src="'+getPic(m.art)+'" alt="'+safe(m.alt)+'"><small>N.º '+m.n+' · '+m.loc+'</small></div><div><label>Título<input data-pos="'+j+'" data-k="title" value="'+safe(x.title)+'" maxlength="275"></label><label>Epígrafe<textarea rows="4" data-pos="'+j+'" data-k="text">'+safe(x.text)+'</textarea></label><div class="bar"><button class="link" data-up="'+j+'" '+(j===0?'disabled':'')+'>Subir</button><button class="link" data-down="'+j+'" '+(j===story.items.length-1?'disabled':'')+'>Bajar</button><button class="link" data-add="'+x.id+'">Quitar</button></div></div></article>'
 }).join('')||'<p>Podés empezar por cualquiera de las páginas del interior.</p>';
 id('interiores').innerHTML=Object.keys(interiors).map(k=>'<button data-add="'+k+'" aria-pressed="'+has(k)+'"><img src="'+getPic(k)+'" alt="'+safe(records[k].alt)+'">N.º '+records[k].n+' · '+records[k].loc+'<br>'+(has(k)?'Quitar':'Agregar')+'</button>').join('');
}
function tab(k){
 all('.panel').forEach(x=>x.hidden=x.id!==k);
 all('[data-tab]').forEach(b=>{b.classList.toggle('on',b.dataset.tab===k);b.setAttribute('aria-pressed',b.dataset.tab===k)});
 ed.querySelector('.work').scrollTop=0;
}
function refresh(){paintStory();render();items();status()}
ed.onclose=()=>{paintStory();render()};
let toastTime;
function add(k){
 const m=records[k],found=has(k);
 if(found){story.items=story.items.filter(i=>i.id!==k)}
 else {story.items.push({id:k,title:m.title,text:m.note||m.alt})}
 save();refresh();
 if(viewer.open)viewer.querySelector('.mark').outerHTML=marker(k);
 if(!viewer.open&&!ed.open){
  id('toast').textContent=found?'Se quitó de tu recorrido.':'Se agregó a Mi curaduría.';
  clearTimeout(toastTime);toastTime=setTimeout(()=>id('toast').textContent='',2000)
 }
}
id('items').oninput=e=>{let a=e.target.dataset;if(a.k){story.items[+a.pos][a.k]=e.target.value;save()}};
id('addArt').onclick=()=>{id('interiores').hidden=!id('interiores').hidden;id('addArt').textContent=id('interiores').hidden?'Elegir páginas del interior':'Ocultar páginas'};
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn)return;
 const d=btn.dataset;
 if(d.open){populate();items();ed.showModal();tab(btn.closest('#relato')?'t2':'t1')}
 if(d.tab)tab(d.tab);
 if(d.go){ed.close();id(d.go).scrollIntoView()}
 if(d.add)add(d.add);
 if(d.up!=null||d.down!=null){
  const j=+(d.up??d.down),k=j+(d.up!=null?-1:1);
  if(k<0||k>=story.items.length)return;
  const L=story.items;[L[j],L[k]]=[L[k],L[j]];save();items();
  id('items').children[k].scrollIntoView({block:'nearest'})
 }
});
function download(name,content,mime){
 const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([content],{type:mime}));
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
id('txt').onclick=()=>download('bitacora.txt',story.journal,'text/plain;charset=utf-8');
id('backup').onclick=()=>download('mi-curaduria.json',JSON.stringify(story,null,2),'application/json');
id('restore').onclick=()=>id('file').click();
id('file').onchange=async e=>{
  const f=e.target.files[0];if(!f)return;
  const msg=id('importMessage');
  try{
    if(f.size>2000000)throw Error();
    const imported=JSON.parse(await f.text());
    if(!valid(imported))throw Error();
    msg.innerHTML='<span>¿Reemplazar la curaduría y la bitácora de este navegador? </span><button type="button" class="link" id="confirmImport">Confirmar</button> · <button type="button" class="link" id="cancelImport">Cancelar</button>';
    id('confirmImport').onclick=()=>{
      story=Object.fromEntries(named.map(k=>[k,imported[k]]));
      story.items=imported.items.map(({id:itemId,title,text})=>({id:itemId,title,text}));
      save();populate();refresh();
      msg.textContent='Proyecto importado.';
    };
    id('cancelImport').onclick=()=>{
      msg.textContent='Importación cancelada.';
    };
  }catch{
    msg.textContent='No se pudo leer. Elegí el archivo JSON que guardaste con este editor.';
  }
  e.target.value='';
};
const serial=o=>JSON.stringify(o).replaceAll('<','\\u003c');
async function dataUri(url,tipo){
 const r=await fetch(url);if(!r.ok)throw Error();
 const file=await r.blob();if(!file.type.startsWith(tipo))throw Error();
 return new Promise((ok,fail)=>{const b=new FileReader();b.onload=()=>ok(b.result);b.onerror=fail;b.readAsDataURL(file)})
}
async function fileDataUri(url){
  const r=await fetch(url);if(!r.ok)throw Error();
  const b=await r.blob();
  return new Promise((ok,fail)=>{const fr=new FileReader();fr.onload=()=>ok(fr.result);fr.onerror=fail;fr.readAsDataURL(b);});
}
id('export').onclick=async()=>{
  const btn=id('export'),msg=id('exportMessage');
  btn.disabled=true;
  msg.textContent='Preparando las imágenes y la música…';
  try{
    const cleanRoot=sourceRoot.cloneNode(true);
    cleanRoot.querySelectorAll('.editOnly').forEach(e=>e.remove());
    const mainT=cleanRoot.querySelector('#mainTitle');
    if(mainT)mainT.textContent=story.title.trim()||siteName;
    const {journal,...content}=story;
    const pics={};
    const names=[...new Set(Object.values(records).map(x=>x.art))];
    for(let i=0;i<names.length;i+=6){
      await Promise.all(names.slice(i,i+6).map(async k=>{pics[k]=await dataUri(getPic(k),'image/');}));
    }
    const cleanBanda=cleanRoot.querySelector('#banda');
    if(cleanBanda)cleanBanda.setAttribute('src',await dataUri(banda.getAttribute('src'),'audio/'));
    const fontDefs=[
      ["Orbitron","400 900","/fonts/orbitron-400-900.ttf"],
      ["Racing","400","/fonts/racing-400.ttf"],
      ["Archivo","900","/fonts/archivo-900.ttf"],
      ["Archivo","400","/fonts/archivo-400.ttf"],
      ["Archivo","700","/fonts/archivo-700.ttf"]
    ];
    const fontCss=(await Promise.all(fontDefs.map(async([fam,wt,u])=>"@font-face{font-family:"+fam+";font-weight:"+wt+";font-style:normal;font-display:swap;src:url("+await fileDataUri(u)+") format('truetype')}"))).join("");
    const outHtml='<!doctype html><html lang="es-AR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#000000"><meta name="color-scheme" content="dark"><title>'+safe(pageTitle())+'</title><meta name="application-name" content="'+safe(siteName)+'"><meta name="description" content="Un ensayo visual y un archivo de los 23 números de Mundo Atómico, revista científica argentina publicada entre 1950 y 1955."><style>'+fontCss+STANDALONE_CSS+'</style></head><body id="inicio">'+cleanRoot.innerHTML+'<script type="application/json" id="catalog">'+serial(db)+'</'+'script><script type="application/json" id="story">'+serial(content)+'</'+'script><script type="application/json" id="muestra">'+serial(show)+'</'+'script><script type="application/json" id="pictures">'+serial(pics)+'</'+'script><script>'+STANDALONE_READONLY_JS+'</'+'script></body></html>';
    download('index.html',outHtml,'text/html;charset=utf-8');
    msg.textContent='Web preparada. Buscá index.html en tus descargas.';
  }catch{
    msg.textContent='No se pudo completar la descarga. Comprobá la conexión y volvé a intentar.';
  }finally{
    btn.disabled=false;
  }
};
status();
})();

}
