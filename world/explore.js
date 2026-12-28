/* Explore and Museum of the three worlds (?w=ts, ro or if). Needs data.js, lore.js, lz.js, collect.js, finds.js, world.js, trail.js and map-<world>.js.
   Progress lives in this browser only (pt_world_ts, pt_world_ro, pt_world_if). */
(function(){
var P=window.PT,e=P.esc,F=window.PT_FINDS,C=window.PT_COLLECT,W,X,L,S,ALL,SC={cards:{},deeds:{},max:{}};
P.WORLDS.forEach(function(w){F[w].places.forEach(function(p){var q=P.L[w].places[p.i];p.n=q.n;p.txt=q.p;p.img=q.img;});});
function read(w){var o=C.js('pt_world_'+w,{});['f','v','d'].forEach(function(k){if(!o[k]||typeof o[k]!=='object')o[k]={};});return o;}
function use(w){W=w;X=F[w];L=P.L[w];S=read(w);ALL=list(w);}
function list(w){var a=[];F[w].places.forEach(function(p){p.finds.forEach(function(f){a.push({p:p,f:f,id:fid(p,f)});});});return a;}
function save(){C.ls('pt_world_'+W,JSON.stringify(S));}
function I(p){return window.PT_IMG?window.PT_IMG(p):'img/'+p;}
function refresh(){SC=C.scan(W);X.places.forEach(function(p){if(p.need&&SC.deeds[p.need])S.d[p.need]=1;});save();}
function isOpen(p){return !p.need||!!S.d[p.need];}
function fid(p,f){return p.k+'.'+f.k;}
function got(p){return p.finds.filter(function(f){return S.f[fid(p,f)];}).length;}
function total(){return ALL.filter(function(a){return S.f[a.id];}).length;}
/* finds in all three worlds, for the last chapter */
function every(){var n=0,of=0;P.WORLDS.forEach(function(w){var o=w===W?S:read(w),l=list(w);of+=l.length;n+=l.filter(function(a){return o.f[a.id];}).length;});return {n:n,of:of};}
function lastOpen(){var a=every();return a.n>=a.of;}
use(P.w);
function chapOpen(c){if(c===F.last)return lastOpen();if(c.place){var p=X.places.find(function(q){return q.k===c.place;});return got(p)===p.finds.length;}return total()>=c.need;}

/* drawn signs, so nothing depends on a picture */
var IC={
 letter:'<path d="M8 6h22l10 10v26H8z"/><path d="M30 6v10h10M14 22h20M14 28h20M14 34h12"/>',
 device:'<rect x="7" y="13" width="34" height="24"/><path d="M12 27h6l3-7 5 12 3-5h7M17 42h14M24 37v5"/>',
 badge:'<path d="M24 5l15 6v13c0 9-6 15-15 19C15 39 9 33 9 24V11z"/><circle cx="24" cy="20" r="5"/><path d="M15 33c2-5 5-6 9-6s7 1 9 6"/>',
 key:'<path d="M10 8h28v18H10z"/><path d="M15 26v14h8V26M29 26v8h5v-8M19 16h10"/>',
 photo:'<rect x="6" y="9" width="36" height="30"/><path d="M6 33l10-11 8 8 6-6 12 12"/><circle cx="32" cy="17" r="3"/>',
 map:'<path d="M5 11l12-5 14 5 12-5v31l-12 5-14-5-12 5zM17 6v31M31 11v31"/><path d="M22 18l5 5M27 18l-5 5"/>',
 object:'<path d="M12 44V5M12 8c8-5 14 5 25 0v17c-11 5-17-5-25 0z"/>',
 tile:'<path d="M7 14c11-5 23-5 34 0l-5 25c-8-3-16-3-24 0z"/><path d="M19 32l5-14 5 14M21 27h6"/>',
 wheel:'<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="6"/><path d="M24 7v5M24 36v5M7 24h5M36 24h5M12 12l3.5 3.5M32.5 32.5L36 36M36 12l-3.5 3.5M15.5 32.5L12 36"/>',
 lock:'<rect x="11" y="21" width="26" height="20"/><path d="M16 21v-6a8 8 0 0116 0v6M24 29v5"/>',
 medal:'<path d="M15 4l6 14M33 4l-6 14"/><circle cx="24" cy="30" r="12"/><path d="M24 23l2 5h5l-4 3 2 5-5-3-5 3 2-5-4-3h5z"/>'};
function ic(k){return '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+(IC[k]||IC.object)+'</svg>';}
function dots(p){return '<span class="dots" aria-hidden="true">'+p.finds.map(function(f){return '<i'+(S.f[fid(p,f)]?' class="on"':'')+'></i>';}).join('')+'</span>';}
function setHash(u){try{history.replaceState(null,'',u);}catch(x){}}
function $(i){return document.getElementById(i);}
function playA(){return window.PT_DEMO?'':'<a class="btn sm" href="../'+L.game+'">Play '+e(L.name)+' ▶︎</a>';}

/* a dialog that keeps the keyboard inside and gives focus back */
function dialog(cls,label,html,onClose){var b=document.createElement('div'),back=document.activeElement;b.className=cls;b.innerHTML=html;var d=b.querySelector('[role=dialog]')||b;d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',label);
 document.body.appendChild(b);var old=document.body.style.overflow;document.body.style.overflow='hidden';
 function close(){if(!b.parentNode)return;b.remove();document.body.style.overflow=old;document.removeEventListener('keydown',kd,true);if(onClose)onClose();if(back&&document.contains(back))back.focus({preventScroll:true});}
 function kd(ev){var top=document.querySelectorAll('.scn,.mb');if(top[top.length-1]!==b)return;if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();close();}
  else if(ev.key==='Tab'){var q=[].filter.call(b.querySelectorAll('a[href],button,[tabindex="0"]'),function(n){return n.offsetParent;});if(!q.length)return;var a=document.activeElement,i=q.indexOf(a);if(ev.shiftKey&&i<=0){ev.preventDefault();q[q.length-1].focus();}else if(!ev.shiftKey&&(i<0||i===q.length-1)){ev.preventDefault();q[0].focus();}}}
 document.addEventListener('keydown',kd,true);b.addEventListener('click',function(ev){if((ev.target===b&&b.classList.contains('mb'))||ev.target.closest('[data-x]'))close();});return {el:b,close:close};}

/* the plates of Romaterra and the wheels of Ironfront: what this one says */
function setInfo(f){var m=/^(tile|wheel)(\d)$/.exec(f.k);if(!m||!X.set)return '';var i=+m[2]-1;return m[1]==='tile'?'On the back: <b>'+e(X.set.p[i])+'</b>':'It stops at <b>'+e(X.set.p[i])+'</b>';}
function findCard(p,f,isNew,done){var full=got(p)===p.finds.length,chs=X.chapters.concat(F.last).filter(function(c){return isNew&&chapOpen(c)&&(c===F.last||c.place===p.k||(!c.place&&total()===c.need));}),st=setInfo(f);
 var more=(full?'<p class="pfile"><b>'+e(p.n)+' is complete.</b> '+e(p.file)+'</p>':'')+chs.map(function(c){return '<p class="small" style="font-family:var(--sans)">A new chapter is open in the museum: <a href="museum.html?w='+W+'#'+c.k+'" data-ch="'+c.k+'">'+e(c.t)+'</a></p>';}).join('');
 var m=dialog('mb',f.n,'<div class="md" role="dialog" style="max-width:620px"><div class="fc"><div class="fi">'+ic(f.ic)+'</div><div><div class="kick">'+(isNew?'Found in ':'From ')+e(p.n)+'</div><h2>'+e(f.n)+'</h2><p>'+e(f.p)+'</p>'+(st?'<p class="onset">'+st+'</p>':'')+(isNew||full?more:'')+'<button class="btn" data-x data-go>'+(isNew&&!full?'Keep looking':'Close')+'</button></div></div></div>',done);
 m.el.querySelector('[data-go]').focus();var a=m.el.querySelector('[data-ch]');if(a&&window.PT_DEMO)a.onclick=function(ev){ev.preventDefault();var k=a.dataset.ch;m.close();window.PT_DEMO.museum(k);};}

/* ---- cards ---- */
function thumb(x){var m=P.mark(x,SC),on=!!SC.cards[x.id],a=x.art?(window.PT_IMG?window.PT_IMG(x.art.slice(4)):x.art):'';return '<button class="th'+(on?' on m'+m:'')+'" data-c="'+e(x.id)+'" aria-label="'+e(x.n)+(on?', '+P.MARK[m].toLowerCase()+' card':', not collected')+'" title="'+e(x.n)+'" style="--r:'+(x.kind==='cmd'?'var(--cmd)':'var(--c'+x.tier+')')+'">'+(a?'<img src="'+e(a)+'" alt="" loading="lazy">':'')+'</button>';}
function cardsOf(p){var h=P.homes(W),i=X.places.indexOf(p);return P.deck(W).filter(function(x){return h[x.id]===i;});}
function seen(p){var c=cardsOf(p),n=c.filter(function(x){return SC.cards[x.id];}).length;return '<div><div class="kick" style="margin-bottom:8px">Seen here <span class="muted">'+n+' of '+c.length+' cards</span></div><div class="ths">'+c.map(thumb).join('')+'</div></div>';}
function showCard(id){var x=P.deck(W).find(function(y){return y.id===id;});if(!x)return;var m=dialog('mb',x.n,'<div class="md" role="dialog">'+P.cardInfo(x,W)+'<button class="btn ghost sm x" data-x aria-label="Close">✕</button></div>');P.wireCard(m.el,x,W);m.el.querySelector('.x').focus();
 m.el.addEventListener('click',function(ev){var a=ev.target.closest('[data-place]');if(!a)return;ev.preventDefault();var p=X.places.find(function(q){return q.k===a.dataset.place;});m.close();if(cur&&cur.k===p.k)return;if($('xmap')&&!window.PT_DEMO||window.PT_DEMO&&!$('vexp').hidden){if(isOpen(p))openPlace(p);else{if(cur)cur.close();toPlace(p);}}else if(window.PT_DEMO)window.PT_DEMO.place(p.k);else location.href='explore.html?w='+W+'#'+p.k;});}

/* ---- the place itself ---- */
var cur=null,pushed=false;
/* the back button of the browser or phone leaves the place, not the page */
function onBack(){var p=X.places.find(function(q){return '#'+q.k===location.hash;});if(cur){if(p&&cur.k===p.k)return;pushed=false;document.querySelectorAll('.mb [data-x]').forEach(function(b){b.click();});var c=cur;cur=null;c.close();}if(p&&isOpen(p))openPlace(p);}
function openPlace(p){if(cur)cur.close();S.v[p.k]=1;save();var miss=0,cx=50,cy=50,hint=false;
 var d=dialog('scn',p.n,'<div class="top"><button class="btn ghost sm" data-x>◀︎ Map</button><h2>'+e(p.n)+'</h2><span class="small" id="scount" aria-hidden="true"></span></div><div class="mid"><div class="view"><div class="stage" tabindex="0" role="application" aria-label="Picture of '+e(p.n)+'. Use the arrow keys to move and Enter to search."><img src="'+I(p.img)+'" alt="" draggable="false"><div class="mist"></div><div id="spots"></div></div></div><div class="side"><p class="muted small" style="margin:0">'+e(p.txt)+'</p><div class="sig"><div aria-live="polite" id="sig"></div><div class="bars" id="bars" aria-hidden="true"></div></div><div><div class="kick" style="margin-bottom:8px">Three leads</div><ul class="lead3" id="leads"></ul></div><button class="btn ghost sm" id="hint" hidden>Show me where to look</button>'+seen(p)+'</div></div>',function(){cur=null;if(pushed){pushed=false;history.back();}else if(location.hash==='#'+p.k)setHash(location.pathname+location.search);draw();});
 cur=d;d.k=p.k;var st=d.el.querySelector('.stage'),view=d.el.querySelector('.view'),q=function(i){return d.el.querySelector('#'+i);};
 if(location.hash!=='#'+p.k&&!window.PT_DEMO){try{history.pushState(null,'','#'+p.k);pushed=true;}catch(x){}}
 function left(){return p.finds.filter(function(f){return !S.f[fid(p,f)];});}
 function say(t,sub,n,hot){q('sig').innerHTML='<b>'+e(t)+'</b><span class="small muted">'+e(sub)+'</span>';var h='';for(var i=0;i<5;i++)h+='<i'+(i<n?' class="on"':'')+'></i>';q('bars').innerHTML=h;q('bars').className='bars'+(hot?' hot':'');}
 function paint(){q('scount').innerHTML=dots(p)+got(p)+' of 3';
  q('leads').innerHTML=p.finds.map(function(f,i){return S.f[fid(p,f)]?'<li class="on"><button data-f="'+i+'">'+e(f.n)+'</button></li>':'<li>'+e(f.c)+'</li>';}).join('');
  q('spots').innerHTML=p.finds.map(function(f,i){return S.f[fid(p,f)]?'<button class="spot" data-f="'+i+'" aria-label="'+e(f.n)+'" style="left:'+f.x+'%;top:'+f.y+'%">'+ic(f.ic)+'</button>':'';}).join('')+(hint&&left().length?(function(){var f=near(cx,cy).f;return '<div class="glow" style="left:'+f.x+'%;top:'+f.y+'%"></div>';})():'');
  q('hint').hidden=!left().length||hint||miss<5;
  if(!left().length)say('Nothing left to find here',p.file,5,true);}
 function near(x,y){var b=null;left().forEach(function(f){var dx=f.x-x,dy=(f.y-y)*.671,r=Math.sqrt(dx*dx+dy*dy);if(!b||r<b.r)b={f:f,r:r,dx:dx,dy:dy};});return b;}
 function dir(n){var a=Math.abs(n.dx),b=Math.abs(n.dy),h=n.dx>0?'right':'left',v=n.dy>0?'down':'up';return a>2.5*b?h:b>2.5*a?v:v+' and '+h;}
 function scan(x,y){cx=x;cy=y;var n=near(x,y);if(!n)return;
  /* at least a thumb wide on small screens */
  var R=Math.max(5.5,2400/st.clientWidth),hit=n.r<=R,lv=hit?5:n.r<13?4:n.r<21?3:n.r<32?2:n.r<46?1:0;
  var pg=document.createElement('div');pg.className='ping';pg.style.cssText='left:'+x+'%;top:'+y+'%;--pc:'+(hit||lv>=4?'#fbbf24':lv>=2?'#2bb6e6':'#8fa6c6');st.appendChild(pg);setTimeout(function(){pg.remove();},950);
  if(hit){var id=fid(p,n.f);S.f[id]=Date.now();save();miss=0;hint=false;say('Found: '+n.f.n,got(p)+' of 3 in '+p.n,5,true);paint();findCard(p,n.f,true,function(){st.focus({preventScroll:true});});return;}
  miss++;say(['No signal here','Faint signal','Weak signal','Clear signal','Very close'][lv],miss>=2?'Try further '+dir(n)+'.':'Read the leads and try another spot.',lv,lv>=4);
  q('hint').hidden=hint||miss<5;}
 paint();if(left().length)say('Searching','Read the leads, then tap the spot in the picture.',0);
 var sx=0,sy=0;st.addEventListener('pointerdown',function(ev){sx=ev.clientX;sy=ev.clientY;});
 st.addEventListener('click',function(ev){var b=ev.target.closest('[data-f]');if(b)return;if(ev.detail&&Math.hypot(ev.clientX-sx,ev.clientY-sy)>12)return;var r=st.getBoundingClientRect(),c=st.querySelector('.cross');if(c)c.remove();scan((ev.clientX-r.left)/r.width*100,(ev.clientY-r.top)/r.height*100);});
 d.el.addEventListener('click',function(ev){var b=ev.target.closest('[data-f]'),c=ev.target.closest('[data-c]');if(b)findCard(p,p.finds[+b.dataset.f],false);else if(c)showCard(c.dataset.c);});
 st.addEventListener('keydown',function(ev){if(ev.target!==st)return;var m={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowUp:[0,-4],ArrowDown:[0,4]}[ev.key];
  if(m){ev.preventDefault();cx=Math.max(0,Math.min(100,cx+m[0]));cy=Math.max(0,Math.min(100,cy+m[1]));var c=st.querySelector('.cross');if(!c){c=document.createElement('div');c.className='cross';st.appendChild(c);}c.style.left=cx+'%';c.style.top=cy+'%';view.scrollLeft=st.clientWidth*cx/100-view.clientWidth/2;}
  else if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();scan(cx,cy);}});
 q('hint').onclick=function(){hint=true;paint();var g=st.querySelector('.glow');if(g&&view.scrollWidth>view.clientWidth)view.scrollTo({left:g.offsetLeft-view.clientWidth/2,behavior:'smooth'});say('Look inside the circle','The gold circle marks the area.',3);st.focus({preventScroll:true});};
 view.scrollLeft=(st.clientWidth-view.clientWidth)/2;st.focus({preventScroll:true});}

/* ---- map page ---- */
var GLOW={ts:'#4cc9f5',ro:'#e3b64a',if:'#b3c46a'};
function draw(){var m=$('xmap');if(!m)return;var M=window.PT_MAPS[W],big=M.L1-M.L0>200,k=big?1:1.45,al=every(),px=function(lon){return (lon-M.L0)/(M.L1-M.L0)*M.W;},py=function(lat){return (M.T-lat)/(M.T-M.B)*M.H;},op=X.places.filter(isOpen);
 m.style.aspectRatio=M.W+'/'+M.H;m.style.minWidth=big?'760px':'680px';$('xall').textContent='All worlds '+al.n+' / '+al.of;$('xcount').innerHTML='Finds '+total()+' / '+ALL.length;$('xopen').textContent='Places open '+op.length+' / '+X.places.length;$('xprog').style.width=(100*total()/ALL.length)+'%';
 m.innerHTML='<svg viewBox="0 0 '+M.W+' '+M.H+'" aria-hidden="true"><defs><radialGradient id="rg"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="fg"><stop offset="0" stop-color="#8fa6c6" stop-opacity=".3"/><stop offset="1" stop-color="#8fa6c6" stop-opacity="0"/></radialGradient><mask id="mk">'+op.map(function(p){return '<circle cx="'+px(p.lon)+'" cy="'+py(p.lat)+'" r="'+(got(p)===3?150:115)*(big?1:1.15)+'" fill="url(#rg)"/>';}).join('')+'</mask></defs>'+
  '<path d="'+M.d+'" stroke="#223a5e" stroke-width="'+3*k+'" stroke-linecap="round"/><g mask="url(#mk)"><path d="'+M.d+'" stroke="'+GLOW[W]+'" stroke-width="'+3.4*k+'" stroke-linecap="round"/></g><g class="fog">'+X.places.filter(function(p){return !isOpen(p);}).map(function(p){return '<ellipse cx="'+(px(p.lon)-20)+'" cy="'+py(p.lat)+'" rx="95" ry="48" fill="url(#fg)"/>';}).join('')+'</g></svg>'+
  X.places.map(function(p,i){var o=isOpen(p),g=got(p);return '<button class="pin '+(o?'open':'shut')+(g===3?' done':'')+(o&&!S.v[p.k]?' new':'')+'" data-p="'+i+'" style="left:'+px(p.lon)/M.W*100+'%;top:'+py(p.lat)/M.H*100+'%"><i></i><span>'+e(p.n)+'</span><small>'+(o?g+' of 3':'Hidden')+'</small></button>';}).join('');
 $('xg').innerHTML=X.places.map(function(p,i){var o=isOpen(p),g=got(p);var im='<div class="im" style="background-image:url('+I(p.img)+')"></div>';
  return o?'<button class="pl" data-p="'+i+'">'+(S.v[p.k]?'':'<span class="flag">NEW</span>')+im+'<span class="bd"><h3>'+e(p.n)+'</h3><span class="small muted">'+dots(p)+(g===3?'Complete':g+' of 3 found')+'</span></span></button>'
   :'<div class="pl shut" id="pl-'+p.k+'" tabindex="-1">'+im+'<div class="bd"><h3>'+e(p.n)+'</h3><div class="small" style="margin-bottom:10px">'+e(p.ask)+' to enter.</div>'+playA()+'</div></div>';}).join('');}
function pick(ev){var b=ev.target.closest('[data-p]');if(!b)return;var p=X.places[+b.dataset.p];if(isOpen(p))return openPlace(p);toPlace(p);}
function toPlace(p){var t=$('pl-'+p.k);if(!t)return;t.scrollIntoView({behavior:'smooth',block:'center'});t.focus({preventScroll:true});}
function explore(){if(!window.PT_DEMO)window.onpopstate=onBack;refresh();text();draw();$('xmap').onclick=pick;$('xg').onclick=pick;var w=$('xmap').parentNode;w.scrollLeft=(w.scrollWidth-w.clientWidth)/2;if($('trail'))window.PT_TRAIL.draw($('trail'));
 var h=location.hash.slice(1),p=X.places.find(function(q){return q.k===h;});if(p){if(isOpen(p))openPlace(p);else toPlace(p);}}
/* the words on both pages that depend on the world */
function text(){document.querySelectorAll('[data-t]').forEach(function(n){var k=n.dataset.t;n.textContent=k==='kick'?L.name+' · Explore':k==='mkick'?L.name+' · Museum':k==='num'?X.num+' places':k==='mlead'?'Everything you found, trained and earned in '+L.name+', in one place.':X[k];});
 document.querySelectorAll('[data-museum]').forEach(function(a){a.href='museum.html?w='+W;});document.querySelectorAll('[data-explore]').forEach(function(a){a.href='explore.html?w='+W;});document.querySelectorAll('[data-cards]').forEach(function(a){a.href='cards.html?w='+W;});}

/* ---- museum page ---- */
/* the key of the Nexus: teeth 1 to 7 lie in Terrastate, 8 in Romaterra and 9 in Ironfront */
function keySVG(){var A={};P.WORLDS.forEach(function(w){var o=w===W?S:read(w);list(w).forEach(function(a){var m=/^key(\d)$/.exec(a.f.k);if(m&&o.f[a.id])A[m[1]]=1;});});var n=Object.keys(A).length,known=W==='ts'?total()>=ALL.length||A[8]||A[9]:true,h='<svg viewBox="0 0 640 130" role="img" aria-label="'+n+' of '+(known?9:7)+' key parts found"><g fill="none" stroke-width="2.5" stroke-linejoin="round"><circle cx="62" cy="62" r="34" stroke="#8fa6c6"/><circle cx="62" cy="62" r="17" stroke="#8fa6c6"/><path d="M96 50h20M96 74h20" stroke="#8fa6c6"/>',H=[34,20,42,28,38,18,32,26,36];
 for(var i=0;i<9;i++){if(i>6&&!known)break;var x=118+i*56,on=A[i+1],col=on?(i<7?'#fbbf24':'#ffe08a'):i<7?'#3a5078':'#f2655f';h+='<path d="M'+x+' 50h50v24h-10v'+H[i]+'h-26v-'+H[i]+'h-14z" stroke="'+col+'" '+(on?'fill="rgba(251,191,36,.16)"':'stroke-dasharray="'+(i<7?'4 5':'2 7')+'"')+'/><text x="'+(x+27)+'" y="68" text-anchor="middle" font-size="18" font-family="Georgia,serif" stroke="none" fill="'+(on?'#fbbf24':i<7?'#6f87ab':'#f2655f')+'">'+(on||i<7?i+1:'?')+'</text>';}
 return h+'</g></svg>';}
/* the plates or wheels of this world, with what they say */
function setRow(){if(!X.set)return '';var id={};ALL.forEach(function(a){var m=/^(?:tile|wheel)(\d)$/.exec(a.f.k);if(m)id[m[1]]=a.id;});
 return '<div class="keyr col"><div class="kick">'+e(X.set.n)+'</div><div class="set '+X.set.ic+'">'+X.set.p.map(function(t,i){var on=S.f[id[i+1]];return '<span class="'+(on?'on':'')+'"><i>'+e(X.set.l[i])+'</i><b>'+(on?e(t):'?')+'</b></span>';}).join('')+'</div></div>';}
function museum(){refresh();text();var deck=P.deck(W),nc=deck.filter(function(x){return SC.cards[x.id];}),LG=P.legacy(W).slice().reverse(),md=X.medals.filter(function(m){return SC.deeds[m[0]];}).length,al=every(),mk=[0,0,0,0];nc.forEach(function(x){mk[P.mark(x,SC)]++;});
 $('mcount').textContent='Finds '+total()+' / '+ALL.length+' · Cards '+nc.length+' / '+deck.length+' · Medals '+md+' / '+X.medals.length;$('mall').textContent='All worlds: '+al.n+' / '+al.of+' finds';
 $('mfinds').innerHTML=setRow()+(W==='ts'||S.f['sicilia.key8']||S.f['ardenwald.key9']?'<div class="keyr">'+keySVG()+'</div>':'')+X.places.map(function(p,i){var o=isOpen(p);return '<div class="cab"><div class="cn"><h3>'+e(p.n)+'</h3><div class="small muted">'+(got(p)===3?e(p.file):o?dots(p)+got(p)+' of 3':e(p.ask)+' to enter')+'</div></div><div class="vit">'+p.finds.map(function(f,j){return S.f[fid(p,f)]?'<button data-v="'+i+','+j+'">'+ic(f.ic)+'<span>'+e(f.n)+'</span></button>':'<div class="no">'+ic(o?f.ic:'lock')+'<span>'+(o?e(f.c):'Hidden')+'</span></div>';}).join('')+'</div></div>';}).join('');
 $('mstory').innerHTML=X.chapters.concat(F.last).map(function(c,i){return chapOpen(c)?'<article class="chap" id="'+c.k+'" tabindex="-1"><div class="kick">'+(c===F.last?'The last chapter':'Chapter '+(i+1))+'</div><h3>'+e(c.t)+'</h3>'+c.p.map(function(t){return '<p>'+e(t)+'</p>';}).join('')+'</article>':'<div class="chap" id="'+c.k+'"><div class="kick">'+(c===F.last?'The last chapter':'Chapter '+(i+1))+'</div><b class="muted">'+e(c.lock)+' to read this chapter.</b></div>';}).join('');
 $('mcards').innerHTML='<p class="muted small">'+(nc.length?'Bronze '+mk[1]+' · Silver '+mk[2]+' · Gold '+mk[3]+'. A card grows with the most units you had at one time, or with the rank of the commander. Press a card to see it.':'No cards yet. Train a unit in '+e(L.name)+' on this device and its card lights up here.')+'</p>'+[['Units',deck.filter(function(x){return x.kind==='unit';})]].concat(['army','defense','economy','science','diplomacy','intel','grand'].map(function(r){var l=deck.filter(function(x){return x.rl===r;});return [l[0]?l[0].role:'',l];})).filter(function(g){return g[1].length;}).map(function(g){return '<h3 class="sh">'+e(g[0])+' <span class="muted small">'+g[1].filter(function(x){return SC.cards[x.id];}).length+' / '+g[1].length+'</span></h3><div class="ths big">'+g[1].map(thumb).join('')+'</div>';}).join('');
 window.PT_TRAIL.wall($('mtrail'));
 $('mmed').innerHTML='<div class="md2">'+X.medals.map(function(m){return '<div class="mdl'+(SC.deeds[m[0]]?' on':'')+'">'+ic('medal')+'<div><b>'+e(m[1])+'</b><span>'+e(m[2])+(SC.deeds[m[0]]?' · Earned':'')+'</span></div></div>';}).join('')+'</div>';
 $('mtit').innerHTML=LG.length?'<div class="md2">'+LG.map(function(t){return '<div class="mdl on">'+ic('badge')+'<div><b>'+e(t.title)+'</b><span>Season '+e(t.season)+' · '+(t.won?'Won':'Rank '+e(t.rank)+' of '+e(t.total))+'</span></div></div>';}).join('')+'</div>':'<p class="muted">Finish a season and the title the world gives you hangs here.</p>';
 $('mfinds').onclick=function(ev){var b=ev.target.closest('[data-v]');if(!b)return;var v=b.dataset.v.split(','),p=X.places[+v[0]];findCard(p,p.finds[+v[1]],false);};
 $('mcards').onclick=function(ev){var b=ev.target.closest('[data-c]');if(b)showCard(b.dataset.c);};
 $('mkcode').onclick=function(){$('code').value=makeCode();$('code').select();var ok=function(){$('cmsg').textContent='Your code is ready and copied. Keep it somewhere safe.';},no=function(){$('cmsg').textContent='Your code is ready. Select it and copy it.';};try{navigator.clipboard.writeText($('code').value).then(ok,no);}catch(x){no();}};
 $('rscode').onclick=function(){var r=readCode($('code2').value);$('rmsg').textContent=r.err||('Restored. '+r.n+(r.n===1?' item was':' items were')+' added. Nothing you had was removed.');if(!r.err)museum();};
 var h=location.hash.slice(1);if(h&&/^(ch\d|last)$/.test(h)&&$(h))$(h).scrollIntoView();}

/* ---- keepsake code: finds, open places and cards of all worlds. Restoring only adds. ---- */
function crc(s){var h=5381;for(var i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(36);}
function makeCode(){var o={w:{},c:{},m:{},k:Object.keys(window.PT_TRAIL.stamps())};P.WORLDS.forEach(function(w){var q=w===W?S:read(w),sc=C.scan(w);o.w[w]={f:Object.keys(q.f),d:Object.keys(q.d)};o.c[w]=Object.keys(sc.cards);o.m[w]=sc.max;});var b=btoa(JSON.stringify(o));return 'PTW1-'+crc(b)+'-'+b;}
function readCode(t){t=String(t||'').replace(/\s+/g,'');var m=/^PTW1-([0-9a-z]+)-([A-Za-z0-9+/=]+)$/.exec(t),o,n=0,A=function(x){return Array.isArray(x)?x:[];};if(!t)return {err:'Paste your code first.'};if(!m||crc(m[2])!==m[1])return {err:'This code is not complete. Copy the whole code, from PTW1 to the end.'};
 try{o=JSON.parse(atob(m[2]));}catch(x){}if(!o||typeof o!=='object')return {err:'This code can not be read.'};
 P.WORLDS.forEach(function(w){var q=w===W?S:read(w),z=(o.w||{})[w]||{},ids={},ds={},ok={},have=C.scan(w).cards,max=C.js('pt_max_'+w,{}),nm=(o.m||{})[w]||{};
  list(w).forEach(function(a){ids[a.id]=1;});F[w].places.forEach(function(p){if(p.need)ds[p.need]=1;});P.deck(w).forEach(function(x){ok[x.id]=1;});
  A(z.f).forEach(function(k){if(ids[k]===1&&!q.f[k]){q.f[k]=Date.now();n++;}});A(z.d).forEach(function(k){if(ds[k]===1)q.d[k]=1;});C.ls('pt_world_'+w,JSON.stringify(q));
  A((o.c||{})[w]).forEach(function(k){if(ok[k]===1&&!have[k]){have[k]=1;n++;}});C.ls('pt_cards_'+w,JSON.stringify(Object.keys(have)));
  Object.keys(nm).forEach(function(k){var v=+nm[k];if(ok[k]===1&&v>0&&v<1e12&&!(max[k]>=v))max[k]=Math.floor(v);});C.ls('pt_max_'+w,JSON.stringify(max));});
 var st=window.PT_TRAIL.stamps(),wk=window.PT_TRAIL.week();A(o.k).forEach(function(k){if(/^\d{1,5}$/.test(k)&&+k<=wk&&!st[k]){st[k]=Date.now();n++;}});C.ls(window.PT_TRAIL.KEY,JSON.stringify(st));
 return {n:n};}
window.PTX={explore:explore,museum:museum,use:use,total:total,every:every,makeCode:makeCode,readCode:readCode,openPlace:openPlace,state:function(){return {w:W,X:X,S:S};},close:function(){document.querySelectorAll('.mb,.scn').forEach(function(n){var x=n.querySelector('[data-x]');if(x)x.click();});}};
})();
