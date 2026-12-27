/* Reads your own game saves in this browser and remembers which cards and deeds you have earned,
   the most of each unit you ever had at one time and the highest rank of each commander.
   Nothing is sent anywhere. Needs lz.js. Used by the /world/ pages and, when idle, by the homepage.
   Reads the running game and all save slots, and skips a save that has not changed since the last look. */
(function(){
/* The games keep big saves in IndexedDB (terrastate-saves / kv, see P6 in play.html). localStorage only holds a
   reserve copy or the save of a browser without that database, so both are read. */
var RAW={},SAVE={ts:'earth2026',ro:'romaterra',if:'ironfront'},MEM={};
/* falls back to memory when the browser blocks storage, so the page still works for this visit */
function ls(k,v){try{if(v===undefined){var r=localStorage.getItem(k);return r==null&&k in MEM?MEM[k]:r;}localStorage.setItem(k,v);delete MEM[k];}catch(e){if(v===undefined)return k in MEM?MEM[k]:null;MEM[k]=String(v);}}
function js(k,d){try{var v=JSON.parse(ls(k));return v&&typeof v==='object'?v:d;}catch(e){return d;}}
function parse(s){try{return JSON.parse(s.slice(0,3)==='LZ1'?window.PT_LZ.d(s.slice(3)):s);}catch(e){return null;}}
function sig(s){var h=0,st=Math.max(1,Math.floor(s.length/400));for(var i=0;i<s.length;i+=st)h=(h*31+s.charCodeAt(i))|0;return s.length+':'+h;}
function keys(w){var k=SAVE[w];return [k,k+'_auto',k+'_slot1',k+'_slot2',k+'_slot3'];}
/* reads the saves that changed since the last look; never creates or changes the database */
function load(){return new Promise(function(done){var end=false,fin=function(){if(!end){end=true;clearTimeout(t);done();}},t=setTimeout(fin,2500),rq;
 try{rq=window.indexedDB.open('terrastate-saves');}catch(e){return fin();}
 rq.onupgradeneeded=function(){try{rq.transaction.abort();}catch(e){}}; /* no games here yet: leave no empty database behind */
 rq.onerror=function(ev){if(ev&&ev.preventDefault)ev.preventDefault();fin();};rq.onblocked=fin;
 rq.onsuccess=function(){var db=rq.result;try{var st=db.transaction('kv','readonly'),os=st.objectStore('kv');
  Object.keys(SAVE).forEach(function(w){var seen=js('pt_scan_'+w,{});keys(w).forEach(function(k){var a=os.get(k+'#at');a.onsuccess=function(){var g='db'+a.result;if(a.result&&seen['db:'+k]===g)return;
   var v=os.get(k);v.onsuccess=function(){if(typeof v.result==='string')RAW[k]={s:v.result,g:g};};};});});
  st.oncomplete=st.onerror=st.onabort=function(){db.close();fin();};}catch(e){try{db.close();}catch(x){}fin();}};});}
function scan(w){
 var key=SAVE[w],cards=js('pt_cards_'+w,[]),deeds=js('pt_deeds_'+w,{}),seen=js('pt_scan_'+w,{}),max=js('pt_max_'+w,{}),have={},chg=false;
 if(!Array.isArray(cards))cards=[];cards.forEach(function(c){have[c]=1;});
 var card=function(id){if(!have[id]){have[id]=1;chg=true;}},deed=function(k){if(!deeds[k]){deeds[k]=1;chg=true;}},most=function(id,n){if(n>0&&!(max[id]>=n)){max[id]=n;chg=true;}};
 var look=function(id,s,g){if(!s||seen[id]===g)return;var G=parse(s);if(!G)return;seen[id]=g;chg=true;
  var me=G.countries&&G.you!=null?G.countries[G.you]:null;if(!me)return;
  var num={},add=function(o){for(var u in (o||{}))if(o[u]>0){card('u:'+u);num[u]=(num[u]||0)+Math.floor(o[u]);}};
  add(me.units);(me.fleets||[]).forEach(function(f){if(f)add(f.units);});
  for(var n in num)most('u:'+n,num[n]);
  if(window.PT_DATA)(me.queue||[]).forEach(function(q){if(q&&q.k&&window.PT_DATA[w].units.some(function(u){return u.k===q.k;}))card('u:'+q.k);});
  (me.commanders||[]).forEach(function(c){var ck=typeof c==='string'?c:(c&&c.k);if(ck)card('c:'+ck);});
  /* the whole staff: unlocked commanders, and their rank from experience (rank r needs 1.72 x (r-1)^1.487, as in the game) */
  var sf=me.staff||{},own=sf.own||{};(Array.isArray(sf.unl)?sf.unl:[]).forEach(function(k){if(typeof k==='string')card('c:'+k);});
  for(var q in own){var xp=own[q]&&+own[q].xp;if(xp>=0&&have['c:'+q])most('c:'+q,Math.min(100,1+Math.floor(Math.pow(xp/1.72,1/1.487)+1e-9)));}
  if(Array.isArray(me._ach))me._ach.forEach(deed);
 };
 keys(w).forEach(function(k){if(RAW[k]){look('db:'+k,RAW[k].s,RAW[k].g);delete RAW[k];}var s=ls(k);if(s)look(k,s,sig(s));});
 Object.keys(js(key+'_trophies',{})).forEach(deed);
 if(js(key+'_hall',[]).length||js(key+'_legacy',[]).length)deed('season_end');
 if(chg){ls('pt_cards_'+w,JSON.stringify(Object.keys(have)));ls('pt_deeds_'+w,JSON.stringify(deeds));ls('pt_scan_'+w,JSON.stringify(seen));ls('pt_max_'+w,JSON.stringify(max));}
 return {cards:have,deeds:deeds,max:max};}
window.PT_COLLECT={load:load,scan:scan,ls:ls,js:js,SAVE:SAVE,all:function(){Object.keys(SAVE).forEach(scan);}};
})();
