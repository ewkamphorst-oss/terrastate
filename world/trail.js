/* The trail of the week: three questions from the real cards and places of one world, the same for everybody, new every Monday.
   Made from the date, so nobody has to maintain it. A wrong answer costs nothing. Needs world.js. */
(function(){
var P=window.PT,e=P.esc,C=window.PT_COLLECT,KEY='pt_weeks',DAY=864e5,MON=Date.UTC(2026,0,5);
function week(t){return Math.floor(((t||Date.now())-MON)/(7*DAY));}
function rng(s){s=(s*2654435761)>>>0;return function(){s=(s+0x6D2B79F5)>>>0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
/* the name of the answer may not stand in the question */
function hide(t,n){n.replace(/^(The|Fort) /,'').split(/[\s-]+/).forEach(function(x){if(x.length<4)return;var b=x.replace(/(ies|y|s)$/i,'');t=t.replace(new RegExp('\\b'+b.replace(/[^A-Za-zÀ-ÿ]/g,'.')+'[a-z]*','gi'),'____');});return t.replace(/____(\s+____)+/g,'____');}
function make(n){var w=P.WORLDS[((n%3)+3)%3],r=rng(n+77),l=P.L[w],D=P.deck(w);
 function pick(a){return a.splice(Math.floor(r()*a.length),1)[0];}
 /* takes turns, so a question comes back only when all others have been asked */
 function turn(a,s){return a.splice((((Math.floor(n/3)*s+3)%a.length)+a.length)%a.length,1)[0];}
 function mix(good,rest){var o=[good];while(o.length<4&&rest.length)o.push(pick(rest));var s=[];while(o.length)s.push(pick(o));return s;}
 var U=D.filter(function(x){return x.kind==='unit'&&x.lore;}),u=turn(U,8),M=D.filter(function(x){return x.kind==='cmd'&&!x.start;}),c=turn(M,13),L=l.places.slice(),p=turn(L,5);
 return {n:n,w:w,q:[
  {k:'Unit',t:hide(u.lore,u.n),a:u.n,o:mix(u.n,U.map(function(x){return x.n;})),x:u},
  {k:'Commander',t:c.lore,a:c.n,o:mix(c.n,M.map(function(x){return x.n;})),x:c},
  {k:'Place',t:hide(p.p,p.n),a:p.n,o:mix(p.n,L.map(function(x){return x.n;})),pl:p}]};}
function stamps(){return C.js(KEY,{});}
function days(){var d=Math.ceil((MON+(week()+1)*7*DAY-Date.now())/DAY);return d<=1?'A new trail starts tomorrow.':'A new trail starts in '+d+' days.';}
function draw(el){var T=make(week()),st=stamps(),done=!!st[T.n],step=done?3:0,bad={},l=P.L[T.w];
 function show(msg){var h='<div class="kick">Trail of the week · '+e(l.name)+'</div>';
  if(step>=3)h+='<h2>'+(done?'You have this week\'s stamp':'All three found')+'</h2><p class="muted">'+T.q.map(function(q){return e(q.a);}).join(', ')+'. The stamp hangs in your museum. '+days()+'</p>';
  else{var q=T.q[step];h+='<h2>Which '+q.k.toLowerCase()+' is this?</h2><p class="tq">'+e(q.t)+'</p><div class="to">'+q.o.map(function(o,i){return '<button class="btn ghost sm" data-o="'+i+'"'+(bad[i]?' disabled':'')+'>'+e(o)+'</button>';}).join('')+'</div>';}
  h+='<p class="small muted" role="status" id="tmsg">'+e(msg||(step>=3?'':'Question '+(step+1)+' of 3. A wrong answer costs nothing. The answers are in the Codex.'))+'</p>';el.innerHTML=h;}
 show();
 el.onclick=function(ev){var b=ev.target.closest('[data-o]');if(!b)return;var q=T.q[step],i=+b.dataset.o,ok=q.o[i]===q.a;
  if(ok){step++;bad={};if(step===3){var s=stamps();s[T.n]=Date.now();C.ls(KEY,JSON.stringify(s));}show(step<3?'Right, '+q.a+'. Question '+(step+1)+' of 3.':'Right, '+q.a+'.');}
  else{bad[i]=1;show('Not '+q.o[i]+'. Try another one.');}
  var f=el.querySelector('[data-o]:not([disabled])');if(f)f.focus({preventScroll:true});};}
/* the stamps you have, newest first */
function wall(el){var st=stamps(),k=Object.keys(st).filter(function(n){return /^-?\d+$/.test(n);}).sort(function(a,b){return b-a;});
 el.innerHTML=k.length?'<div class="stmps">'+k.slice(0,60).map(function(n){var w=P.WORLDS[((n%3)+3)%3],d=new Date(MON+n*7*DAY);return '<span class="stmp s-'+w+'"><b>'+e(P.L[w].name)+'</b>'+d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})+'</span>';}).join('')+'</div>':'<p class="muted">Every week has a small trail with three questions, on the Explore page. Finish one and its stamp hangs here.</p>';return k.length;}
window.PT_TRAIL={week:week,make:make,draw:draw,wall:wall,stamps:stamps,KEY:KEY};
})();
