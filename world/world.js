/* Playterra worlds: shared code for /world/ pages. Needs data.js, lore.js and lz.js loaded first. */
(function(){
var D=window.PT_DATA,L=window.PT_LORE;
var WORLDS=['ts','ro','if'];
function qs(k){var m=new RegExp('[?&]'+k+'=([^&]+)').exec(location.search);return m?decodeURIComponent(m[1]):null;}
var ls=window.PT_COLLECT.ls;
var w=qs('w');if(WORLDS.indexOf(w)<0)w=ls('pt_world');if(WORLDS.indexOf(w)<0)w='ts';ls('pt_world',w);
document.body.classList.add('w-'+w);
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var RAR=['Common','Uncommon','Rare','Epic','Legendary'];
var CLS={
 ts:{inf:'Infantry',recon:'Recon',armor:'Armour',arty:'Artillery',cyber:'Cyber',support:'Support',airdef:'Air defence',air:'Air',sam:'Air defence'},
 ro:{inf:'Infantry',recon:'Scouts',armor:'Heavy cavalry',arty:'Siege',cyber:'Intrigue',support:'Support',airdef:'Skirmishers',air:'Ranged',sam:'Shield line'},
 if:{inf:'Infantry',recon:'Recon',armor:'Armour',arty:'Artillery',cyber:'Covert',support:'Support',airdef:'Air defence',air:'Air',sam:'Flak'}};
var SAVE={ts:'earth2026',ro:'romaterra',if:'ironfront'};
var PRIZE={ts:'the Nexus',ro:'Roma',if:'the Capital Sectors'};
var PAGES=[['index.html','Worlds'],['explore.html','Explore'],['museum.html','Museum'],['cards.html','Cards'],['codex.html','Codex'],['chronicle.html','Chronicle'],['heroes.html','Heroes'],['history.html','History']];
function link(p,ww){return p+'?w='+(ww||w);}

/* Cards of all units and all 50 commanders, how they grow, and where they live on the map. Part of world.js (see bouw/maak_site.py). */
/* every collectible of a world, in card order: 21 units, the six first commanders, then the rest of the staff */
var CR={c:['Common',0],r:['Rare',2],e:['Epic',3],l:['Legendary',4],g:['Supreme',4]},ORD=['army','defense','economy','science','diplomacy','intel','grand'];
function deck(ww){ww=ww||w;var d=D[ww],l=L[ww],out=[],S={};(d.staff||[]).forEach(function(s){S[s.k]=s;});
 d.units.forEach(function(u){out.push({id:'u:'+u.k,k:u.k,kind:'unit',n:u.n,tier:u.tier,rk:u.tier,rn:RAR[u.tier],cls:u.cls,phase:u.phase,atk:u.atk,def:u.def,bt:u.bt,fast:u.fast,req:u.req,art:u.art?'img/'+u.art:null,photo:u.art&&/\.jpg$|^v3\/eenheden\//.test(u.art),lore:l.units[u.k]||''});});
 d.cmd.forEach(function(c){var lc=l.cmd[c.k]||{},s=S[c.k]||{};out.push({id:'c:'+c.k,k:c.k,kind:'cmd',start:true,n:c.n,role:c.role,rl:s.role,rk:0,rn:'Common',d:c.d,ord:c.ord,alt:c.alt,art:'img/'+c.art,photo:/\.jpg$|^v3\/portretten\//.test(c.art),lore:lc.bio||''});});
 (d.staff||[]).filter(function(s){return !s.start;}).sort(function(a,b){return ORD.indexOf(a.role)-ORD.indexOf(b.role);}).forEach(function(s){var r=CR[s.rar]||CR.c;out.push({id:'c:'+s.k,k:s.k,kind:'cmd',n:s.n,role:(d.roles||{})[s.role]||s.role,rl:s.role,rk:r[1],rn:r[0],d:s.b,ord:{n:s.ord,d:s.od},deed:String(s.deed||'').replace(/\b1 (\w+)\(s\)/g,'1 $1').replace(/\(s\)/g,'s'),art:s.face?'img/'+s.face:null,photo:true,lore:s.bio});});
 out.forEach(function(x,i){x.no=i+1;x.of=out.length;});return out;}

/* a card grows from bronze to silver and gold: units by the most you ever had at one time, commanders by rank. Only the look of the card changes. */
var MARK=['','Bronze','Silver','Gold'],GROW=[[2500,25000],[1000,10000],[500,5000],[200,2000],[100,1000]],RANK=[10,50];
function steps(x){return x.kind==='cmd'?RANK:GROW[x.tier]||GROW[0];}
function mark(x,sc){if(!sc.cards[x.id])return 0;var n=(sc.max||{})[x.id]||0,s=steps(x);return n>=s[1]?3:n>=s[0]?2:1;}
function growth(x,sc){var m=mark(x,sc),n=(sc.max||{})[x.id]||0,s=steps(x);if(!m)return '';var a=s[0].toLocaleString('en-GB'),b=s[1].toLocaleString('en-GB'),now=x.kind==='cmd'?'Highest rank so far: '+Math.max(1,n)+'. ':n?'Most at one time: '+n.toLocaleString('en-GB')+'. ':'';
 return MARK[m]+' card. '+now+(m===3?'This card is as good as it gets.':(m===1?'Silver':'Gold')+(x.kind==='cmd'?' at rank ':' at ')+(m===1?a:b)+'.');}

/* where a card lives: units are listed with their place, commanders are divided over the two places of their role. Needs finds.js. */
var HOMES={};
function homes(ww){ww=ww||w;var F=window.PT_FINDS&&window.PT_FINDS[ww];if(!F)return {};if(HOMES[ww])return HOMES[ww];var h={},n={};
 F.places.forEach(function(p,i){p.u.split(',').forEach(function(k){h['u:'+k]=i;});});
 deck(ww).forEach(function(x){if(x.kind!=='cmd')return;var r=F.roles[x.rl]||[0],c=n[x.rl]=(n[x.rl]||0)+1;h[x.id]=r[(c-1)%r.length];});return HOMES[ww]=h;}

/* what opens when you press a card, the same on every page */
function cardInfo(x,ww){ww=ww||w;var l=L[ww],cl=CLS[ww],sc=window.PT_COLLECT.scan(ww),got=!!sc.cards[x.id],hi=homes(ww)[x.id],F=window.PT_FINDS&&window.PT_FINDS[ww],pl=F&&hi!=null?F.places[hi]:null;
 var rows=x.kind==='cmd'?[['Role',x.role],['Rarity',x.rn],['Bonus at rank 1',x.d],x.ord?['Order',x.ord.n+': '+x.ord.d]:null,['Unlocked by',x.start?'In your staff from the start':x.deed||'']]
  :[['Rarity',x.rn+' (tier '+x.tier+')'],['Type',x.phase===(cl[x.cls]||x.cls)?x.phase:x.phase+' · '+(cl[x.cls]||x.cls)],['Attack',x.atk],['Defence',x.def],['Training',x.bt+' turn'+(x.bt>1?'s':'')],['Speed',x.fast?'Fast':'Normal'],['Unlocked by',x.req||'Available from the start']];
 var kv=rows.filter(Boolean).map(function(r){return '<b>'+esc(r[0])+'</b><span>'+esc(r[1])+'</span>';}).join('');
 if(pl)kv+='<b>Seen at</b><span><a data-place="'+pl.k+'" href="explore.html?w='+ww+'#'+pl.k+'">'+esc(l.places[pl.i].n)+'</a></span>';
 var more=x.kind==='cmd'?(x.start?'<a class="btn ghost sm" href="heroes.html?w='+ww+'#'+x.k+'">Read the story</a>':'<a class="btn ghost sm" href="heroes.html?w='+ww+'#staff">The whole staff</a>'):'<a class="btn ghost sm" href="codex.html?w='+ww+'#'+x.k+'">Open in the Codex</a>';
 return cardHTML(x,{big:true,world:ww,mark:mark(x,sc)})+'<div class="tx"><div class="kick">'+(got?'Collected':'Not yet collected')+'</div><h2>'+esc(x.n)+'</h2><p>'+esc(x.lore)+'</p><div class="kv">'+kv+'</div>'+
  '<p class="muted small">'+(got?esc(growth(x,sc)):(x.kind==='cmd'?(x.start?'Start a season of ':'Unlock this commander in '):'Train this unit in ')+esc(l.name)+' on this device to collect the card. A card you have collected stays yours.')+'</p>'+
  '<div class="row" style="display:flex;gap:8px;flex-wrap:wrap">'+more+'<button class="btn ghost sm" data-share>'+icon('save')+'Save as image</button><a class="btn sm" href="../'+l.game+'">Play '+esc(l.name)+'</a></div></div>';}
function wireCard(el,x,ww){var sb=el.querySelector('[data-share]');if(sb)sb.onclick=function(){sb.disabled=true;shareCard(x,ww,mark(x,window.PT_COLLECT.scan(ww||w))).then(function(){sb.disabled=false;});};}
function openCard(x,ww){var m=modal(cardInfo(x,ww));wireCard(m,x,ww);var b=m.querySelector('.x');if(b)b.focus();return m;}

/* fallback for the few units without art: air units get a silhouette, the rest an empty frame */
function svgArt(x){var col='#c9d1e3';
 if(x.k==='mobile_shield')return '<img class="ph" src="img/fog.jpg" alt="">';
 if(x.cls==='air'||x.cls==='airdef')return '<svg viewBox="0 0 200 120" width="80%" aria-hidden="true"><g fill="'+col+'" opacity=".85"><path d="M20 62 L120 56 L150 40 L162 40 L150 58 L186 60 L186 66 L150 68 L162 86 L150 86 L120 70 L20 66 Z"/><path d="M60 62 L40 30 L52 30 L84 60 Z"/><path d="M60 66 L40 98 L52 98 L84 68 Z"/><circle cx="188" cy="63" r="4"/></g></svg>';
 return '';} /* no picture is better than a wrong one: units without a picture get an empty frame, no star */

function texture(ww){return 'img/'+(ww||w)+'-tex.jpg';}
function cardHTML(x,o){o=o||{};var ww=o.world||w,cl=CLS[ww];
 var cls='card '+(x.kind==='cmd'?'cm':'t'+x.tier)+(o.lock?' lock':'')+(o.big?' big':'')+(o.mark?' mk mk'+o.mark:'');
 var art=x.art?'<img src="'+esc(x.art)+'" alt="'+esc(x.n)+'" loading="lazy" onerror="this.style.display=\'none\'"'+(x.photo?' class="ph"':'')+'>':svgArt(x);
 var cn=cl[x.cls]||x.cls,ty=x.kind==='cmd'?'Commander · '+esc(x.role):(x.phase===cn?esc(cn):esc(x.phase)+' · '+esc(cn));
 var st=x.kind==='cmd'?'<span><b>'+esc(x.d.split(' ')[0])+'</b>'+esc(x.d.split(' ').slice(1).join(' '))+'</span>'
   :'<span><b>'+x.atk+'</b>attack</span><span><b>'+x.def+'</b>defence</span><span><b>'+x.bt+'</b>turns</span>';
 var rar=esc(x.rn);
 return '<div class="'+cls+'" data-id="'+esc(x.id)+'" tabindex="0" role="button"><div class="in" style="background-image:url('+texture(ww)+')">'+
  '<div class="nm"><span>'+esc(x.n)+'</span><small>'+rar+'</small></div>'+
  '<div class="art">'+art+(o.mark>1?'<span class="mkl">'+MARK[o.mark]+'</span>':'')+'</div><div class="ty">'+ty+'</div><div class="st">'+st+'</div>'+
  '<div class="fl">'+esc(x.lore)+'</div><div class="ft"><span>'+esc(L[ww].name)+'</span><span>'+x.no+' / '+x.of+'</span></div></div></div>';}

/* ---- reading your own game save (same website, so the browser shares it) ---- */
function readSave(ww){try{var s=ls(SAVE[ww||w]);if(!s)return null;var j=s.slice(0,3)==='LZ1'?PT_LZ.d(s.slice(3)):s;return JSON.parse(j);}catch(e){return null;}}
function collected(ww){return window.PT_COLLECT.scan(ww||w).cards;}
function hall(ww){try{return JSON.parse(ls(SAVE[ww||w]+'_hall'))||[];}catch(e){return [];}}
function legacy(ww){try{return JSON.parse(ls(SAVE[ww||w]+'_legacy'))||[];}catch(e){return [];}}

function topbar(active){var l=L[w];
 var h='<header class="tb"><div class="wrap"><a class="logo" href="../index.html"><img src="../icons/terrastate-64.png?v=2" alt="" width="28" height="28"><span>PLAY<b>TERRA</b></span></a><nav class="tbl" aria-label="Worlds">';
 PAGES.forEach(function(p){h+='<a href="'+link(p[0])+'"'+(p[0]===active?' class="on" aria-current="page"':'')+'>'+p[1]+'</a>';});
 h+='</nav><a class="btn sm" href="../'+l.game+'">Play '+esc(l.name)+' ▶︎</a></div></header>';return h;}
function switcher(page){var h='<div class="ws" role="tablist" aria-label="Choose a world">';
 WORLDS.forEach(function(ww){h+='<a href="'+page+'?w='+ww+'"'+(ww===w?' class="on" aria-selected="true"':'')+' role="tab"><b>'+esc(L[ww].name)+'</b><span>'+esc(L[ww].era)+'</span></a>';});return h+'</div>';}
function footer(){return '<footer><div class="wrap"><a href="../index.html">playterrastate.nl</a> · <a href="'+link('cards.html')+'">Cards</a> · <a href="'+link('explore.html')+'">Explore</a> · <a href="'+link('museum.html')+'">Museum</a> · <a href="'+link('codex.html')+'">Codex</a> · <a href="'+link('chronicle.html')+'">Chronicle</a> · <a href="'+link('heroes.html')+'">Heroes</a> · <a href="'+link('history.html')+'">History</a> · <a href="https://discord.gg/aYPtmqCHvU" target="_blank" rel="noopener">Discord</a><br>All nations, people and events in these worlds are fiction. Unit names and numbers come from the games. © 2026 Wim Kamphorst</div></footer>';}

function modal(inner){var bg=document.createElement('div');bg.className='mb';bg.innerHTML='<div class="md" role="dialog" aria-modal="true">'+inner+'<button class="btn ghost sm x" data-x aria-label="Close">✕</button></div>';
 document.body.appendChild(bg);var close=function(){bg.remove();document.removeEventListener('keydown',kd);};var kd=function(e){if(e.key==='Escape')close();};
 document.addEventListener('keydown',kd);bg.addEventListener('click',function(e){if(e.target===bg||e.target.hasAttribute('data-x'))close();});return bg;}
function fmt(n){n=+n||0;if(n>=1e9)return (n/1e9).toFixed(1)+' bn';if(n>=1e6)return (n/1e6).toFixed(1)+' m';return Math.round(n).toLocaleString('en-GB');}


/* ---- share as image (drawn on a canvas, no outside services) ---- */
function loadImg(src){return new Promise(function(res){var i=new Image();i.onload=function(){res(i);};i.onerror=function(){res(null);};i.src=src;});}
function wrapText(c,t,x,y,mw,lh,max){var words=String(t||'').split(' '),line='',n=0;for(var i=0;i<words.length;i++){var test=line?line+' '+words[i]:words[i];if(c.measureText(test).width>mw&&line){if(n===max-1){while(c.measureText(line+'…').width>mw&&line.length)line=line.slice(0,-1);c.fillText(line+'…',x,y);return y+lh;}c.fillText(line,x,y);y+=lh;n++;line=words[i];}else line=test;}if(line)c.fillText(line,x,y);return y+lh;}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function deliver(cv,name){cv.toBlob(function(b){if(!b)return;var f=null;try{f=new File([b],name,{type:'image/png'});}catch(e){}
 if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:name}).catch(function(){});return;}
 var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},1500);},'image/png');}
var RCOL=['#9aa5bd','#4ade80','#60a5fa','#c084fc','#fbbf24'];
function shareCard(x,ww,mk){ww=ww||w;var W=630,H=880,cv=document.createElement('canvas');cv.width=W;cv.height=H;var c=cv.getContext('2d'),col=x.kind==='cmd'?'#f5d27a':RCOL[x.tier],F='system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif';
 return Promise.all([loadImg(texture(ww)),x.art?loadImg(x.art):Promise.resolve(null)]).then(function(r){var tex=r[0],art=r[1];
  var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,col);g.addColorStop(.45,'#0b0f17');g.addColorStop(1,col);c.fillStyle=g;rr(c,0,0,W,H,36);c.fill();
  c.save();rr(c,18,18,W-36,H-36,24);c.clip();c.fillStyle='#0f1420';c.fillRect(0,0,W,H);
  if(tex){c.globalAlpha=.35;for(var tx=0;tx<W;tx+=180)for(var ty=0;ty<H;ty+=180)c.drawImage(tex,tx,ty,180,180);c.globalAlpha=1;}
  c.fillStyle='rgba(9,12,20,.62)';c.fillRect(0,0,W,H);
  c.fillStyle='#fff';c.font='800 34px '+F;c.textBaseline='top';wrapText(c,x.n,40,40,W-210,38,2);
  c.fillStyle=col;c.font='700 18px '+F;c.textAlign='right';c.fillText(x.rn.toUpperCase(),W-40,48);c.textAlign='left';
  var ax=40,ay=120,aw=W-80,ah=430;var rg=c.createRadialGradient(W/2,ay+ah*.45,20,W/2,ay+ah/2,ah*.7);rg.addColorStop(0,'#2a3248');rg.addColorStop(1,'#0c1019');c.fillStyle=rg;rr(c,ax,ay,aw,ah,16);c.fill();
  if(art){c.save();rr(c,ax,ay,aw,ah,16);c.clip();var s=Math.min(aw/art.width,ah/art.height);var dw=art.width*s,dh=art.height*s;c.drawImage(art,ax+(aw-dw)/2,ay+(ah-dh)*(x.photo?0.14:0.5),dw,dh);c.restore();}
  c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=2;rr(c,ax,ay,aw,ah,16);c.stroke();if(mk>1){c.fillStyle='rgba(4,7,14,.8)';c.fillRect(ax+14,ay+ah-52,130,38);c.fillStyle=mk===3?'#fbbf24':'#dfe7f2';c.font='800 20px '+F;c.textAlign='center';c.fillText(MARK[mk].toUpperCase(),ax+79,ay+ah-44);c.textAlign='left';}
  var cl=CLS[ww],cn=x.kind==='cmd'?'':(cl[x.cls]||x.cls);c.fillStyle='#c9d1e3';c.font='600 18px '+F;c.fillText((x.kind==='cmd'?'COMMANDER · '+x.role:(x.phase===cn?cn:x.phase+' · '+cn)).toUpperCase(),40,570);
  var stats=x.kind==='cmd'?[[x.d.split(' ')[0],x.d.split(' ').slice(1).join(' ')]]:[[x.atk,'attack'],[x.def,'defence'],[x.bt,'turns']];var bw=(W-80-(stats.length-1)*12)/stats.length;
  stats.forEach(function(st,i){var bx=40+i*(bw+12);c.fillStyle='rgba(0,0,0,.5)';rr(c,bx,604,bw,74,12);c.fill();c.strokeStyle='rgba(255,255,255,.14)';c.stroke();c.textAlign='center';c.fillStyle='#fff';c.font='800 32px '+F;c.fillText(String(st[0]),bx+bw/2,612);c.fillStyle='#b9c2d6';c.font='500 16px '+F;c.fillText(String(st[1]),bx+bw/2,650);c.textAlign='left';});
  c.fillStyle='#d6dceb';c.font='italic 20px Georgia,serif';wrapText(c,x.lore,40,700,W-80,27,3);
  c.fillStyle='#8d97ad';c.font='700 16px '+F;c.fillText((L[ww].name+' · '+x.no+' / '+x.of).toUpperCase(),40,812);c.textAlign='right';c.fillText('PLAYTERRASTATE.NL/WORLD',W-40,812);c.textAlign='left';
  c.restore();deliver(cv,(L[ww].name+'-'+x.n).replace(/[^A-Za-z0-9]+/g,'-')+'.png');});}
function shareFront(el){var W=1200,H=1600,cv=document.createElement('canvas');cv.width=W;cv.height=H;var c=cv.getContext('2d'),S='Georgia,"Times New Roman",serif';
 var q=function(s){var n=el.querySelector(s);return n?n.textContent.trim():'';};var mt=[].map.call(el.querySelectorAll('.mt span'),function(n){return n.textContent;});var ph=el.querySelector('.ph');var paras=[].map.call(el.querySelectorAll('.cols p'),function(n){return n.textContent;});
 var bg=getComputedStyle(el).backgroundColor||'#efe7d6';
 return loadImg(ph?ph.getAttribute('src'):'').then(function(img){c.fillStyle=bg;c.fillRect(0,0,W,H);c.fillStyle='#1d1a15';c.textBaseline='top';c.textAlign='center';
  c.font='16px '+S;c.fillText(q('.mast div').toUpperCase(),W/2,50);c.font='900 92px '+S;c.fillText(q('.mast h1').toUpperCase(),W/2,78,W-100);
  c.fillRect(60,186,W-120,2);c.font='18px '+S;c.textAlign='left';c.fillText((mt[0]||'').toUpperCase(),60,198);c.textAlign='center';c.fillText((mt[1]||'').toUpperCase(),W/2,198);c.textAlign='right';c.fillText('PLAYTERRASTATE.NL',W-60,198);
  c.fillRect(60,228,W-120,2);c.fillRect(60,234,W-120,2);c.textAlign='center';c.font='900 60px '+S;var y=wrapText(c,q('.hl'),W/2,268,W-140,66,3);c.font='italic 28px '+S;y=wrapText(c,q('.sub'),W/2,y+6,W-160,34,2);
  y+=16;var ih=500;if(img){var s=Math.max((W-120)/img.width,ih/img.height),dw=img.width*s,dh=img.height*s;c.save();c.beginPath();c.rect(60,y,W-120,ih);c.clip();c.filter='grayscale(.85) sepia(.25) contrast(1.05)';c.drawImage(img,60+(W-120-dw)/2,y+(ih-dh)/2,dw,dh);c.filter='none';c.restore();c.strokeStyle='#1d1a15';c.lineWidth=2;c.strokeRect(60,y,W-120,ih);}
  y+=ih+28;c.textAlign='left';c.font='27px '+S;var yy=y;
  paras.slice(0,5).forEach(function(p){if(yy<H-170)yy=wrapText(c,p,60,yy,W-120,36,Math.max(1,Math.floor((H-150-yy)/36)))+12;});
  var Hn=Math.min(H,Math.max(1150,yy+110));c.fillStyle='#1d1a15';c.fillRect(60,Hn-90,W-120,2);c.textAlign='center';c.font='italic 22px '+S;c.fillText('Read the whole edition and play for free at playterrastate.nl/world',W/2,Hn-70);
  var cv2=document.createElement('canvas');cv2.width=W;cv2.height=Hn;cv2.getContext('2d').drawImage(cv,0,0);cv=cv2;
  deliver(cv,q('.mast h1').replace(/[^A-Za-z0-9]+/g,'-')+'.png');});}

var ICO={'compass':'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M15.5 8.5l-2 5-5 2 2-5z','book':'M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z','medal':'M12 15m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M8.5 11.5 6 3h4l2 4.5L14 3h4l-2.5 8.5','museum':'M3 9l9-5 9 5zM5.5 9v8M9.8 9v8M14.2 9v8M18.5 9v8M4 17h16M3 20.5h18','cards':'M9 6.5h10v14H9zM6 17.5 4.2 5.2 14 3.5M14 10.5l2 3-2 3-2-3z','news':'M4 5h13v15H6a2 2 0 0 1-2-2zM17 9h3v9a2 2 0 0 1-2 2h-1M7 8.5h7M7 12h3v4H7zM12.5 12H14M12.5 16H14','scroll':'M7 4h11a2 2 0 0 1 2 2v2h-4M16 4a2 2 0 0 0-2 2v12a2 2 0 0 1-4 0v-1H4v1a2 2 0 0 0 2 2h6M7 4a2 2 0 0 0-2 2v11M8 8.5h3M8 12h3','print':'M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z','save':'M12 4v11M8 11l4 4 4-4M5 20h14'};
function icon(k){return '<svg class="pi" viewBox="0 0 24 24" aria-hidden="true"><path d="'+ICO[k]+'"/></svg>';}
[].forEach.call(document.querySelectorAll('[data-ic]'),function(n){n.outerHTML=icon(n.getAttribute('data-ic'));});
window.PT={icon:icon,mark:mark,MARK:MARK,growth:growth,homes:homes,cardInfo:cardInfo,wireCard:wireCard,openCard:openCard,shareCard:shareCard,shareFront:shareFront,w:w,D:D,L:L,WORLDS:WORLDS,RAR:RAR,CLS:CLS,PRIZE:PRIZE,esc:esc,deck:deck,cardHTML:cardHTML,collected:collected,hall:hall,legacy:legacy,readSave:readSave,topbar:topbar,switcher:switcher,footer:footer,modal:modal,link:link,fmt:fmt,ls:ls};
})();
