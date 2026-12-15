// Conceptual drawing in device coordinates. x spans the front, y goes down,
// z follows the housing towards the back. Project every part from the same view.
(() => {
  const section = document.querySelector('.assembly');
  if (!section) return;
  const svg = section.querySelector('svg.machine');
  const each = (count, draw) => Array.from({length:count}, (_, i) => draw(i)).join('');
  const rect = (x,y,w,h,fill,r=0,extra='') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
  const path = (d, extra='') => `<path d="${d}" fill="none" ${extra}/>`;
  const circle = (x,y,r,fill,extra='') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const words = (x,y,str,size,fill,extra='') =>
    `<text x="${x}" y="${y}" font-size="${size}" stroke="none" fill="${fill}" ${extra}>${str}</text>`;
  const face = (axis,x,y,z,content,extra='') =>
    `<g data-plane="${axis}" data-point="${x} ${y} ${z}" ${extra}>${content}</g>`;
  const front = (...a) => face('front',...a);
  const top = (...a) => face('top',...a);
  const side = (...a) => face('side',...a);
  const dark='#332a23', paper='#fcf5e8', edge='#aa9580', orange='#d65e25';
  const thin='stroke-width="1"', hair='stroke-width=".72"', clear='stroke="none"';
  const screw=(x,y,r=5)=>circle(x,y,r+1,'#b7a690',hair)+circle(x,y,r,paper,thin)+
    path(`M${x-2.6} ${y}h5.2m-2.6 -2.6v5.2`,thin);
  const gradient = (id,colors,horizontal=false) =>
    `<linearGradient id="${id}" x2="${horizontal?1:0}" y2="${horizontal?0:1}">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const defs = `<defs>
    ${gradient('ivory',['#fffaf1','#f5e8d4','#eadac4'])}
    ${gradient('alloy',['#b5a28a','#f7eee2','#c0ab93','#eadfca'],true)}
    ${gradient('wall',['#b6a08b','#d9c8b3','#ae9781'])}
    ${gradient('case',['#64554a','#3e352e','#29221e'])}
    ${gradient('key',['#6c5e51','#473c32'])}
    ${gradient('lcd',['#d7712c','#ffb754','#ffcb79'])}
    ${gradient('board',['#ae491f','#ec8241','#db6324'])}
    <pattern id="shade" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5 5 0" stroke="#483526" stroke-width=".6" opacity=".34"/></pattern>
    <pattern id="grip" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0V4" stroke="#211910" stroke-width="1.5"/></pattern>
  </defs>`;
  // Upper metal cover and stamped ventilation slots.
  const lid = () => top(0,0,0,
    rect(0,0,500,320,'url(#ivory)',5)+
    rect(10,11,480,296,'none',5,thin)+
    path('M17 250V26H475M18 275H480V51','stroke="#fff" stroke-width="4"')+
    each(3,k=>rect(43,60+71*k,247,24,'#c7b49e',10,thin)+rect(43,65+71*k,245,21,'#fff6e8',10,thin))+
    each(12,i=>rect(341+i*10,54,4.7,99,'#584838',2,hair)+rect(341+i*10,169,4.7,84,'#584838',2,hair))+
    [27,473].map(x=>screw(x,24,7)+screw(x,294,7)).join('')+
    each(3,k=>rect(60+178*k,289,48,5,edge,2,hair))+
    rect(118,109,117,72,paper,4,thin)+
    each(24,k=>rect(130+k*3.8,120,1+(k%3)*.65,33,dark,0,clear))+
    path('M130 168h43m5 0h19','stroke-width="3"'))+
    side(500,0,0,rect(0,0,320,14,'url(#wall)',1)+rect(0,0,320,14,'url(#shade)',1,clear))+
    front(0,0,0,rect(0,0,500,14,'#e5d7c3',2)+path('M2 3H498','stroke="white"')+each(6,i=>rect(27+82*i,6,26,3,dark,1,hair)));
  const chip=(x,y,w,h)=>`<g transform="translate(${x} ${y})">
    ${each(Math.floor(h/7),i=>rect(-7,1+i*7, w+14,3,paper,0,hair))}
    ${each(Math.floor(w/7),i=>rect(1+i*7,-7,3,h+14,paper,0,hair))}
    ${rect(0,0,w,h,dark,3)}${rect(4,4,w-8,h-8,'#514136',3,thin)}
    ${circle(10,10,2.4,paper,clear)}
    ${each(3,i=>rect(12,h/2+i*6,w-25-i*4,2,edge,0,clear))}</g>`;
  const board = () => top(5,0,1,
    rect(0,0,490,311,'url(#board)',6)+
    rect(9,8,472,294,'none',5,'stroke="#ffe3ad" stroke-width="2"')+
    '<g stroke="#ffd99b" stroke-width="1.6">'+
    each(11,i=>path(`M11 ${97+i*6}h${64+i*6}l40 40h${130-3*i}l70 -70h154`)+
      path(`M${130+i*6} 12v${70-i*4}l65 65v${73+i*3}l35 35`)+
      path(`M${320+7*i} 300v${-32-i*4}l-53 -53v-73l96 -96h54`))+'</g>'+
    each(16,i=>circle(33+i*9,272,2.9,paper,hair)+circle(33+i*9,281,2.9,paper,hair))+
    each(7,i=>rect(185+i*15,37,8,24,paper,1,thin)+rect(187+i*15,42,4,14,dark,0,clear))+
    chip(176,106,88,86)+chip(47,180,69,55)+chip(330,79,51,59)+chip(368,186,62,54)+chip(41,49,60,37)+
    each(8,i=>rect(130+i*20,238,11,35,'#f8cb82',2,hair)+rect(130+i*20,245,11,20,'#66503c',2,hair))+
    each(5,i=>circle(303,26+i*32,7,paper,thin)+circle(303,26+i*32,3,dark,clear))+
    each(2,i=>screw(19+450*i,20,7)+screw(19+450*i,290,7))+
    rect(348,270,95,33,'#f3d9b3',3,thin)+each(11,i=>rect(353+i*8,278,3,21,dark,0,clear)))+
    side(495,0,1,rect(0,0,311,7,'#993911'))+
    front(5,0,1,rect(0,0,490,7,'#f49145'))+
    each(3,i=>front(65+68*i,-20,272,rect(0,0,53,21,'#473930',2)+each(5,k=>rect(5+9*k,6,6,7,paper,0,thin)))+
      top(65+68*i,-20,272,rect(0,0,53,40,'#8f7863',1,thin)));
  const body = () =>
    top(0,133,0,rect(0,0,500,320,'#ac9780',2)+rect(0,0,500,320,'url(#shade)'))+
    front(0,14,320,rect(0,0,500,122,'#d7c4a8',3)+each(20,i=>rect(28+i*22,11,7,30,dark,2,thin)))+
    side(0,14,0,rect(0,0,320,120,'url(#wall)',2)+rect(0,0,320,119,'url(#shade)'))+
    top(14,40,5,rect(0,0,305,278,'url(#ivory)',6)+rect(19,30,266,205,'#d3bda5',4,thin)+
      each(2,i=>rect(28+i*133,47,114,164,'#f4e3cc',3,thin)+rect(58+i*133,93,61,73,'#ac957a',3,thin)+
      each(6,k=>rect(62+i*133+k*9,101,6,58,'#f2bc76',1,hair))))+
    top(329,48,4,rect(0,0,151,280,'url(#wall)',3)+
      rect(10,24,127,162,dark,6)+rect(14,31,119,150,'url(#alloy)',8)+
      each(6,i=>rect(10,207+9*i,124,3,dark,0,hair)))+
    front(0,15,0,rect(0,0,500,125,'#655649',2)+rect(8,19,310,95,'url(#wall)',4)+
      each(2,i=>rect(19,31+45*i,287,29,dark,2)+rect(26,42+45*i,272,9,'#17130f',2))+
      rect(330,9,152,106,'#332921',5)+rect(342,21,128,80,'url(#ivory)',7)+
      each(9,i=>path(`M350 ${31+i*7}h112`,'stroke="#977754" stroke-width="1"')))+
    side(500,14,0,rect(0,0,320,126,'url(#wall)',1)+rect(0,0,320,125,'url(#shade)',0,clear)+
      each(16,k=>rect(74+k*13,23,5,42,dark,2,hair))+rect(60,79,224,16,edge,3,thin)+
      rect(63,80,219,10,'#f1dfca',2,thin)+screw(20,18,8)+screw(300,106,8));
  const key=(x,y,w,label,action,title)=>`<g role="button" tabindex="0" aria-label="${title}" data-control="${action}" transform="translate(${x} ${y})">
    ${rect(-1,1,w+2,29,'#1c1815',5)}
    ${rect(0,0,w,26,'url(#key)',5,'class="cap" stroke="#181411"')}
    ${path('M4 3H'+(w-4),'stroke="#998c7c" stroke-width="1"')}
    ${words(w/2,18,label,13,paper,'text-anchor="middle" font-weight="bold"')}
    </g>`;
  const panel = () =>
    top(0,0,0,rect(0,0,500,24,'#837467',4)+each(17,i=>rect(36+i*26,7,18,8,dark,1,thin)))+
    side(500,0,0,rect(0,0,24,142,'#2c241e',4)+path('M7 6V136M16 6V136',hair))+
    front(0,0,0,
      rect(0,0,500,142,'url(#case)',7,'stroke-width="2.4"')+
      rect(4,4,492,134,'none',5,'stroke="#968372" stroke-width="1"')+
      path('M7 6H490M6 9V130','stroke="#ae9f8c" stroke-width="1.25"')+
      rect(12,12,230,65,'#201b18',5)+rect(18,18,218,52,'url(#lcd)',2,'stroke="#130f0a" stroke-width="2"')+
      rect(21,21,212,46,'none',0,'stroke="#dd7d3b" stroke-width=".8"')+
      words(29,40,'08:15    82 km/h',19,'#351e09','id="lcd1" letter-spacing=".8"')+
      words(29,62,'1  07h15   01:15',19,'#351e09','id="lcd2" letter-spacing=".8"')+
      path('M24 44H229','stroke="#9e6128" stroke-opacity=".62" stroke-width=".7"')+
      key(252,14,34,'▲','previous','Anterior')+key(291,14,39,'OK','open','Ver solución')+
      key(252,47,34,'▼','next','Siguiente')+key(291,47,39,'↩','home','Volver al inicio del tacógrafo')+
      each(2,i=>rect(12,86+24*i,318,19,'#837565',3,thin)+rect(13,86+24*i,316,16,'#181410',3,hair)+
        rect(39,92+24*i,280,4,'#080705',1,clear)+path('M42 '+(97+i*24)+'H317','stroke="#625549" stroke-width="1"')+
        words(20,99+24*i,i+1,12,'#ffc689'))+
      rect(340,10,149,121,'#201d1a',5)+rect(343,13,143,114,'url(#key)',4)+
      rect(351,21,127,13,'#231d18',2)+rect(355,24,119,4,'#0c0907',1)+
      path('M355 31H474','stroke="#e5d6bd" stroke-width="1.3"')+
      words(414,66,'GesaRuta',19,'#f9eddb','text-anchor="middle" font-weight="bold" letter-spacing="-.9"')+
      rect(379,77,70,2,orange,0,clear)+rect(366,93,97,15,'url(#grip)',2,thin)+
      circle(323,119,2.4,'#ff9944',clear)+
      `<g class="printer" data-control="print" role="button" tabindex="0" aria-label="Imprimir ticket de ejemplo">${rect(343,13,143,114,'transparent',4,'stroke="transparent"')}</g>
       <g class="slip" visibility="hidden" pointer-events="none">
         ${path('M356 26V-125H473V26Z','style="fill:#fffaf0;stroke:#897d6a;stroke-width:1"')}
         ${words(414,-103,'GESARUTA',14,dark,'text-anchor="middle" font-weight="bold"')}
         ${words(414,-85,'DEMO',11,dark,'text-anchor="middle"')}
         ${path('M364 -75H465M364 -4H465','stroke-dasharray="3 2" stroke-width=".8"')}
         ${words(364,-57,'V.01   07:00',12,dark,'id="slip1"')}
         ${words(364,-37,'CON.  07h15',12,dark,'id="slip2"')}
         ${words(364,-17,'TRAB. 01h15',12,dark,'id="slip3"')}
         ${each(28,i=>rect(366+3.4*i,4,1+i%3,14,dark,0,clear))}
       </g>`);
  const layer=(part,art)=>`<g data-layer="${part}">${art}</g>`;
  svg.innerHTML = defs+
    '<g id="guides" stroke="#b65629" stroke-dasharray="5 6" stroke-width="1.1"></g>'+
    layer('housing',body())+layer('board',board())+layer('lid',lid())+layer('panel',panel());

  const planes = [...svg.querySelectorAll('[data-plane]')].map(el=>({
    el, axis:el.dataset.plane, layer:el.parentNode.dataset.layer,
    xyz:el.dataset.point.split(' ').map(Number),
  }));
  const guides = svg.querySelector('#guides');
  const label = section.querySelector('.assembly-toggle');
  const progress = section.querySelector('.scale-line i');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const stage = section.querySelector('.stage');
  const hero = section.querySelector('.hero-grid');
  const clamp = n => Math.max(0,Math.min(1,n));
  const ease = n => n*n*(3-2*n);
  let frame=0, amount=0, target=0, pinned=null, printed=false;
  function paint(value) {
    // Layering is staggered, then the projection flattens for reading the display.
    const t=ease(value), gap=1-ease(clamp(value*1.35)), dz=24+129*(1-t);
    const dx=.476-.33*t, dy=-.315+.15*t, tilt=.125*(1-t), scale=1+.32*t;
    const offsets={lid:[-220*gap,dz],board:[-110*gap,dz],housing:[0,dz],panel:[0,0]};
    const originX=30+5*t, originY=410-162*t;
    const point=(x,y,z)=>[originX+scale*(x+dx*z),originY+scale*(tilt*x+y+dy*z)];
    for (const {el,axis,layer,xyz:[x,y,z]} of planes) {
      const [rise,depth]=offsets[layer];
      const [tx,ty]=point(x,y+rise,z+depth);
      const basis=axis==='front'?[1,tilt,0,1]:axis==='top'?[1,tilt,dx,dy]:[dx,dy,0,1];
      el.setAttribute('transform','matrix('+[...basis.map(n=>n*scale),tx,ty].join(' ')+')');
    }
    const line=(a,b)=>path('M'+a.join(' ')+'L'+b.join(' '));
    guides.innerHTML = [0,500].map(x=>
      line(point(x,0,dz),point(x,-220*gap,dz))+
      line(point(x,0,dz+320),point(x,-220*gap,dz+320))+
      line(point(x,0,0),point(x,0,dz))+
      line(point(x,142,0),point(x,142,dz))).join('');
    guides.setAttribute('opacity',1-t);
    progress.style.transform='scaleX('+t+')';
    section.classList.toggle('joined',value>=.97);
    label.setAttribute('aria-pressed',String(target>.55));
    svg.querySelector('.slip').setAttribute('visibility',printed && value>.98?'visible':'hidden');
  }
  // Use elapsed time so a slow frame rate cannot stretch the assembly.
  let previousTime=0;
  function advance(now) {
    const elapsed=Math.max(0,now-previousTime);
    previousTime=now;
    amount=target+(amount-target)*Math.exp(-elapsed/132);
    if(reduce.matches || Math.abs(target-amount)<.002) amount=target;
    paint(amount);
    frame=amount===target ? 0 : requestAnimationFrame(advance);
  }
  function seek(value) {
    target=value;
    if(!frame) {
      previousTime=performance.now();
      frame=requestAnimationFrame(advance);
    }
  }
  function track() {
    const rect=section.getBoundingClientRect();
    if (pinned!==null) {
      if (Math.abs(scrollY-pinned)<85) return;
      pinned=null;
    }
    if(reduce.matches) {seek(1);return;}
    const mobile=matchMedia('(max-width:760px)').matches;
    const start=mobile ? Math.min(hero.offsetHeight*.36,innerHeight*.32,246) : 0;
    const range=Math.max(1,rect.height-stage.offsetHeight);
    const next=clamp((-rect.top-start)/range);
    if(next!==target){ printed=false; seek(next); }
  }
  function manual(value){
    pinned=scrollY;
    printed=false;
    seek(value);
  }
  label.addEventListener('click',()=>manual(target>.55?0:1));
  window.addEventListener('scroll',track,{passive:true});
  reduce.addEventListener('change',()=>{pinned=null;track();});
  window.addEventListener('resize',track);
  window.addEventListener('load',track,{once:true});
  paint(0);
  track();
  const screens = ['gesatd','gesalab','documentacion'];
  const status = section.querySelector('.instrument-status');
  const set = (id,text) => {svg.querySelector('#'+id).textContent=text;};
  const hours = m => String(Math.floor(m/60)).padStart(2,'0')+'h'+String(m%60).padStart(2,'0');
  let current=0, vehicle;
  function refresh() {
    if(!vehicle) return;
    const {index,values,totals}=vehicle;
    const pairs = [
      ['1  '+values.start+'   V.0'+(index+1), 'COND.   '+hours(totals.driving)],
      ['2  GESALAB', 'TRAB.   '+hours(totals.driving+totals.work)],
      ['3  '+values.doc,values.state.toUpperCase()]
    ];
    set('lcd1',pairs[current][0]);set('lcd2',pairs[current][1]);
    set('slip1','V.0'+(index+1)+'   '+values.start);
    set('slip2','COND.  '+hours(totals.driving));
    set('slip3','OTROS  '+hours(totals.work));
    const product=['GESATD','GESALAB','GesaDeCA'][current];
    status.textContent=product+' · '+pairs[current][1];
    section.querySelector('.touch-keys span').textContent=product;
  }
  document.addEventListener('vehiclechange',e=>{vehicle=e.detail;refresh();});
  function activate(action) {
    const wasPrinted=printed;
    manual(1);
    if(action==='home') current=0;
    if(action==='previous') current=(current+2)%3;
    if(action==='next') current=(current+1)%3;
    if(action==='print') {
      printed=!wasPrinted;
      if(printed) setTimeout(()=>{if(printed) status.textContent='Ticket de ejemplo · '+vehicle.values.file;},100);
    }
    refresh();
    if(action==='open') {
      const link=document.querySelector('.tabs a[href="#'+screens[current]+'"]');
      link.click();
      link.focus({preventScroll:true});
    }
  }
  svg.querySelectorAll('[data-control]').forEach(key=>{
    key.addEventListener('click',()=>activate(key.dataset.control));
    key.addEventListener('keydown',e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();activate(key.dataset.control);}
    });
  });
  section.querySelectorAll('.touch-keys button').forEach(key=>{
    key.addEventListener('click',()=>activate(key.dataset.action));
  });
  section.querySelector('.print-ticket').addEventListener('click',()=>activate('print'));
})();
