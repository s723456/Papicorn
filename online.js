/* Papicorn çevrim içi: Firebase ile giriş ve canlı düello */
(()=>{
const CFG={apiKey:"AIzaSyDN35_oMo7nNVWOn8zmmMtZejaq8oWa-Gg",authDomain:"papi-corn.firebaseapp.com",projectId:"papi-corn",appId:"1:512283918572:web:8ab6ece911baa3b5d425c9",databaseURL:"https://papi-corn-default-rtdb.europe-west1.firebasedatabase.app"};
const FBURL='https://www.gstatic.com/firebasejs/10.12.2/firebase-',SURE=12000,N=10;
let ready;
const fb=()=>ready||(ready=window.__FB?Promise.resolve(window.__FB):(async()=>{
 const [a,au,d]=await Promise.all(['app','auth','database'].map(m=>import(FBURL+m+'.js')));
 const app=a.initializeApp(CFG),A=au.getAuth(app),D=d.getDatabase(app);let off=0;
 d.onValue(d.ref(D,'.info/serverTimeOffset'),s=>off=s.val()||0);await A.authStateReady();
 return{email:()=>A.currentUser&&A.currentUser.email,uid:()=>A.currentUser&&A.currentUser.uid,up:(e,p)=>au.createUserWithEmailAndPassword(A,e,p),in:(e,p)=>au.signInWithEmailAndPassword(A,e,p),
  set:(p,v)=>d.set(d.ref(D,p),v),get:async p=>(await d.get(d.ref(D,p))).val(),on:(p,f)=>d.onValue(d.ref(D,p),s=>f(s.val())),son:(p,n,f,h)=>d.onValue(d.query(d.ref(D,p),d.orderByKey(),d.limitToLast(n)),s=>f(s.val()),h),now:()=>Date.now()+off}})().catch(e=>{ready=null;throw e}));

const mail=k=>[...new TextEncoder().encode(k)].map(b=>b.toString(16).padStart(2,'0')).join('')+'@papicorn.app';
auth=async function(name,pw,pw2){
 const k=name.toLocaleLowerCase('tr');
 if(!/^[\p{L}\p{N}_]{3,12}$/u.test(name))return 'Kullanıcı adı 3–12 karakter olmalı (harf, rakam, _).';
 if(pw.length<6)return 'Şifre en az 6 karakter olmalı.';
 if(mode==='register'&&pw!==pw2)return 'Şifreler aynı değil.';
 try{const f=await fb();await (mode==='register'?f.up:f.in)(mail(k),pw)}
 catch(e){const c=e.code||'';return c.includes('email-already')?'Bu kullanıcı adı alınmış.':c.includes('network')||!c?'İnternet bağlantısını kontrol et.':c.includes('too-many')?'Çok fazla deneme. Biraz bekle.':'Kullanıcı adı veya şifre hatalı.'}
 if(!users[k])users[k]={name,created:Date.now(),coins:0,st:{g:0,w:0}};
 open_(k);return ''};

const E=(t,txt,css,fn)=>{const e=document.createElement(t);if(txt)e.textContent=txt;if(css)e.style.cssText=css;if(fn)e.onclick=fn;return e};
const BTN='display:block;width:100%;margin:8px 0;padding:14px;border-radius:14px;border:2px solid #5aa9ff;background:#101a44;color:#fff;font:700 16px system-ui';
let box,stops=[],timer;
const clean=()=>{stops.forEach(s=>s&&s());stops=[];clearInterval(timer)};
function screen(...kids){if(!box){box=E('div','','position:fixed;inset:0;z-index:1500;overflow:auto;background:#030612;color:#fff;padding:20px;text-align:center;font:16px system-ui');document.body.append(box)}box.replaceChildren(E('h2','⚔️ Canlı Düello','color:#ffd76a;-webkit-text-fill-color:#ffd76a'),...kids)}
const close=()=>{clean();box&&box.remove();box=null};
const exit=()=>E('button','Kapat',BTN,close);
const fail=e=>{console.error(e);clean();screen(E('p','Bağlantı kurulamadı. İnterneti ve veritabanı kurallarını kontrol et.'),exit())};

async function menu(){
 screen(E('p','Bağlanıyor…'));
 const f=await fb();
 if(!f.uid())return screen(E('p','Düello için çıkış yapıp yeni bir çevrim içi hesap açmalısın (Kayıt ol).'),exit());
 const inp=E('input','',BTN+';text-align:center');inp.placeholder='Oda kodu';inp.inputMode='numeric';inp.maxLength=5;
 const msg=E('p','','color:#ff9a9a');
 screen(E('button','Oda kur',BTN,()=>host(f).catch(fail)),inp,E('button','Odaya katıl',BTN,()=>join(f,inp.value.trim(),msg).catch(fail)),msg,exit());
}
const mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
function questions(){
 return mix(Q.filter(q=>q.lv)).map(q=>{const w=wrong(q).slice(0,3),o=mix([q[0],...w]);return{q:q[1],o,a:o.indexOf(q[0])}}).filter(x=>x.o.length===4).slice(0,N)}
async function host(f){
 const code=String(10000+Math.floor(Math.random()*90000));
 await f.set('rooms/'+code,{host:f.uid(),hostName:st.n,qs:questions()});
 screen(E('p','Arkadaşına bu kodu gönder:'),E('h1',code,'font-size:56px;letter-spacing:8px;color:#fff;-webkit-text-fill-color:#fff'),E('p','Rakip bekleniyor…'),exit());
 watch(f,code);
}
async function join(f,code,msg){
 if(!/^\d{5}$/.test(code))return msg.textContent='5 haneli kodu yaz.';
 const r=await f.get('rooms/'+code);
 if(!r)return msg.textContent='Böyle bir oda yok.';
 if(!r.qs||r.guest||r.host===f.uid())return msg.textContent='Bu odaya katılamazsın.';
 await f.set(`rooms/${code}/guest`,f.uid());
 await f.set(`rooms/${code}/guestName`,st.n);
 await f.set(`rooms/${code}/start`,f.now()+4000);
 watch(f,code);
}
function watch(f,code){
 clean();let room,shown;
 stops.push(f.on('rooms/'+code,r=>{room=r}));
 timer=setInterval(()=>{
  if(!room||!room.start)return;
  const t=f.now()-room.start,i=Math.floor(t/SURE),me=f.uid(),other=me===room.host?room.guest:room.host;
  const sum=u=>Object.values((room.ans||{})[u]||{}).reduce((a,b)=>a+b,0);
  const tablo=()=>E('h3',`${st.n}: ${sum(me)}  •  ${me===room.host?room.guestName||'Rakip':room.hostName}: ${sum(other)}`);
  if(t<0)return screen(E('h1',String(Math.ceil(-t/1000)),'font-size:72px;color:#fff;-webkit-text-fill-color:#fff'),E('p','Hazır ol!'));
  if(i>=room.qs.length){
   const a=sum(me),b=sum(other),key=a+':'+b;if(shown===key)return;shown=key;
   return screen(E('h1',a>b?'🏆 Kazandın!':a<b?'Kaybettin':'Berabere'),tablo(),E('button','Yeni düello',BTN,()=>{clean();menu().catch(fail)}),exit())}
  const q=room.qs[i],mine=((room.ans||{})[me]||{})[i],left=Math.ceil((SURE*(i+1)-t)/1000),key=i+':'+left+':'+mine+':'+sum(other);
  if(shown===key)return;shown=key;
  screen(tablo(),E('p',`Soru ${i+1}/${room.qs.length} • ⏱ ${left}`,'color:#ffd76a'),E('h3',q.q),
   ...q.o.map((o,n)=>E('button',o,BTN+(mine!==undefined&&n===q.a?';background:#157a3a':''),async()=>{
     if(mine!==undefined||Math.floor((f.now()-room.start)/SURE)!==i)return;
     const p=n===q.a?100+left*5:0;
     try{await f.set(`rooms/${code}/ans/${me}/${i}`,p)}catch(e){fail(e)}})),exit());
 },200);
}
/* jeton ve istatistikleri hesaba eşitle */
let busy=false;
async function sync(){
 if(busy||!me||me==='misafir'||!navigator.onLine)return;busy=true;
 try{const f=await fb(),k=me;
  if(f.uid()&&f.email()===mail(k)){
   const key='sync_'+f.uid(),local=()=>JSON.stringify({coins,g:st.g||0,w:st.w||0});
   let last=null;try{last=localStorage.getItem(key)}catch(e){}
   const mark=v=>{last=v;try{localStorage.setItem(key,v)}catch(e){}};
   if(ok!==k){
    const nk='names/'+mail(k).split('@')[0];if(!await f.get(nk))await f.set(nk,f.uid()).catch(console.error);
    const r=await f.get('users/'+f.uid());
    if(me===k){
     /* bu telefonda gönderilmemiş ilerleme yoksa sunucudaki geçerli */
     if(r&&(last===null||last===local())){coins=r.coins||0;st.g=r.g||0;st.w=r.w||0;keep();mark(local());draw()}
     ok=k}
   }
   if(ok===k&&me===k&&local()!==last){const v=local();await f.set('users/'+f.uid(),JSON.parse(v));mark(v)}
  }
 }catch(e){console.error(e)}
 busy=false}
let ok=null;
setInterval(()=>{if(!me)ok=null;sync()},3000);
/* misafir ya da yalnızca bu telefonda duran eski oturumlar giriş ekranına döner */
const cik=()=>{logout();draw()};
if(me==='misafir')cik();
else if(me&&navigator.onLine){const k=me;fb().then(f=>{if(me===k&&f.email()!==mail(k))cik()}).catch(()=>{})}
const fab=E('button','⚔️ Düello','position:fixed;right:12px;bottom:90px;z-index:1400;padding:12px 16px;border:0;border-radius:30px;background:#ffd76a;color:#111;font:800 15px system-ui;display:none',()=>menu().catch(fail));
document.body.append(fab);
/* düello yalnızca giriş yapıldıktan ve açılış ekranı kapandıktan sonra, ana sayfada görünür */
setInterval(()=>fab.style.display=me&&me!=='misafir'&&tab==='ana'&&!document.querySelector('.splash')?'block':'none',300);
/* gerçek arkadaşlar ve sohbet */
let pane,subs=[];
const drop=()=>{subs.forEach(s=>s&&s());subs=[]};
const shut=()=>{drop();pane&&pane.remove();pane=null};
const icinde=()=>(tab==='sohbet'||tab==='arkadas')&&me&&me!=='misafir';
function page(title,...kids){if(!pane)return;
 pane.replaceChildren(E('h2',title,'text-align:center'),...kids)}
const bad=e=>{console.error(e);page('Hata',E('p','Bağlantı kurulamadı. İnterneti ve veritabanı kurallarını kontrol et.'),E('button','Tekrar dene',BTN,()=>social().catch(bad)))};
const key=n=>mail(n.toLocaleLowerCase('tr')).split('@')[0];
async function social(){
 drop();page('💬 Arkadaşlar',E('p','Bağlanıyor…'));
 const benim=pane,f=await fb(),id=f.uid();
 if(!pane||pane!==benim)return;
 if(!id)return page('💬 Arkadaşlar',E('p','Önce hesabınla giriş yap.'));
 const inp=E('input','',BTN),msg=E('p'),reqs=E('div'),list=E('div');inp.placeholder='Arkadaşının kullanıcı adı';inp.maxLength=12;
 const add=async()=>{const n=inp.value.trim();if(!n)return;
  const to=await f.get('names/'+key(n));
  if(!to)return msg.textContent='Böyle bir kullanıcı yok. Uygulamayı güncel haliyle bir kez açmış olmalı.';
  if(to===id)return msg.textContent='Bu sensin.';
  if(await f.get(`friends/${id}/${to}`))return msg.textContent='Zaten arkadaşsınız.';
  await f.set(`requests/${to}/${id}`,st.n);msg.textContent='İstek gönderildi.';inp.value=''};
 page('💬 Arkadaşlar',inp,E('button','Arkadaş ekle',BTN,()=>add().catch(bad)),msg,reqs,list);
 subs.push(f.on('requests/'+id,async r=>{const out=[];
  for(const[from,n]of Object.entries(r||{})){
   if(!n||await f.get('names/'+key(n))!==from)continue;
   const del=()=>f.set(`requests/${id}/${from}`,null);
   out.push(E('p',n+' arkadaş olmak istiyor'),E('button','Kabul et',BTN,async()=>{try{await f.set(`friends/${from}/${id}`,st.n);await f.set(`friends/${id}/${from}`,n);await del()}catch(e){bad(e)}}),E('button','Reddet',BTN,()=>del().catch(bad)))}
  reqs.replaceChildren(...out)}));
 subs.push(f.on('friends/'+id,r=>{const a=Object.entries(r||{}).filter(x=>x[1]);
  list.replaceChildren(E('h3','Arkadaşların'),...(a.length?a.map(([o,n])=>E('button',n,BTN,()=>chat(f,o,n))):[E('p','Henüz arkadaşın yok.')]))}));
}
function chat(f,o,n){
 drop();const id=f.uid(),pair=[id,o].sort().join('_'),box2=E('div','','height:42vh;overflow:auto'),inp=E('input','',BTN),msg=E('p','','color:#ff9a9a');
 inp.placeholder='Mesaj yaz';inp.maxLength=300;
 const send=async()=>{const t=inp.value.trim();if(!t)return;inp.value='';
  try{await f.set(`chats/${pair}/${Math.floor(f.now())}-${Math.floor(Math.random()*1e6)}`,{from:id,to:o,text:t});msg.textContent=''}
  catch(e){inp.value=t;msg.textContent='Gönderilemedi.'}};
 inp.onkeydown=e=>{if(e.key==='Enter')send()};
 page(n,box2,inp,E('button','Gönder',BTN,send),msg,E('button','← Geri',BTN,()=>social().catch(bad)),
  E('button','Arkadaşlıktan çıkar',BTN,async()=>{try{await f.set(`friends/${id}/${o}`,null);await f.set(`friends/${o}/${id}`,null);await social()}catch(e){bad(e)}}));
 subs.push(f.on('chats/'+pair,r=>{box2.replaceChildren(...Object.keys(r||{}).sort().slice(-60).map(k=>{const m=r[k],mine=m.from===id;
  return E('div',m.text,`margin:6px 0;padding:10px 14px;border-radius:14px;width:fit-content;max-width:80%;overflow-wrap:anywhere;color:#fff;${mine?'margin-left:auto;background:#2b4bd8':'background:#4a4670'}`)}));box2.scrollTop=1e9}));
}
/* sohbet ve arkadaşlar artık alt menüdeki sekmelerin içinde */
document.head.append(E('style','#view p:empty{display:none}'));
const cizEski=draw;
draw=function(){cizEski();
 if(!icinde())return shut();
 const yeni=!pane;
 if(yeni)pane=E('div','','color:var(--ink);padding-bottom:90px');
 document.getElementById('view').replaceChildren(pane);
 if(yeni)social().catch(bad)};
/* Vida · 2 Kişi: gerçek rakip, oda koduyla. İkisine de aynı bölüm açılır. */
let mac=null;
const baslik=()=>{const h=box&&box.querySelector('h2');if(h)h.textContent='🔩 Vida · 2 Kişi'};
const goster=(...k)=>{screen(...k);baslik()};
const bitir=()=>{if(!mac)return;clearInterval(mac.t);mac.stop&&mac.stop();mac=null};
const pes=m=>m.f.set(`rooms/${m.kod}/ans/${m.f.uid()}/x`,0).catch(()=>{});
vsMatch=async function(){
 try{clean();bitir();goster(E('p','Bağlanıyor…'),exit());const f=await fb();if(!box)return;
  if(!f.uid())return goster(E('p','Önce hesabınla giriş yap.'),exit());
  const inp=E('input','',BTN+';text-align:center');inp.placeholder='Oda kodu';inp.inputMode='numeric';inp.maxLength=5;
  const msg=E('p','','color:#ff9a9a');
  goster(E('button','Oda kur',BTN,()=>vKur(f).catch(fail)),inp,E('button','Odaya katıl',BTN,()=>vKatil(f,inp.value.trim(),msg).catch(fail)),msg,exit());
 }catch(e){fail(e)}};
async function vKur(f){
 const kod=String(10000+Math.floor(Math.random()*90000));
 await f.set('rooms/'+kod,{host:f.uid(),hostName:st.n,tur:'vida',lvl:Math.floor(Math.random()*Math.min(VDN,50))});
 goster(E('p','Arkadaşına bu kodu gönder:'),E('h1',kod,'font-size:56px;letter-spacing:8px;color:#fff;-webkit-text-fill-color:#fff'),E('p','Rakip bekleniyor…'),exit());
 vBekle(f,kod);
}
async function vKatil(f,kod,msg){
 if(!/^\d{5}$/.test(kod))return msg.textContent='5 haneli kodu yaz.';
 const r=await f.get('rooms/'+kod);
 if(!r||r.tur!=='vida')return msg.textContent='Böyle bir vida odası yok.';
 if(r.guest||r.host===f.uid())return msg.textContent='Bu odaya katılamazsın.';
 await f.set(`rooms/${kod}/guest`,f.uid());
 await f.set(`rooms/${kod}/guestName`,st.n);
 await f.set(`rooms/${kod}/start`,f.now()+4000);
 vBekle(f,kod);
}
function vBekle(f,kod){
 clean();let oda;
 stops.push(f.on('rooms/'+kod,r=>{oda=r}));
 timer=setInterval(()=>{
  if(!oda||!oda.start)return;
  const kalan=Math.ceil((oda.start-f.now())/1000);
  if(kalan>0)return goster(E('h1',String(kalan),'font-size:72px;color:#fff;-webkit-text-fill-color:#fff'),E('p','Hazır ol!'));
  const ev=oda.host===f.uid(),rakip=ev?oda.guest:oda.host,ad=ev?oda.guestName||'Rakip':oda.hostName,lvl=oda.lvl;
  close();vBasla(f,kod,rakip,ad,lvl);
 },200);
}
function vBasla(f,kod,rakip,ad,lvl){
 vdStart(lvl);V.vs={foe:ad,done:0,total:V.plates.flatMap(P=>P.s).length};draw();
 const m=mac={f,kod,oyun:V};
 m.stop=f.on(`rooms/${kod}/ans/${rakip}`,a=>{
  if(mac!==m||V!==m.oyun||V.state!=='play')return;
  V.vs.done=Object.keys(a||{}).filter(k=>k!=='x').length;
  if(V.vs.done>=V.vs.total){V.state='lose';V.msg=ad+' önce bitirdi!';pes(m);draw()}
  else if(a&&a.x!==undefined){V.state='win';coins+=1000;save();V.msg=ad+' oyunu bıraktı veya delikleri doldu. +1.000 jeton';draw()}
  else vsBar()});
 m.t=setInterval(()=>{if(tab!=='vida'||V!==m.oyun){if(m.oyun.state==='play')pes(m);bitir()}},500);
}
const tikEski=vdTap;
vdTap=function(P,q,from){const once=q.out;tikEski(P,q,from);
 const m=mac;if(!m||V!==m.oyun||once||!q.out)return;
 const n=V.plates.flatMap(p=>p.s).filter(x=>x.out).length;
 m.f.set(`rooms/${m.kod}/ans/${m.f.uid()}/${n}`,1).catch(fail);
 if(V.state==='lose')pes(m)};
draw();
/* Yarışma odaları: 2–5 gerçek oyuncu, oda koduyla */
const SURE_Y=20000,ARA=4000,TUR=15,YUZ=['😎','🦊','🐼','🦁','🐸'];
const yg=(...k)=>{screen(...k);const h=box&&box.querySelector('h2');if(h)h.textContent='🚀 Gerçek oyuncularla yarış'};
function deste(r){
 const L=Q.filter(q=>level(q)===r+1||(r===4&&level(q)===6)),b=L.filter(q=>!q.m);
 return mix([...b,...mix(L.filter(q=>q.m)).slice(0,Math.ceil(b.length*.4))]).slice(0,TUR).map(q=>{const o=mix(q.slice(1));return{q:q[0],o,a:o.indexOf(q[1])}})}
async function yMenu(){
 try{clean();yg(E('p','Bağlanıyor…'),exit());const f=await fb();if(!box)return;
  if(!f.uid())return yg(E('p','Önce hesabınla giriş yap.'),exit());
  const inp=E('input','',BTN+';text-align:center');inp.placeholder='Oda kodu';inp.inputMode='numeric';inp.maxLength=5;
  const msg=E('p','','color:#ff9a9a');
  yg(E('p','Arkadaşının koduyla katıl:'),inp,E('button','Odaya katıl',BTN,()=>yKatil(f,inp.value.trim(),msg).catch(fail)),msg,
   E('p','Ya da yeni oda kur:'),...ROOMS.map((o,r)=>E('button',o[0]+' · ödül '+o[1]+' jeton',BTN,()=>yKur(f,r).catch(fail))),exit());
 }catch(e){fail(e)}}
async function yKur(f,r){
 yg(E('p','Oda kuruluyor…'));
 const kod=String(10000+Math.floor(Math.random()*90000));
 await f.set('rooms/'+kod,{host:f.uid(),hostName:st.n,tur:'yaris',r,qs:deste(r)});
 await f.set(`rooms/${kod}/p/${f.uid()}`,st.n);
 yBekle(f,kod);
}
async function yKatil(f,kod,msg){
 if(!/^\d{5}$/.test(kod))return msg.textContent='5 haneli kodu yaz.';
 const r=await f.get('rooms/'+kod);
 if(!r||r.tur!=='yaris')return msg.textContent='Böyle bir yarışma odası yok.';
 if(r.start)return msg.textContent='Bu yarışma başlamış.';
 if(Object.keys(r.p||{}).length>=5&&!(r.p||{})[f.uid()])return msg.textContent='Oda dolu.';
 await f.set(`rooms/${kod}/p/${f.uid()}`,st.n);
 yBekle(f,kod);
}
function yBekle(f,kod){
 clean();let oda,son,bitti=false;const ben=f.uid();
 stops.push(f.on('rooms/'+kod,r=>{oda=r}));
 timer=setInterval(()=>{
  if(!oda||!oda.p)return;
  const ids=Object.keys(oda.p).sort().slice(0,5);
  if(!ids.includes(ben)){clean();return yg(E('p','Oda dolu.'),exit())}
  if(!oda.start){
   const key=ids.join();if(son===key)return;son=key;
   const bas=E('button','Başlat',BTN,()=>f.set(`rooms/${kod}/start`,f.now()+4000).catch(fail));
   return yg(E('p','Arkadaşlarına bu kodu gönder:'),E('h1',kod,'font-size:56px;letter-spacing:8px;color:#fff;-webkit-text-fill-color:#fff'),
    E('p',`Oyuncular (${ids.length}/5): `+ids.map(u=>oda.p[u]).join(', ')),
    oda.host!==ben?E('p','Kurucunun başlatması bekleniyor…'):ids.length>1?bas:E('p','Başlamak için en az 2 oyuncu gerekli.'),exit());
  }
  const t=f.now()-oda.start;
  if(t<0){const k='s'+Math.ceil(-t/1000);if(son===k)return;son=k;return yg(E('h1',String(Math.ceil(-t/1000)),'font-size:72px;color:#fff;-webkit-text-fill-color:#fff'),E('p','Hazır ol!'))}
  /* puanlar her telefonda aynı veriden hesaplanır */
  const boy=SURE_Y+ARA,pts=Object.fromEntries(ids.map(u=>[u,0]));
  const cevap=(u,i)=>(((oda.ans||{})[u])||{})[i];
  let i=0,asama='soru',hizli=null;
  for(;i<oda.qs.length;i++){
   const gecen=t-i*boy;
   if(gecen<SURE_Y)break;
   let en=null;ids.forEach(u=>{const v=cevap(u,i);if(v===0)pts[u]=Math.max(0,pts[u]-1);else if(v>0&&(en===null||v<cevap(en,i)))en=u});
   if(en)pts[en]++;
   const tepe=Math.max(...Object.values(pts));
   const son_tur=i===oda.qs.length-1||(tepe>=5&&ids.filter(u=>pts[u]===tepe).length===1);
   if(gecen<boy){asama='sonuc';hizli=en;break}
   if(son_tur){asama='bitti';break}
  }
  if(i>=oda.qs.length)asama='bitti';
  const tablo=()=>E('p',ids.map((u,n)=>`${YUZ[n]} ${oda.p[u]}: ${pts[u]}`).join('   '),'font-weight:700');
  if(asama==='bitti'){
   if(bitti)return;bitti=true;clean();
   const tepe=Math.max(...Object.values(pts)),ilk=ids.filter(u=>pts[u]===tepe),kazandim=ilk.length===1&&ilk[0]===ben;
   st.g++;if(kazandim){st.w++;coins+=ROOMS[oda.r][1]}save();
   return yg(E('h1',kazandim?'🏆 Kazandın! +'+ROOMS[oda.r][1]+' jeton':ilk.length===1?oda.p[ilk[0]]+' kazandı':'Berabere'),tablo(),E('button','Yeni yarışma',BTN,()=>yMenu()),exit());
  }
  const q=oda.qs[i],benim=cevap(ben,i),kalan=Math.max(0,Math.ceil((i*boy+SURE_Y-t)/1000)),key=[i,asama,kalan,benim,asama==='sonuc'?hizli:''].join();
  if(son===key)return;son=key;
  yg(tablo(),E('p',asama==='soru'?`Tur ${i+1} • ⏱ ${kalan}`:(hizli?oda.p[hizli]+' en hızlı doğru yanıtı verdi.':'Doğru yanıt veren olmadı.'),'color:#ffd76a'),E('h2',q.q),
   ...q.o.map((o,n)=>E('button',o,BTN+((asama==='sonuc'||benim>0)&&n===q.a?';background:#157a3a':''),async()=>{
     const gecen=f.now()-oda.start-i*boy;
     if(asama!=='soru'||cevap(ben,i)!==undefined||gecen<0||gecen>=SURE_Y)return;
     try{await f.set(`rooms/${kod}/ans/${ben}/${i}`,n===q.a?Math.min(200,Math.max(1,Math.ceil(gecen/100))):0)}catch(e){fail(e)}})),
   benim!==undefined&&asama==='soru'?E('p',benim>0?'Doğru! Diğerleri bekleniyor…':'Yanlış. 1 puan gider.'):E('p',''),exit());
 },200);
}
const cizYaris=draw;
draw=function(){cizYaris();
 if(tab!=='odalar'||!me||me==='misafir')return;
 const v=document.getElementById('view');
 v.firstElementChild.after(E('button','👥 Gerçek oyuncularla oyna',BTN,()=>yMenu()))};
/* Papi Akış: herkesin gördüğü yazı ve küçük fotoğraf paylaşımları */
let akis=null,akisDur=null;
const akisKapat=()=>{akisDur&&akisDur();akisDur=null;akis=null};
const dugme=(t,fn,css)=>E('button',t,'width:auto;padding:8px 12px;margin:4px 6px 4px 0;'+(css||''),fn);
function kucult(dosya){return new Promise((tamam,hata)=>{const im=new Image(),u=URL.createObjectURL(dosya);
 im.onerror=hata;im.onload=()=>{let boy=720,out;do{const k=Math.min(1,boy/Math.max(im.width,im.height)),c=document.createElement('canvas');
   c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);
   out=c.toDataURL('image/jpeg',.65);boy=Math.round(boy*.8)}while(out.length>150000);URL.revokeObjectURL(u);tamam(out)};im.src=u})}
function akisKur(){
 const kok=akis=E('div','','padding-bottom:90px'),bas=E('div','','display:flex;justify-content:space-between;align-items:center');
 const yazi=E('textarea','','width:100%;box-sizing:border-box;min-height:70px;padding:12px;border-radius:14px;font:inherit');yazi.placeholder='Ne paylaşmak istersin?';yazi.maxLength=300;
 const on=E('img','','max-width:100%;border-radius:14px;display:none'),sec=E('input','','display:none'),msg=E('p'),liste=E('div','','');
 sec.type='file';sec.accept='image/*';let foto='',gonderiyor=false;const taslak={};let veri={},f;
 const uyar=e=>{console.error(e);msg.textContent='İşlem yapılamadı. İnterneti ve veritabanı kurallarını kontrol et.'};
 sec.onchange=async()=>{const x=sec.files[0];if(!x)return;try{foto=await kucult(x);on.src=foto;on.style.display='block';msg.textContent=''}catch(e){msg.textContent='Bu fotoğraf açılamadı.'}sec.value=''};
 const paylas=async()=>{const t=yazi.value.trim();if(!f||gonderiyor||(!t&&!foto))return;gonderiyor=true;msg.textContent='Gönderiliyor…';
  try{const g={uid:f.uid(),name:st.n,text:t,at:f.now()};if(foto)g.img=foto;
   await f.set(`posts/${Math.floor(f.now())}-${Math.floor(Math.random()*1e6)}`,g);yazi.value='';foto='';on.style.display='none';msg.textContent=''}
  catch(e){uyar(e)}gonderiyor=false};
 bas.append(dugme('←',()=>go('ana')),E('h2','PAPİ AKIŞ'),E('span'));
 kok.append(bas,yazi,on,sec,dugme('📷 Fotoğraf',()=>sec.click()),dugme('Paylaş',()=>paylas()),msg,liste);
 const dogru={};
 function ciz(){
  const odak=document.activeElement&&document.activeElement.dataset.gonderi,ben=f.uid(),engel=list('b');
  const kartlar=Object.keys(veri).sort().reverse().map(id=>{const x=veri[id];
   if(!x||!x.uid||!x.name||dogru[x.uid+x.name]!==true||engel.includes(x.name))return null;
   const k=E('div','','background:var(--card);border:1px solid var(--line);border-radius:18px;padding:12px;margin:12px 0;overflow-wrap:anywhere');
   k.append(E('b',x.name));
   if(x.img&&x.img.startsWith('data:image/jpeg;base64,')){const i=E('img','','display:block;width:100%;border-radius:12px;margin:8px 0');i.src=x.img;i.alt=x.name+' paylaşımı';k.append(i)}
   if(x.text)k.append(E('p',x.text));
   const begendi=!!(x.likes||{})[ben];
   k.append(dugme((begendi?'❤️ ':'🤍 ')+Object.keys(x.likes||{}).length,()=>f.set(`posts/${id}/likes/${ben}`,begendi?null:true).catch(uyar)));
   if(x.uid===ben)k.append(dugme('Sil',()=>f.set('posts/'+id,null).catch(uyar)));
   else k.append(dugme('🚩 Şikayet et',async e=>{try{await f.set(`reports/${Math.floor(f.now())}-${ben}`,{by:ben,post:id,who:x.uid});msg.textContent='';e.target.textContent='Şikayet edildi';e.target.disabled=true}catch(h){uyar(h)}}),
    dugme('⛔ Engelle',()=>{list('b').push(x.name);stat();ciz()}));
   Object.keys(x.com||{}).sort().forEach(c=>{const y=x.com[c];if(!y||engel.includes(y.name)||dogru[y.uid+y.name]!==true)return;
    const satir=E('p',y.name+': '+y.text,'margin:4px 0');if(y.uid===ben||x.uid===ben)satir.append(' ',dugme('×',()=>f.set(`posts/${id}/com/${c}`,null).catch(uyar),'padding:0 8px'));k.append(satir)});
   const yo=E('input','','width:100%;box-sizing:border-box');yo.placeholder='Yorum ekle';yo.maxLength=150;yo.dataset.gonderi=id;yo.value=taslak[id]||'';yo.oninput=()=>taslak[id]=yo.value;
   yo.onkeydown=async e=>{const t=yo.value.trim();if(e.key!=='Enter'||!t)return;taslak[id]='';yo.value='';
    try{await f.set(`posts/${id}/com/${Math.floor(f.now())}-${Math.floor(Math.random()*1e6)}`,{uid:ben,name:st.n,text:t})}catch(h){taslak[id]=t;uyar(h)}};
   k.append(yo);return k}).filter(Boolean);
  liste.replaceChildren(...(kartlar.length?kartlar:[E('p','Henüz paylaşım yok. İlkini sen yap.')]));
  if(odak){const i=[...liste.querySelectorAll('input')].find(i=>i.dataset.gonderi===odak);i&&i.focus()}
 }
 /* paylaşımdaki ad gerçekten o hesaba mı ait, kontrol et */
 async function dogrula(){
  const tum=Object.values(veri).flatMap(x=>x?[x,...Object.values(x.com||{})]:[]);
  for(const x of tum){if(!x||!x.uid||!x.name)continue;const a=x.uid+x.name;if(dogru[a]===undefined)dogru[a]=(await f.get('names/'+key(x.name)))===x.uid}
 }
 (async()=>{try{f=await fb();if(akis!==kok)return;
  if(!f.uid()){msg.textContent='Önce hesabınla giriş yap.';return}
  msg.textContent='';let sira=0;
  akisDur=f.son('posts',30,async r=>{const n=++sira;veri=r||{};try{await dogrula()}catch(e){uyar(e)}if(n===sira&&akis===kok)ciz()},uyar);
 }catch(e){uyar(e)}})();
}
const eskiAkis=window.social;
window.social=function(){
 if(!me||me==='misafir')return eskiAkis();
 if(!akis)akisKur();
 document.getElementById('view').append(akis)};
const cizAkis=draw;
draw=function(){if(tab!=='akis'||!me)akisKapat();cizAkis()};
})();
