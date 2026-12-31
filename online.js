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
setInterval(()=>fab.style.display=me&&me!=='misafir'&&tab==='ana'&&!document.querySelector('.splash')&&!document.querySelector('#okeykat:not([style*=none])')?'block':'none',300);
/* gerçek arkadaşlar ve sohbet */
let pane,subs=[];
const drop=()=>{subs.forEach(s=>s&&s());subs=[]};
const shut=()=>{drop();sonBirak();talkKapat();pane&&pane.remove();pane=null};
const icinde=()=>(tab==='sohbet'||tab==='arkadas')&&me&&me!=='misafir';
function page(title,...kids){if(!pane)return;
 pane.replaceChildren(E('h2',title,'text-align:center'),...kids)}
const bad=e=>{console.error(e);page('Hata',E('p','Bağlantı kurulamadı. İnterneti ve veritabanı kurallarını kontrol et.'),E('button','Tekrar dene',BTN,()=>social().catch(bad)))};
const key=n=>mail(n.toLocaleLowerCase('tr')).split('@')[0];
const DM_CSS=`.dm{font:15px/1.4 system-ui,Roboto,sans-serif;color:#f3f4fb;text-align:left}.dm *{box-sizing:border-box}
.dm button{margin:0;border:0;box-shadow:none;animation:none;cursor:pointer;color:inherit;font:700 14px system-ui;background:#1b2147;border-radius:12px;padding:10px 14px}
.dm input{margin:0;border:0;box-shadow:none;background:#171d3d;color:#fff;font:16px system-ui;border-radius:24px;padding:12px 18px;width:100%;min-width:0;text-align:left}
.dm.list{background:#0a0e24;border-radius:22px;padding:16px}.dm h2{margin:0 0 14px;font-size:22px;color:#fff;-webkit-text-fill-color:#fff}
.dm .add{display:flex;gap:8px}.dm .add button{background:#ffd76a;color:#201500;border-radius:24px}
.dm .av{width:52px;height:52px;border-radius:50%;flex:none;display:grid;place-items:center;font:800 21px system-ui;color:#fff}
.dm .satir{display:flex;align-items:center;gap:12px;width:100%;padding:9px 0;background:none;text-align:left}
.dm .satir div{min-width:0;flex:1}.dm .satir b,.dm .satir small{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.dm .satir small{color:#99a0c4;font-weight:500}
.dm.talk{position:absolute;inset:0;display:flex;flex-direction:column;background:#0a0e24}
.dm header{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 10px;border-bottom:1px solid #222a52}
.dm header .av{width:38px;height:38px;font-size:16px}.dm header b{flex:1;font-size:17px}.dm header button{background:none;font-size:24px;padding:2px 10px}
.dm .akis{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:3px}
.dm .gun{align-self:center;color:#8a91b8;font-size:12px;margin:12px 0 6px}
.dm .m{max-width:78%;width:fit-content;flex:none;padding:8px 12px 6px;border-radius:18px 18px 18px 5px;overflow-wrap:anywhere;white-space:pre-wrap;background:#1d2448;align-self:flex-start;font-size:16px}
.dm .m.ben{align-self:flex-end;border-radius:18px 18px 5px 18px;background:#ffd76a;color:#201500}.dm .m time{display:block;text-align:right;font-size:10px;opacity:.6;line-height:1.2;margin-top:2px}
.dm footer{display:flex;gap:8px;align-items:center;padding:8px 10px calc(10px + env(safe-area-inset-bottom,0px))}
.dm footer button{width:46px;height:46px;flex:none;border-radius:50%;background:#ffd76a;color:#201500;font-size:20px;padding:0}
.dm .uyari{color:#ff9a9a;text-align:center;margin:4px}`;
const avatar=n=>E('span',n[0].toLocaleUpperCase('tr'),'background:hsl('+[...n].reduce((a,c)=>a+c.charCodeAt(0)*37,0)%360+' 55% 42%)');
const sinif=(e,c)=>{e.className=c;return e};
const saat=ms=>new Date(ms).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});
let talk=null;
const talkKapat=()=>{talk&&talk.remove();talk=null};
function dm(c,...k){const host=E('div'),kok=host.attachShadow({mode:'open'}),d=sinif(E('div'),'dm '+c);
 host.style.cssText=c==='talk'?'all:initial!important;position:fixed!important;inset:0!important;z-index:2000!important;display:block!important':'all:initial!important;display:block!important;width:100%!important';
 d.append(...k);kok.append(E('style',DM_CSS),d);return host}
let son_=[];
const sonBirak=()=>{son_.forEach(s=>s&&s());son_=[]};
async function social(){
 talkKapat();drop();page('💬 Mesajlar',E('p','Bağlanıyor…'));
 const benim=pane,f=await fb(),id=f.uid();
 if(!pane||pane!==benim)return;
 if(!id)return page('💬 Mesajlar',E('p','Önce hesabınla giriş yap.'));
 const inp=E('input'),msg=E('p'),reqs=E('div'),list=E('div');inp.placeholder='Kullanıcı adıyla arkadaş ekle';inp.maxLength=12;
 const add=async()=>{const n=inp.value.trim();if(!n)return;
  const to=await f.get('names/'+key(n));
  if(!to)return msg.textContent='Böyle bir kullanıcı yok. Uygulamayı güncel haliyle bir kez açmış olmalı.';
  if(to===id)return msg.textContent='Bu sensin.';
  if(await f.get(`friends/${id}/${to}`))return msg.textContent='Zaten arkadaşsınız.';
  await f.set(`requests/${to}/${id}`,st.n);msg.textContent='İstek gönderildi.';inp.value=''};
 const ekle=sinif(E('div'),'add');ekle.append(inp,E('button','Ekle','',()=>add().catch(bad)));
 pane.replaceChildren(dm('list',E('h2','Mesajlar'),ekle,msg,reqs,list));
 subs.push(f.on('requests/'+id,async r=>{const out=[];
  for(const[from,n]of Object.entries(r||{})){
   if(!n||await f.get('names/'+key(n))!==from)continue;
   if(await f.get(`blocks/${id}/${from}`).catch(()=>null))continue;
   const del=()=>f.set(`requests/${id}/${from}`,null);
   out.push(E('p',n+' arkadaş olmak istiyor'),E('button','Kabul et','margin-right:8px',async()=>{try{await f.set(`friends/${from}/${id}`,st.n);await f.set(`friends/${id}/${from}`,n);await del()}catch(e){bad(e)}}),E('button','Reddet','',()=>del().catch(bad)))}
  reqs.replaceChildren(...out)}));
 subs.push(f.on('friends/'+id,r=>{const a=Object.entries(r||{}).filter(x=>x[1]);sonBirak();
  list.replaceChildren(...(a.length?a.map(([o,n])=>{const b=sinif(E('button','','',()=>chat(f,o,n)),'satir'),t=E('div'),alt=E('small','Sohbete başla');
   t.append(E('b',n),alt);b.append(sinif(avatar(n),'av'),t);
   son_.push(f.son('chats/'+[id,o].sort().join('_'),1,v=>{const[k,m]=Object.entries(v||{})[0]||[];if(m)alt.textContent=(m.from===id?'Sen: ':'')+m.text+' · '+saat(+k.split('-')[0])},console.error));
   return b}):[E('p','Henüz arkadaşın yok.')]))}));
}
function chat(f,o,n){
 talkKapat();drop();sonBirak();const id=f.uid(),pair=[id,o].sort().join('_'),akis=sinif(E('div'),'akis'),inp=E('input'),uyari=sinif(E('div'),'uyari'),bas=E('header'),alt=E('footer');
 inp.placeholder='Mesaj yaz…';inp.maxLength=300;
 const send=async()=>{const t=inp.value.trim();if(!t)return;inp.value='';inp.focus();
  try{await f.set(`chats/${pair}/${Math.floor(f.now())}-${Math.floor(Math.random()*1e6)}`,{from:id,to:o,text:t});uyari.textContent=''}
  catch(e){inp.value=t;uyari.textContent='Gönderilemedi.'}};
 inp.onkeydown=e=>{if(e.key==='Enter')send()};
 let emin=false;
 const cikar=E('button','⋯','',async()=>{if(!emin){emin=true;cikar.textContent='Arkadaşlıktan çıkar?';cikar.style.fontSize='13px';return}
  try{await f.set(`friends/${id}/${o}`,null);await f.set(`friends/${o}/${id}`,null);await social()}catch(e){bad(e)}});
 cikar.setAttribute('aria-label','Seçenekler');
 const geri=E('button','‹','',()=>social().catch(bad));geri.setAttribute('aria-label','Geri');
 const yolla=E('button','➤','',send);yolla.setAttribute('aria-label','Gönder');
 bas.append(geri,sinif(avatar(n),'av'),E('b',n),cikar);alt.append(inp,yolla);
 talk=dm('talk',bas,akis,uyari,alt);talk.dataset.kim=o;document.body.append(talk);
 subs.push(f.on('chats/'+pair,r=>{let gun='';const out=[];
  for(const k of Object.keys(r||{}).sort().slice(-60)){const m=r[k],ms=+k.split('-')[0],g=new Date(ms).toLocaleDateString('tr-TR',{day:'numeric',month:'long'});
   if(g!==gun){gun=g;out.push(sinif(E('div',g),'gun'))}
   const b=sinif(E('div',m.text),'m'+(m.from===id?' ben':''));b.append(E('time',saat(ms)));out.push(b)}
  akis.replaceChildren(...out);akis.scrollTop=1e9}));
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
const VD_CSS=`*{box-sizing:border-box;margin:0;padding:0}
.s{position:fixed;inset:0;overflow:auto;padding:calc(14px + env(safe-area-inset-top,0px)) 18px 24px;background:radial-gradient(110% 60% at 50% 12%,#35458f,#171d42 50%,#090c1d);color:#fff;font:15px/1.4 system-ui,Roboto,sans-serif;text-align:center}
.i{max-width:420px;margin:auto}button{display:block;width:100%;border:0;border-radius:18px;color:#fff;font:800 18px system-ui;padding:17px;cursor:pointer}button:active{transform:translateY(3px)}
.x{width:42px;height:42px;padding:0;border-radius:50%;background:#ffffff18;font-size:26px}
.logo{display:flex;justify-content:center;gap:16px;margin:2px 0 18px}
.logo i{width:66px;height:66px;border-radius:50%;position:relative;box-shadow:inset 0 3px 3px #fff8,inset 0 -5px 8px #0006,0 8px 16px #0009}
.logo i::before,.logo i::after{content:'';position:absolute;left:15px;right:15px;top:29px;height:8px;border-radius:4px;background:#0007}.logo i::after{transform:rotate(90deg)}
.logo i:nth-child(1){background:#ef4d5a;transform:rotate(-14deg)}.logo i:nth-child(2){background:#ffc23d;transform:translateY(-9px) rotate(20deg)}.logo i:nth-child(3){background:#2fc58a;transform:rotate(36deg)}
h1{font-size:34px;letter-spacing:1px;text-shadow:0 4px 0 #0007}.sub{color:#b9c2ee;margin:6px 0 26px}
.ana{background:linear-gradient(180deg,#ffdf78,#f2a51a);color:#2c1a00;font-size:21px;box-shadow:0 6px 0 #9a6200,0 14px 24px #0008}
.join{margin-top:28px;padding:16px;border-radius:22px;background:#0006;border:1px solid #ffffff1c}label{display:block;font-weight:700;color:#b9c2ee;margin-bottom:10px}
.row{display:flex;gap:10px}input{flex:1;min-width:0;border:2px solid #6f82d8;border-radius:14px;background:#070a19;color:#fff;font:800 22px system-ui;letter-spacing:8px;text-align:center;padding:12px}input::placeholder{color:#ffffff40}
.row button{width:104px;background:#1f9d68;box-shadow:0 4px 0 #0d5c3c;border-radius:14px}
.msg{min-height:22px;margin-top:10px;color:#ffb8b8;font-weight:700}
.kod{display:flex;justify-content:center;gap:8px;margin:14px 0 22px}.kod b{width:54px;height:68px;border-radius:12px;display:grid;place-items:center;font-size:36px;background:linear-gradient(#fff,#dfe4ff);color:#171d42;box-shadow:0 5px 0 #7d86b8}
.bekle{color:#ffd76a;font-weight:700}`;
/* gerçek 3D logo: uygulamadaki THREE kullanılır */
function vSahne(yedek){
 try{
  if(typeof varliklar==='function')varliklar();
  const T=window.THREE;if(!T)return yedek;
  const c=document.createElement('canvas');c.style.cssText='display:block;width:100%;height:250px;margin:-18px 0 0';c.setAttribute('aria-hidden','true');
  const R=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true});
  const W=Math.min(420,innerWidth-36),H=250;R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setSize(W,H,false);
  R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
  const S=new T.Scene(),K=new T.PerspectiveCamera(32,W/H,.1,60);K.position.set(0,-2.6,10.5);K.lookAt(0,0,0);
  S.add(new T.HemisphereLight(0xdfe6ff,0x1a1c38,.75));
  const L=new T.DirectionalLight(0xffffff,.85);L.position.set(-4,4,7);L.castShadow=true;L.shadow.mapSize.set(1024,1024);S.add(L);
  const P=new T.PointLight(0x7f9cff,.7,20);P.position.set(5,-2,3);S.add(P);
  const mat=(color,sh)=>new T.MeshPhongMaterial({color,shininess:sh||90,specular:0x999999});
  const ekle=(ust,g,m,x,y,z)=>{const o=new T.Mesh(g,m);o.position.set(x||0,y||0,z||0);o.castShadow=o.receiveShadow=true;ust.add(o);return o};
  /* yuvarlatılmış metal plaka */
  const s=new T.Shape(),w=3.3,h=1.35,r=.6;
  s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);
  ekle(S,new T.ExtrudeGeometry(s,{depth:.35,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:5,curveSegments:24}),mat(0x8d9ad6,120),0,0,-.8);
  for(const x of[-2.8,2.8])for(const y of[-.85,.85]){ekle(S,new T.TorusGeometry(.14,.05,12,32),mat(0xd5dcff),x,y,-.3);ekle(S,new T.CircleGeometry(.12,24),mat(0x171b35,5),x,y,-.31)}
  /* vida: pahlı başlık, pul, dişli gövde, yıldız yuva */
  const bas=[[0,0],[.74,0],[.8,.06],[.8,.3],[.74,.4],[.62,.46],[0,.5]].map(p=>new T.Vector2(p[0],p[1]));
  const vidalar=[[0xf0404f,-1.9,.6],[0xffbe2e,0,1.15],[0x22c983,1.9,.7]].map(([renk,x,z],i)=>{
   const g=new T.Group();g.position.set(x,0,z);S.add(g);const v=new T.Group();g.add(v);
   ekle(v,new T.LatheGeometry(bas,48),mat(renk,140)).rotation.x=Math.PI/2;
   ekle(v,new T.TorusGeometry(.8,.09,14,48),mat(0xe8ecff,160),0,0,.02);
   for(const a of[0,Math.PI/2]){const y=ekle(v,new T.BoxGeometry(.85,.19,.08),mat(0x1a1020,10),0,0,.5);y.rotation.z=a}
   ekle(v,new T.CylinderGeometry(.3,.3,1.2,24),mat(0xaab4d8,140),0,0,-.55).rotation.x=Math.PI/2;
   for(let k=0;k<6;k++)ekle(v,new T.TorusGeometry(.31,.05,8,24),mat(0xdfe5ff,160),0,0,-.1-k*.17);
   return{g,v,z,i}});
  const bitti=new Set();let t0=null;
  const don=t=>{if(t0===null)t0=t;else if(!c.isConnected){R.dispose();R.forceContextLoss();return}
   const z=(t-t0)/1000,sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
   for(const{g,v,i,z:d}of vidalar){const q=sakin?0:z*1.6+i*2.1;g.position.z=d+Math.sin(q)*.28;v.rotation.z=-q*.8;g.rotation.set(Math.sin(q*.6)*.16,Math.cos(q*.5)*.22,0)}
   R.render(S,K);requestAnimationFrame(don)};
  requestAnimationFrame(don);return c;
 }catch(e){console.error(e);return yedek}}
function vEkran(...k){
 const E2=(t,c,...x)=>{const e=E(t);if(c)e.className=c;e.append(...x);return e};
 const host=E('div'),kok=host.attachShadow({mode:'open'});host.style.cssText='all:initial!important;position:fixed!important;inset:0!important;z-index:2000!important;display:block!important';
 const geri=E2('button','x','‹');geri.setAttribute('aria-label','Geri dön');geri.onclick=close;
 kok.append(E('style',VD_CSS),E2('div','s',E2('div','i',geri,vSahne(E2('div','logo',E('i'),E('i'),E('i'))),E2('h1','','Papi Vida'),E2('p','sub','İki oyuncu, aynı bölüm. İlk bitiren kazanır.'),...k)));
 goster(host)}
vsMatch=async function(){
 try{clean();bitir();vEkran(E('p','Bağlanıyor…'));const f=await fb();if(!box)return;
  if(!f.uid())return vEkran(E('p','Önce hesabınla giriş yap.'));
  const inp=E('input');inp.id='vk';inp.placeholder='00000';inp.inputMode='numeric';inp.maxLength=5;
  const msg=E('p');msg.className='msg';
  const kur=E('button','Oda kur','',()=>vKur(f).catch(fail));kur.className='ana';
  const katil=()=>vKatil(f,inp.value.trim(),msg).catch(fail);inp.onkeydown=e=>{if(e.key==='Enter')katil()};
  const j=E('div'),r=E('div'),l=E('label','Arkadaşının oda kodu');j.className='join';r.className='row';l.htmlFor='vk';
  r.append(inp,E('button','Katıl','',katil));j.append(l,r,msg);
  vEkran(kur,j);
 }catch(e){fail(e)}};
async function vKur(f){
 const kod=String(10000+Math.floor(Math.random()*90000));
 await f.set('rooms/'+kod,{host:f.uid(),hostName:st.n,tur:'vida',lvl:Math.floor(Math.random()*Math.min(VDN,50))});
 const k=E('div');k.className='kod';k.append(...[...kod].map(c=>E('b',c)));
 const bk=E('p','Rakip bekleniyor…');bk.className='bekle';
 vEkran(E('p','Arkadaşına bu kodu gönder:'),k,bk);
 vBekle(f,kod,bk);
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
function vBekle(f,kod,sayac){
 clean();let oda;const son=Date.now()+30000;
 stops.push(f.on('rooms/'+kod,r=>{oda=r}));
 timer=setInterval(async()=>{
  /* kurucu 30 saniye bekler; rakip yoksa bilgisayarla başlar */
  if(sayac&&!(oda&&oda.guest)){
   const sn=Math.max(0,Math.ceil((son-Date.now())/1000));
   sayac.textContent=`Rakip bekleniyor… ${sn} sn sonra bilgisayar başlar`;
   if(sn>0)return;
   clean();
   try{await f.set(`rooms/${kod}/guest`,f.uid())}catch(e){return vBekle(f,kod)}
   if(!box)return;
   close();return vsBegin('Bilgisayar');
  }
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
const yg=(...k)=>{screen(...k);
 const boya=(e,c)=>c.split(';').forEach(x=>{const[n,...v]=x.split(':');if(n)e.style.setProperty(n,v.join(':'),'important')});
 boya(box,'background:linear-gradient(160deg,#ded0ff,#f6f2ff 45%,#ffe3d6);color:#27214d');
 const h=box.querySelector('h2');if(h)h.textContent='🚀 Arkadaşlarla yarış';
 box.querySelectorAll('h1,h2,h3,p').forEach(e=>boya(e,'color:#27214d;-webkit-text-fill-color:#27214d'));
 box.querySelectorAll('button,input').forEach(e=>{const dogru=e.style.background.includes('21, 122, 58');
  boya(e,'border:0;border-radius:20px;text-align:center;box-shadow:0 8px 22px #5b3fc426;'+(dogru?'background:#168a55;color:#fff':e.textContent==='Başlat'||e.textContent==='Odaya katıl'?'background:linear-gradient(90deg,#6c4bff,#a15cff);color:#fff':'background:#fff;color:#27214d'))})};
function deste(r){
 const L=Q.filter(q=>level(q)===r+1||(r===4&&level(q)===6)),b=L.filter(q=>!q.m);
 return mix([...b,...mix(L.filter(q=>q.m)).slice(0,Math.ceil(b.length*.4))]).slice(0,TUR).map(q=>{const o=mix(q.slice(1));return{q:q[0],o,a:o.indexOf(q[1])}})}
async function yMenu(){
 try{clean();yg(E('p','Bağlanıyor…'),exit());const f=await fb();if(!box)return;
  if(!f.uid())return yg(E('p','Önce hesabınla giriş yap.'),exit());
  const inp=E('input','',BTN+';text-align:center');inp.placeholder='Oda kodu';inp.inputMode='numeric';inp.maxLength=5;
  const msg=E('p','','color:#ff9a9a');
  yg(E('p','Arkadaşının gönderdiği 5 haneli kodu yaz:'),inp,E('button','Odaya katıl',BTN,()=>yKatil(f,inp.value.trim(),msg).catch(fail)),msg,exit());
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
const arkadasOdasi=async r=>{try{clean();yg(E('p','Bağlanıyor…'),exit());const f=await fb();if(!box)return;
 if(!f.uid())return yg(E('p','Önce hesabınla giriş yap.'),exit());await yKur(f,r)}catch(e){fail(e)}};
function kartlaraEkle(){
 document.querySelectorAll('#view .card.room').forEach(c=>{
  if(c.querySelector('.ark'))return;
  const r=ROOMS.findIndex(o=>c.querySelector('h2').textContent===o[0]+' Oda');if(r<0)return;
  const b=btn('👥 Arkadaşlarla oyna',()=>arkadasOdasi(r),'w ark');c.append(b)})}
const cizYaris=draw;
draw=function(){cizYaris();
 if(tab!=='odalar'||!me||me==='misafir')return;
 const v=document.getElementById('view');
 v.firstElementChild.after(btn('🔑 Oda koduyla katıl',()=>yMenu(),'w'));
 v.querySelector('input').addEventListener('input',kartlaraEkle);
 kartlaraEkle()};
/* Papi Akış: eski görünüm ve düzen, gerçek veriler (video yok) */
let F=null,benimUid=null,abone=[],gonderiler={},hikayeler={},istekler={},kisiler={},kisiBilgi={},dogru={},fotoSecili='',altyazi='',yorum={},durum='',mesgul=false,arama='';
const sirali=o=>Object.keys(o||{}).sort().reverse().map(id=>({id,...o[id]}));
const yeniId=()=>`${Math.floor(F.now())}-${Math.floor(Math.random()*1e6)}`;
const gercek=x=>x&&x.uid&&x.name&&dogru[x.uid+x.name]===true&&!list('b').includes(x.name);
const coz=h=>new TextDecoder().decode(new Uint8Array(h.match(/../g).map(b=>parseInt(b,16))));
const hata=e=>{console.error(e);durum='İşlem yapılamadı. İnterneti ve veritabanı kurallarını kontrol et.';yenile()};
const yap=p=>p.catch(hata);
let bekleyen=false;
/* veri gelince ekranı yazılan yazıyı ve imleci bozmadan yenile */
function yenile(){if(bekleyen)return;bekleyen=true;setTimeout(()=>{bekleyen=false;if(tab!=='akis')return;
 const a=document.activeElement,k=a&&a.dataset&&a.dataset.k,s=k&&a.selectionStart,y=window.scrollY;
 draw();window.scrollTo(0,y);
 if(k){const i=[...document.querySelectorAll('[data-k]')].find(i=>i.dataset.k===k);if(i){i.focus();try{i.setSelectionRange(s,s)}catch(e){}}}},30)}
async function dogrula(o){for(const x of Object.values(o||{}).flatMap(x=>x?[x,...Object.values(x.com||{})]:[])){
 if(!x||!x.uid||!x.name)continue;const a=x.uid+x.name;if(dogru[a]===undefined)dogru[a]=(await F.get('names/'+key(x.name)))===x.uid}}
function kapatAkis(){abone.forEach(s=>s&&s());abone=[];F=null;benimUid=null;kisiBilgi={};gonderiler={};hikayeler={};istekler={};fotoSecili='';altyazi='';yorum={};durum=''}
async function baglan(){
 if(F||mesgul)return;mesgul=true;
 try{const f=await fb();if(tab!=='akis'||!me){mesgul=false;return}
  if(!f.uid()){durum='Önce hesabınla giriş yap.';mesgul=false;return yenile()}
  F=f;benimUid=f.uid();
  abone.push(f.son('posts',40,async r=>{try{await dogrula(r);if(F!==f)return;gonderiler=r||{};yenile()}catch(e){hata(e)}},hata));
  abone.push(f.son('stories',30,async r=>{try{await dogrula(r);if(F!==f)return;hikayeler=r||{};yenile()}catch(e){hata(e)}},hata));
  abone.push(f.on('followreq/'+benimUid,async r=>{try{const o={};for(const[u,n]of Object.entries(r||{}))if(n&&await f.get('names/'+key(n))===u)o[u]=n;if(F!==f)return;istekler=o;yenile()}catch(e){hata(e)}}));
  abone.push(f.on('names',r=>{kisiler={};for(const[h,u]of Object.entries(r||{}))kisiler[coz(h)]=u;yenile()}));
  bilgi(benimUid);
 }catch(e){hata(e)}mesgul=false}
/* bir kişinin biyografi, takipçi, takip ve istek durumu */
function bilgi(u){
 if(kisiBilgi[u])return kisiBilgi[u];
 const b=kisiBilgi[u]={bio:'',fan:{},fol:{},bekliyor:false};
 const dinle=(yol,f)=>abone.push(F.on(yol,v=>{f(v);yenile()}));
 dinle('profiles/'+u+'/bio',v=>b.bio=v||'');dinle('followers/'+u,v=>b.fan=v||{});dinle('following/'+u,v=>b.fol=v||{});
 if(u!==benimUid)dinle(`followreq/${u}/${benimUid}`,v=>b.bekliyor=!!v);
 return b}
const adi=u=>Object.keys(kisiler).find(n=>kisiler[n]===u)||'';
const git=(w,p=null)=>{view=w;prof=p;sel=null;durum='';draw();window.scrollTo(0,0)};
const resim=(src,c)=>{const i=el('img','',c||'media');i.src=src;i.alt='';return i};
const gecerli=s=>typeof s==='string'&&s.startsWith('data:image/jpeg;base64,');
function alan(yer,k,deger,max,degis){const i=el('input','','w');i.placeholder=yer;i.maxLength=max;i.value=deger;i.dataset.k=k;i.oninput=()=>degis(i.value);return i}
function kart(x){
 const c=el('div','','post'),h=el('div','','phead'),acts=el('div','','acts'),begeni=x.likes||{},ben=!!begeni[benimUid],kayit=list('sv').includes(x.id);
 const begen=()=>yap(F.set(`posts/${x.id}/likes/${benimUid}`,ben?null:true));
 h.append(el('span',x.name[0],'av'),btn(x.name,()=>git('prof',x.name),'plain'));c.append(h);
 if(gecerli(x.img)){const m=resim(x.img);m.ondblclick=()=>{if(!ben)begen()};c.append(m)}
 const yo=alan('Yorum ekle','y'+x.id,yorum[x.id]||'',150,v=>yorum[x.id]=v);
 yo.onkeydown=async e=>{const t=yo.value.trim();if(e.key!=='Enter'||!t)return;yorum[x.id]='';yo.value='';
  try{await F.set(`posts/${x.id}/com/${yeniId()}`,{uid:benimUid,name:st.n,text:t})}catch(h){yorum[x.id]=t;hata(h)}};
 const yorumlar=sirali(x.com).reverse().filter(gercek);
 acts.append(btn((ben?'❤️ ':'🤍 ')+Object.keys(begeni).length,begen,'plain'),btn('💬 '+yorumlar.length,()=>yo.focus(),'plain'),
  btn('📤 Paylaş',()=>{if(navigator.share)navigator.share({text:x.name+': '+(x.text||'')}).catch(()=>{})},'plain'),
  btn(kayit?'🔖 Kaydedildi':'🔖 Kaydet',()=>{flip('sv',x.id);draw()},'plain'));
 c.append(acts);if(x.text)c.append(el('p',x.name+': '+x.text));
 yorumlar.forEach(y=>{const p=el('p',y.name+': '+y.text,'mut');if(y.uid===benimUid||x.uid===benimUid)p.append(btn('×',()=>yap(F.set(`posts/${x.id}/com/${y.id}`,null)),'plain'));c.append(p)});
 c.append(yo);
 if(x.uid===benimUid)c.append(btn('Sil',()=>{sel=null;yap(F.set('posts/'+x.id,null))},'plain'));
 else c.append(btn('🚩 Şikayet et',async()=>{try{await F.set('reports/'+yeniId(),{by:benimUid,post:x.id,who:x.uid});durum='Şikayetin gönderildi.';yenile()}catch(e){hata(e)}},'plain'),
  btn('⛔ Engelle',()=>{list('b').push(x.name);stat();git('feed')},'plain'));
 return c}
const izgara=l=>{const g=el('div','','pgrid');l.forEach(x=>{const b=btn('',()=>{sel=x.id;draw()});b.setAttribute('aria-label',x.name+': '+(x.text||''));
 if(gecerli(x.img))b.append(resim(x.img,'thumb'));else b.textContent=x.text;g.append(b)});if(!l.length)g.append(el('p','Henüz paylaşım yok.','mut'));return g};
function kucult(dosya){return new Promise((tamam,olmadi)=>{const im=new Image(),u=URL.createObjectURL(dosya);
 im.onerror=olmadi;im.onload=()=>{let boy=720,out;do{const k=Math.min(1,boy/Math.max(im.width,im.height)),c=document.createElement('canvas');
   c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);
   out=c.toDataURL('image/jpeg',.65);boy=Math.round(boy*.8)}while(out.length>150000);URL.revokeObjectURL(u);tamam(out)};im.src=u})}
/* seçilen filtreyi fotoğrafın kendisine işle */
function filtrele(src,fil){return new Promise(tamam=>{if(fil==='none')return tamam(src);const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.filter=fil;g.drawImage(im,0,0);let q=.65,o;do{o=c.toDataURL('image/jpeg',q);q-=.1}while(o.length>150000&&q>.2);tamam(o)};im.src=src})}
async function gonder(hikaye){
 if(mesgul||!F)return;const t=altyazi.trim();
 if(hikaye?!fotoSecili:!fotoSecili&&!t){durum=hikaye?'Hikaye için fotoğraf seç.':'Bir şey yaz veya fotoğraf seç.';return draw()}
 mesgul=true;durum='Gönderiliyor…';draw();
 try{const g={uid:benimUid,name:st.n,at:F.now()};
  if(fotoSecili)g.img=await filtrele(fotoSecili,filt);
  if(!hikaye)g.text=t;
  await F.set((hikaye?'stories/':'posts/')+yeniId(),g);fotoSecili='';altyazi='';filt='none';durum='';mesgul=false;git('feed')}
 catch(e){mesgul=false;hata(e)}}
function profil(add){
 const n=view==='prof'&&prof?prof:st.n,ben=n===st.n,u=ben?benimUid:kisiler[n.toLocaleLowerCase('tr')];
 if(!u){add(el('p','Kullanıcı bulunamadı.','mut'));return}
 const b=bilgi(u),mine=sirali(gonderiler).filter(x=>gercek(x)&&x.uid===u),h=el('div','','phead'),stats=el('div','','g3');
 h.append(el('span',n[0],'av'),el('h2',n));
 [[mine.length,'gönderi'],[Object.keys(b.fan).length,'takipçi'],[Object.keys(b.fol).length,'takip']].forEach(x=>{const d=el('div','');d.append(el('b',x[0]),el('span',x[1]));stats.append(d)});add(h,stats);
 if(ben){const i=alan('Biyografi ekle','bio',b.bio,100,()=>{});i.onchange=()=>yap(F.set(`profiles/${u}/bio`,i.value.trim()||null));
  add(i,el('h2','Gönderiler'),izgara(mine),el('h2','Kaydedilenler'),izgara(sirali(gonderiler).filter(x=>gercek(x)&&list('sv').includes(x.id))));
  sirali(hikayeler).filter(x=>x.uid===benimUid).forEach(x=>add(btn('Hikayemi sil',()=>yap(F.set('stories/'+x.id,null)),'w')));
  list('b').forEach(p=>add(btn(p+': engeli kaldır',()=>{flip('b',p);draw()},'w')));return}
 if(b.bio)add(el('p',b.bio));
 const takipte=!!b.fan[benimUid];
 add(btn(takipte?'Takibi bırak':b.bekliyor?'İstek gönderildi':'Takip isteği gönder',()=>{
   if(takipte)yap(Promise.all([F.set(`followers/${u}/${benimUid}`,null),F.set(`following/${benimUid}/${u}`,null)]));
   else yap(F.set(`followreq/${u}/${benimUid}`,st.n))},takipte?'w':'go w',b.bekliyor&&!takipte),
  btn('Mesaj gönder',()=>go('sohbet'),'w'),izgara(mine))}
function bildirim(add){
 add(el('h2','Bildirimler'));let var_=false;
 Object.entries(istekler).forEach(([u,n])=>{var_=true;const k=el('div','','card');
  k.append(el('p',n+' seni takip etmek istiyor'),btn('Kabul et',async()=>{try{await F.set(`followers/${benimUid}/${u}`,true);await F.set(`following/${u}/${benimUid}`,true);await F.set(`followreq/${benimUid}/${u}`,null)}catch(e){hata(e)}},'go'),
   btn('Reddet',()=>yap(F.set(`followreq/${benimUid}/${u}`,null))));add(k)});
 Object.keys(bilgi(benimUid).fan).forEach(u=>{const n=adi(u);if(n){var_=true;add(el('p',n+' seni takip ediyor.','card'))}});
 sirali(gonderiler).filter(x=>x.uid===benimUid).forEach(x=>{const n=Object.keys(x.likes||{}).filter(u=>u!==benimUid).length,c=sirali(x.com).filter(y=>y.uid!==benimUid&&gercek(y)).length;
  if(n||c){var_=true;add(btn(`Gönderin: ${n} beğeni, ${c} yorum`,()=>{sel=x.id;draw()},'w'))}});
 if(!var_)add(el('p','Henüz bildirim yok.','mut'))}
const eskiAkis=window.social;
window.social=function(){
 if(!me||me==='misafir')return eskiAkis();
 baglan();
 const v=$('view'),add=(...x)=>v.append(...x),old=document.querySelector('nav');if(old)old.remove();
 const head=el('div','','row'),say=Object.keys(istekler).length;
 head.append(btn('←',()=>go('ana'),'plain'),el('h2','PAPİ AKIŞ'),btn('🔔 '+say,()=>git('noti'),'plain'),btn('✉️',()=>go('sohbet'),'plain'));add(head);
 if(durum)add(el('p',durum,'mid'));
 const hepsi=sirali(gonderiler).filter(gercek),secili=sel&&hepsi.find(x=>x.id===sel);
 if(view==='reels')view='feed';
 if(!F)add(el('p','Bağlanıyor…','mut'));
 else if(secili)add(btn('← Geri',()=>{sel=null;draw()}),kart(secili));
 else if(view==='feed'){const r=el('div','','stories'),halka=(k,ad,f)=>{const o=btn('',f,'story');o.append(el('span',k,'av'),el('small',ad));r.append(o)};
  halka('+','Hikayen',()=>git('add'));
  sirali(hikayeler).filter(x=>gercek(x)&&gecerli(x.img)&&F.now()-x.at<864e5).forEach(x=>halka(x.name[0],x.name,()=>show({who:x.name,url:x.img})));
  add(r,...(hepsi.length?hepsi.map(kart):[el('p','Henüz paylaşım yok. İlkini sen yap.','mut')]))}
 else if(view==='search'){const out=el('div','');
  const doldur=()=>{const k=arama.toLocaleLowerCase('tr'),var_=s=>s.toLocaleLowerCase('tr').includes(k);
   out.replaceChildren(...Object.keys(kisiler).filter(n=>k&&var_(n)&&kisiler[n]!==benimUid&&!list('b').some(b=>b.toLocaleLowerCase('tr')===n)).slice(0,20).map(n=>btn('👤 '+n,()=>git('prof',n),'w')),izgara(hepsi.filter(x=>var_(x.name+' '+(x.text||'')))))};
  const i=alan('Kişi veya açıklama ara','ara',arama,30,v=>{arama=v;doldur()});doldur();add(i,out)}
 else if(view==='add'){const sec=el('input','','w');sec.type='file';sec.accept='image/*';
  sec.onchange=async()=>{const x=sec.files[0];if(!x)return;try{fotoSecili=await kucult(x);durum=''}catch(e){durum='Bu fotoğraf açılamadı.'}draw()};
  add(el('h2','Yeni paylaşım'),sec);
  if(fotoSecili){const fs=el('div','','acts');[['Normal','none'],['Siyah beyaz','grayscale(1)'],['Sıcak','sepia(.5)'],['Canlı','saturate(1.8)']].forEach(([n,f])=>fs.append(btn(n,()=>{filt=f;draw()},filt===f?'go':'')));
   const m=resim(fotoSecili);m.style.filter=filt;add(m,fs)}
  add(alan('Açıklama yaz','alt',altyazi,150,v=>altyazi=v),btn('Gönderi paylaş',()=>gonder(false),'go w'),btn('Hikayene ekle',()=>gonder(true),'w'))}
 else if(view==='noti')bildirim(add);
 else profil(add);
 const nav=el('nav','');[['🏠','Akış','feed'],['🔍','Keşfet','search'],['➕','Paylaş','add'],['👤','Profil','me']].forEach(x=>{const b=btn('',()=>git(x[2]),view===x[2]?'on':'');b.append(el('span',x[0]),el('span',x[1]));nav.append(b)});document.body.append(nav)};
const cizAkis=draw;
draw=function(){if((tab!=='akis'||!me)&&(F||abone.length))kapatAkis();cizAkis()};
/* 101 Okey: oda kodu ve hızlı oyna. Kurucu dağıtır ve boş koltukları oynatır. */
function okeyIstemci(){ /* oyun penceresinin içinde çalışır */
 const A=parent.okeyNet,me=A.seat,host=me===0,abs=i=>(i+me)%4,yer=a=>(a-me+4)%4;
 document.head.append(Object.assign(document.createElement('style'),{textContent:'.ek{display:none!important}'}));
 const uyandir=()=>document.body.classList.remove('bekle');uyandir();KATLA=A.katla;
 let botlar=[...A.botlar],son='',yukluyor=false,zaman=Date.now();
 N.forEach((_,i)=>N[i]=i?A.adlar[abs(i)]:'Sen');
 const bot0=bot,deal0=deal,throw0=throwTile,draw0=draw,finish0=finish;
 hesap=()=>'';otur=()=>true;let sonuc=null;
 const don=(a,f)=>[0,1,2,3].map(i=>a[f(i)]);
 const paket=()=>{const g={...G};delete g.slot;delete g.sel;delete g.msg;
  for(const k of ['hand','open','sayi','ilk','cift','disc'])g[k]=don(G[k],yer);
  g.turn=abs(G.turn);g.bas=G.bas==null?null:abs(G.bas);g.took=G.took?G.took.id:null;g.melds=G.melds.map(x=>({...x,p:abs(x.p)}));
  return JSON.stringify({g,score:don(score,yer),botlar,sonuc,round})};
 const yayinla=()=>{const s=paket();if(s===son)return;son=s;zaman=Date.now();A.gonder(s)};
 const botSirasi=()=>host&&!G.over&&G.turn!==0&&botlar[abs(G.turn)];
 bot=p=>{if(host&&botlar[abs(p)])bot0(p)};
 throwTile=(p,t)=>{throw0(p,t);if(!G.drawn||G.over)yayinla()};
 draw=()=>{draw0();if(!yukluyor&&G.turn===0&&!G.over)yayinla()};
 function sonEkrani(){const e=$('end');e.style.display='flex';const b=el('button',host?'Sonraki el':'Kurucu yeni eli başlatacak');b.disabled=!host;b.onclick=()=>deal();
  const w=sonuc.w<0?-1:yer(sonuc.w);e.replaceChildren(el('h2',w<0?'Deste bitti':w?N[w]+' bitirdi':'Sen bitirdin'),...N.map((n,p)=>el('p',`${n}: ${sonuc.add[abs(p)]} → ${score[p]}`)),b)}
 finish=w=>{const once=score.slice();finish0(w);sonuc={w:w<0?-1:abs(w),add:[0,1,2,3].map(a=>score[yer(a)]-once[yer(a)])};sonEkrani()};
 deal=()=>{if(!host)return;sonuc=null;yukluyor=true;deal0();let id=0;[...G.hand.flat(),...G.pile,G.ind].forEach(t=>t.id=id++);yukluyor=false;yayinla()};
 function yukle(s){if(!s||s===son)return;son=s;zaman=Date.now();const d=JSON.parse(s),g=d.g,eski=G.slot||[],ayni=G.round===g.round;yukluyor=true;
  botlar=d.botlar;sonuc=d.sonuc;round=d.round;score=don(d.score,abs);
  for(const k of ['hand','open','sayi','ilk','cift','disc'])g[k]=don(g[k],abs);
  g.turn=yer(g.turn);g.bas=g.bas==null?null:yer(g.bas);g.melds=g.melds.map(x=>({...x,p:yer(x.p)}));
  g.took=g.took==null?null:g.hand[g.turn].find(t=>t.id===g.took)||null;g.sel=null;g.slot=Array(28).fill(null);G=g;
  if(ayni&&A.hazir){const kalan=new Map(G.hand[0].map(t=>[t.id,t]));eski.forEach((t,i)=>{if(t&&kalan.has(t.id)){G.slot[i]=kalan.get(t.id);kalan.delete(t.id)}});kalan.forEach(t=>G.slot[G.slot.indexOf(null)]=t)}else arrange();
  A.hazir=true;G.msg=botlar[me]&&!host?'Süren doldu, yerine bilgisayar oynuyor.':G.turn?N[G.turn]+' oynuyor…':'Sıra sende.';
  $('end').style.display='none';uyandir();KATLA=A.katla;draw();yukluyor=false;if(G.over&&sonuc)sonEkrani();else if(botSirasi()){const x=G;setTimeout(()=>G===x&&bot(x.turn),800)}}
 /* 60 saniye oynamayan oyuncunun yerine bilgisayar geçer */
 setInterval(()=>{if(!host||G.over||!G.turn||botlar[abs(G.turn)]||Date.now()-zaman<60000)return;botlar[abs(G.turn)]=true;zaman=Date.now();yayinla();bot(G.turn)},3000);
 A.hazir=false;G={slot:[],turn:1,over:true,hand:[[],[],[],[]]};
 if(host){score=[0,0,0,0];round=0;G=undefined;deal()}
 A.dinle(yukle);
}
let oDur=[],oSay,perdeEl=null;
const perdeKapat=()=>{perdeEl&&perdeEl.remove();perdeEl=null};
/* oyunun kendi stil dosyasıyla çizilen seçim ve eşleşme ekranı */
function perde(kur){perdeKapat();
 const css=(JSON.parse(document.getElementById('okey101').textContent).match(/<style[^>]*>[\s\S]*?<\/style>/g)||[]).join('');
 const fr=perdeEl=document.createElement('iframe');fr.title='101 Okey';fr.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:1600;background:#07040a';
 fr.onload=()=>{const d=fr.contentDocument,el2=(t,c,x)=>{const e=d.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e},o=el2('div','ek');
  for(let i=0;i<22;i++){const k=el2('i');k.style.left=Math.random()*100+'%';k.style.animationDelay=-Math.random()*2.6+'s';o.append(k)}
  d.body.append(o);kur(o,el2)};
 fr.srcdoc=css+'<style>html,body{height:100%;margin:0;overflow:hidden}@media(orientation:portrait){.ek{inset:auto;left:100vw;top:0;width:100vh;height:100vw;box-sizing:border-box;transform-origin:0 0;transform:rotate(90deg)}}</style><body></body>';
 document.body.append(fr)}
function modSec(sonra){perde((o,y)=>{const s=y('div','sec');
 [[true,'KATLAMALI','Her açan, öncekinden yüksek açar','#7a0f05'],[false,'KATLAMASIZ','Herkes 101 ile açar','#052a6b']].forEach(([k,ad,alt,renk])=>{const b=y('button');b.append(y('span','',ad),y('small','',alt));b.style.background='radial-gradient('+renk+',#120a10)';b.onclick=()=>{perdeKapat();sonra(k)};s.append(b)});
 const v=y('button','','Vazgeç');v.onclick=perdeKapat;o.append(y('h2','','101 OKEY'),s,v)})}
const oTemizle=()=>{oDur.forEach(s=>s&&s());oDur=[];clearInterval(oSay);perdeKapat()};
const oEkran=(...k)=>{screen(...k);const h=box&&box.querySelector('h2');if(h)h.textContent='🀄 101 Okey'};
const oKapat=()=>E('button','Vazgeç',BTN,()=>{oTemizle();close()});
const oKod=()=>String(10000+Math.floor(Math.random()*90000));
const OKM_CSS=`#okm{position:fixed;inset:0;overflow:auto;box-sizing:border-box;padding:calc(14px + env(safe-area-inset-top,0px)) 18px calc(24px + env(safe-area-inset-bottom,0px));background:radial-gradient(120% 70% at 50% 18%,#17805a,#0a4a35 45%,#041c16);font:15px/1.35 system-ui,Roboto,sans-serif;color:#fff;text-align:center}
#okm *{box-sizing:border-box}#okm .in{max-width:420px;margin:0 auto}
#okm button{display:block;width:100%;margin:0;padding:0;border:0;border-radius:20px;color:#fff;font:800 17px system-ui,Roboto,sans-serif;text-align:center;cursor:pointer;animation:none;transition:transform .1s}
#okm button:active{transform:translateY(3px) scale(.99)}#okm button:focus-visible,#okm input:focus-visible{outline:3px solid #fff}
#okm svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
#okm .back{width:42px;height:42px;border-radius:50%;background:#0006;border:1px solid #f4cf7266;box-shadow:none;display:grid;place-items:center}#okm .back svg{width:22px;height:22px}
#okm .logo{display:flex;justify-content:center;gap:5px;margin:4px 0 0}
#okm .logo i{width:62px;height:84px;border-radius:11px;display:grid;place-items:center;font:900 46px Arial,sans-serif;font-style:normal;background:linear-gradient(165deg,#fffef6,#f4e8c0 60%,#dcc88f);box-shadow:inset 0 2px 1px #fff,0 6px 0 #a68d52,0 14px 20px #0009}
#okm .logo i:nth-child(1){color:#c4161c;transform:rotate(-10deg) translateY(6px)}#okm .logo i:nth-child(2){color:#141414}#okm .logo i:nth-child(3){color:#0a6fc2;transform:rotate(10deg) translateY(6px)}
#okm .name{margin:18px 0 0;font:900 38px/1 Georgia,serif;letter-spacing:9px;padding-left:9px;color:#ffd76a;text-shadow:0 3px 0 #7a4d0a,0 8px 18px #000a}
#okm .sub{margin:8px 0 22px;color:#cfe9dc}
#okm .quick{display:flex;align-items:center;gap:14px;padding:18px 20px;text-align:left;color:#3a2300;background:linear-gradient(180deg,#ffeaa0,#f7b92c 55%,#dc8f0c);box-shadow:inset 0 2px 0 #fff8,0 6px 0 #8c5604,0 14px 24px #0008}
#okm .quick svg{width:40px;height:40px;fill:currentColor;stroke:none}#okm .quick b{display:block;font-size:23px}#okm .quick small{display:block;font-size:13px;font-weight:700}
#okm .two{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:20px 0}
#okm .card{display:flex;flex-direction:column;align-items:center;gap:6px;padding:18px 8px;border:1.5px solid #f4cf72aa;box-shadow:inset 0 1px 0 #fff3,0 5px 0 #0007,0 10px 18px #0006}
#okm .card svg{color:#ffd76a}#okm .card small{font-size:12px;font-weight:500;opacity:.85}
#okm .red{background:linear-gradient(165deg,#a3242b,#4f0b12)}#okm .blue{background:linear-gradient(165deg,#1d55a5,#0a2150)}
#okm .join{padding:14px;border-radius:22px;background:#0007;border:1px solid #ffffff22}
#okm .join label{display:block;margin:0 0 9px;font-weight:700;color:#cfe9dc}
#okm .row{display:flex;gap:10px}
#okm input{flex:1;min-width:0;width:auto;margin:0;padding:12px;border-radius:14px;border:2px solid #f4cf7288;background:#03140f;color:#fff;box-shadow:inset 0 3px 8px #000a;font:800 22px system-ui;letter-spacing:8px;text-align:center}
#okm input::placeholder{color:#ffffff4d}
#okm .row button{width:104px;border-radius:14px;background:linear-gradient(180deg,#2fc57f,#12804f);box-shadow:0 4px 0 #0a4a2e}
#okm .msg{min-height:20px;margin:10px 0 0;color:#ffd0d0;font-weight:700}`;
const OKM_IC={bolt:'M13 2L4 14h7l-1 8 9-12h-7z',plus:'M12 5v14M5 12h14',bot:'M5 8h14v11H5zM12 8V4M9 13h.01M15 13h.01M9 16h6M2 12v4M22 12v4',back:'M15 5l-7 7 7 7'};
const oIkon=k=>{const s=E('span');s.style.display='contents';s.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+OKM_IC[k]+'"/></svg>';return s};
function oMenu(tek){oTemizle();clean();
 const D=(t,c,...k)=>{const e=E(t);if(c)e.className=c;e.append(...k);return e};
 const dugme=(c,fn,...k)=>{const b=D('button',c,...k);b.onclick=fn;return b};
 const msg=D('p','msg');msg.setAttribute('role','status');
 const inp=E('input');inp.id='okkod';inp.placeholder='00000';inp.inputMode='numeric';inp.maxLength=5;
 const ile=fn=>async()=>{msg.textContent='';try{const f=await fb();if(!f.uid())return msg.textContent='Önce hesabınla giriş yap.';await fn(f)}catch(e){fail(e)}};
 const katil=ile(async f=>{const k=inp.value.trim();if(!/^\d{5}$/.test(k))return msg.textContent='5 haneli kodu yaz.';if(!await oKatil(f,k))msg.textContent='Oda bulunamadı, dolu ya da oyun başlamış.'});
 inp.onkeydown=e=>{if(e.key==='Enter')katil()};
 const etiket=D('label','','Arkadaşının oda kodu');etiket.htmlFor='okkod';
 const geri=dugme('back',()=>{oTemizle();close()},oIkon('back'));geri.setAttribute('aria-label','Geri dön');
 const kok=D('div','',E('style',OKM_CSS),D('div','in',geri,
  D('div','logo',D('i','','1'),D('i','','0'),D('i','','1')),D('div','name','OKEY'),D('p','sub','Masanı seç, taşları diz'),
  dugme('quick',ile(async f=>modSec(k=>oHizli(f,k).catch(fail))),oIkon('bolt'),D('span','',D('b','','Hızlı oyna'),D('small','','Rakip bul, hemen masaya otur'))),
  D('div','two',dugme('card red',ile(async f=>modSec(k=>oKur(f,false,k).catch(fail))),oIkon('plus'),'Oda kur',D('small','','Arkadaşlarını çağır')),
   dugme('card blue',()=>{close();tek()},oIkon('bot'),'Tek oyna',D('small','','Bilgisayara karşı'))),
  D('div','join',etiket,D('div','row',inp,dugme('',katil,'Katıl')),msg)));
 kok.id='okm';oEkran(kok)}
async function oKur(f,hizli,katla){const k=oKod();await f.set('okey/'+k,{host:f.uid(),p:{0:{uid:f.uid(),name:st.n}},at:f.now(),katla});if(hizli)await f.set('okeyq',{code:k,at:f.now(),katla});oBekle(f,k,0,hizli)}
async function oKatil(f,k,hizli){const r=await f.get('okey/'+k);if(!r||r.s||!r.p)return false;
 for(const i of [1,2,3]){if(r.p[i])continue;try{await f.set(`okey/${k}/p/${i}`,{uid:f.uid(),name:st.n})}catch(e){continue}oBekle(f,k,i,hizli);return true}return false}
async function oHizli(f,katla){oEkran(E('p','Oyuncu aranıyor…'),oKapat());const q=await f.get('okeyq');
 if(q&&q.katla===katla&&f.now()-q.at<25000){const r=await f.get('okey/'+q.code);if(r&&r.host!==f.uid()&&await oKatil(f,q.code,true))return}
 await oKur(f,true,katla)}
function oBekle(f,k,koltuk,hizli){oTemizle();close();let oda,basladi=false,ui=null;const bitis=Date.now()+30000;
 perde((o,y)=>{const baslik=y('h2','',hizli?'RAKİPLER ARANIYOR':'ODA KODU: '+k),sira=y('div','es'),bilgi=y('div','','Masa kuruluyor…'),dugmeler=y('div');
  const koltuklar=[0,1,2,3].map(i=>{const p=y('div','p'),a=y('div','',i?'?':'S'),ad=y('span','',i?'???':'Sen');p.append(a,ad);sira.append(p);if(!i)sira.append(y('em','','VS'));return{a,ad}});
  const vazgec=y('button','','Vazgeç'),basla=y('button','','Başlat');vazgec.onclick=()=>oTemizle();dugmeler.append(basla,' ',vazgec);basla.style.display='none';
  o.append(baslik,sira,bilgi,dugmeler,y('div','fl'));ui={o,y,baslik,bilgi,koltuklar,dugmeler,basla}});
 oDur.push(f.on('okey/'+k,r=>oda=r));
 oSay=setInterval(()=>{if(!ui||!oda||!oda.p||basladi)return;
  const p=[0,1,2,3].map(i=>oda.p[i]),n=p.filter(Boolean).length,kalan=Math.max(0,Math.ceil((bitis-Date.now())/1000));
  const diger=[0,1,2,3].filter(i=>i!==koltuk);
  diger.forEach((i,j)=>{const x=ui.koltuklar[j+1];if(p[i]){x.a.textContent=p[i].name[0].toLocaleUpperCase('tr');x.ad.textContent=p[i].name}});
  const basla=host=>{if(basladi)return;basladi=true;clearInterval(oSay);
   diger.forEach((i,j)=>{if(!p[i]){const ad=['Deniz','Ayşe','Murat','Efe'][i],x=ui.koltuklar[j+1];x.a.textContent=ad[0];x.ad.textContent=ad+' (bilgisayar)'}});
   ui.baslik.textContent='EŞLEŞME BULUNDU';ui.o.classList.add('hit');ui.dugmeler.remove();
   const sayi=['3','2','1','KAPIŞ!'];let i=0;const say=()=>{if(!perdeEl)return;if(i<4){ui.bilgi.textContent=sayi[i++];setTimeout(say,700)}else{perdeKapat();oOyun(f,k,host?0:koltuk,p,oda)}};say()};
  if(oda.s)return basla(koltuk===0);
  if(koltuk===0&&(n===4||(hizli&&kalan===0))){ui.koltuklar;return basla(true)}
  ui.basla.style.display=!hizli&&koltuk===0?'':'none';ui.basla.onclick=()=>basla(true);
  ui.bilgi.textContent=(hizli?kalan+' sn sonra boş koltuklara bilgisayar oturur':'Kodu arkadaşlarına gönder · '+n+'/4')+' · '+(oda.katla?'Katlamalı':'Katlamasız');
 },300)}
function oOyun(f,k,koltuk,p,oda){close();
 let dinleyici=null,sonS=oda.s||null;
 oDur.push(f.on(`okey/${k}/s`,s=>{sonS=s;dinleyici&&dinleyici(s)}));
 window.okeyNet={katla:!!oda.katla,seat:koltuk,botlar:p.map(x=>!x),adlar:p.map((x,i)=>x?x.name:['Deniz','Ayşe','Murat','Efe'][i]),
  gonder:s=>f.set(`okey/${k}/s`,s).catch(e=>console.error(e)),dinle:cb=>{dinleyici=cb;if(koltuk!==0&&sonS)cb(sonS)}};
 const kat=E('div');kat.id='okeykat';const fr=document.createElement('iframe');fr.allow='fullscreen; autoplay';fr.title='101 Okey';
 const html=JSON.parse(document.getElementById('okey101').textContent),i=html.lastIndexOf('</body>'),ek='<scr'+'ipt>('+okeyIstemci+')()</scr'+'ipt>';
 fr.srcdoc=i<0?html+ek:html.slice(0,i)+ek+html.slice(i);
 kat.append(fr,E('button','✕','',()=>{oTemizle();kat.remove()}));document.body.append(kat)}
const cizOkey=draw;
draw=function(){cizOkey();const b=document.querySelector('#view .o101');
 if(!b||b.dataset.online||!me||me==='misafir')return;const tek=b.onclick;b.dataset.online=1;b.onclick=()=>oMenu(tek)};
/* Ortak sıralama: Para Merdiveni, Çengel Bulmaca, Papi Vida */
const LIG=[['pm','💰 Para Merdiveni',()=>st.pm||0,v=>v.toLocaleString('tr-TR')+' ödül'],['cw','📰 Çengel Bulmaca',()=>Object.keys(st.cwok||{}).length,v=>v+' bulmaca'],['vida','🔩 Papi Vida',()=>st.vd||0,v=>v+'. seviye']];
const bitirEski=finish;
finish=function(m,p,t){st.pm=Math.max(st.pm||0,p||0);stat();bitirEski(m,p,t)};
const gonderilen={};
async function puanYaz(){
 if(!me||me==='misafir'||!navigator.onLine)return;
 try{const f=await fb(),k=me,u=f.uid();if(!u||f.email()!==mail(k))return;
  for(const[g,,al]of LIG){const v=al(),a=u+g;if(v>0&&gonderilen[a]!==v){await f.set(`scores/${g}/${u}`,{name:st.n,v});gonderilen[a]=v}}
 }catch(e){console.error(e)}}
setInterval(puanYaz,5000);
async function lig(n){
 const[g,ad,,yazi]=LIG[n];
 const ciz=(...k)=>{screen(...k);const h=box&&box.querySelector('h2');if(h)h.textContent='🏆 Sıralama'};
 const sekme=E('div','','display:flex;gap:6px');
 LIG.forEach((x,i)=>sekme.append(E('button',x[1],BTN+';font-size:13px;padding:10px 4px'+(i===n?';background:#ffd76a;color:#111':''),()=>lig(i))));
 ciz(sekme,E('p','Yükleniyor…'),exit());
 try{await puanYaz();const f=await fb();
  if(!f.uid())return ciz(E('p','Sıralama için hesabınla giriş yap.'),exit());
  const r=await f.get('scores/'+g);if(!box)return;
  const l=Object.entries(r||{}).sort((a,b)=>b[1].v-a[1].v).slice(0,50);
  ciz(sekme,E('h3',ad),...(l.length?l.map(([u,x],i)=>E('p',`${['🥇','🥈','🥉'][i]||i+1+'.'} ${x.name}: ${yazi(x.v)}`,'padding:12px;border-radius:12px;text-align:left;background:'+(u===f.uid()?'#2b4bd8':'#101a44'))):[E('p','Henüz puan yok. İlk sen ol!')]),exit());
 }catch(e){console.error(e);ciz(sekme,E('p','Sıralama alınamadı. Firebase kurallarına "scores" bölümünü ekledin mi?'),exit())}}
const cizLig=draw;
draw=function(){cizLig();
 if(tab!=='ana'||!me||me==='misafir')return;
 document.getElementById('view').append(E('button','🏆 Sıralama tablosu',BTN,()=>lig(0)))};
/* bilgisayara karşı yarışta önce oda: oyuncular otursun, geri sayım, sonra oyun */
const basEski=start;
let odaHost=null;
start=function(r){
 if(odaHost)return;
 const host=odaHost=E('div'),kok=host.attachShadow({mode:'open'});
 host.style.cssText='all:initial!important;position:fixed!important;inset:0!important;z-index:2000!important;display:block!important';
 const stil=E('style',`.s{position:fixed;inset:0;overflow:auto;padding:28px 20px;background:linear-gradient(160deg,#ded0ff,#f6f2ff 45%,#ffe3d6);color:#27214d;font:16px system-ui,Roboto,sans-serif;text-align:center}
h1{font-size:24px;margin:0 0 4px}p{margin:6px 0 18px;color:#6b668f}
.k{display:flex;align-items:center;gap:12px;max-width:420px;margin:10px auto;padding:13px 16px;border-radius:20px;background:#fff;box-shadow:0 8px 22px #5b3fc426;text-align:left;font-weight:700}
.k i{font-style:normal;font-size:28px}.k small{margin-left:auto;color:#168a55}.bos{opacity:.45}
.say{font:900 44px system-ui;color:#6c4bff;min-height:56px;margin:14px 0}
button{border:0;border-radius:20px;background:#fff;color:#27214d;font:700 16px system-ui;padding:14px 34px;box-shadow:0 8px 22px #5b3fc426}`);
 const say=E('div','…'),iptal=E('button','Vazgeç');say.className='say';
 const koltuk=NAMES.map(()=>{const k=E('div'),i=E('i','🪑'),ad=E('b','Bekleniyor…'),durum=E('small');k.className='k bos';k.append(i,ad,durum);return{k,i,ad,durum}});
 const ekran=E('div'),p=E('p','Ödül '+ROOMS[r][1]+' jeton · Rakipler bilgisayar');ekran.className='s';
 ekran.append(E('h1',ROOMS[r][0]+' Oda'),p,...koltuk.map(x=>x.k),say,iptal);kok.append(stil,ekran);document.body.append(host);
 const zaman=[];
 const bitir=()=>{zaman.forEach(clearTimeout);host.remove();odaHost=null};
 iptal.onclick=bitir;
 const otur=n=>{const x=koltuk[n];x.k.className='k';x.i.textContent=['😎','🦊','🐼','🦁','🐸'][n];x.ad.textContent=n?NAMES[n]+' (bilgisayar)':st.n;x.durum.textContent='Hazır'};
 NAMES.forEach((_,n)=>zaman.push(setTimeout(()=>otur(n),n*600)));
 ['3','2','1'].forEach((t,n)=>zaman.push(setTimeout(()=>say.textContent=t,3000+n*800)));
 zaman.push(setTimeout(()=>{bitir();basEski(r)},5400))};
/* ana sayfadaki yarış düğmesi önce Odalar sayfasını açar */
const cizAna=draw;
draw=function(){cizAna();
 if(tab!=='ana')return;
 document.querySelectorAll('#view button').forEach(b=>{if(b.textContent.includes('Bilgini Yarıştır'))b.onclick=()=>go('odalar')})};
/* telefonun geri tuşu: uygulamadan çıkmak yerine bir önceki ekrana dön */
const evde=()=>!odaHost&&!talk&&!box&&!perdeEl&&!document.getElementById('okeykat')&&(tab==='ana'||tab==='giris');
const nobet=()=>{if(!evde()&&!(history.state&&history.state.papi))history.pushState({papi:1},'')};
document.addEventListener('click',()=>setTimeout(nobet,50),true);
addEventListener('popstate',()=>{
 const okey=document.getElementById('okeykat');
 if(odaHost)odaHost.shadowRoot.querySelector('button').click();
 else if(okey){oTemizle();okey.remove()}
 else if(perdeEl)oTemizle();
 else if(box){bitir();close()}
 else if(talk)social().catch(bad);
 else if(tab!=='ana'&&tab!=='giris')go(tab==='oyun'?'odalar':'ana');
 setTimeout(nobet,0)});
/* PapChat: gerçek profiller. Mesajlaşma yalnızca istek kabul edilince açılır. */
let pcHost=null;
const pcKapat=()=>{pcHost&&pcHost.remove();pcHost=null};
function pcCiz(...k){
 if(!pcHost){pcHost=E('div');pcHost.attachShadow({mode:'open'});pcHost.style.cssText='all:initial!important;position:fixed!important;inset:0!important;z-index:1900!important;display:block!important';document.body.append(pcHost)}
 const stil=E('style',`*{box-sizing:border-box}.s{position:fixed;inset:0;overflow:auto;padding:18px;background:linear-gradient(160deg,#ded0ff,#f6f2ff 45%,#ffe3d6);color:#27214d;font:15px/1.45 system-ui,Roboto,sans-serif}
.i{max-width:440px;margin:auto}h1{font-size:26px}.c{background:#fff;border-radius:20px;padding:14px 16px;margin:12px 0;box-shadow:0 8px 22px #5b3fc426}
button,input{font:700 15px system-ui;border:0;border-radius:16px;padding:12px 16px;margin:6px 6px 0 0;background:#eeeaff;color:#27214d}input{display:block;width:100%;background:#fff;box-shadow:inset 0 0 0 2px #d8d0ff}
.ana{background:linear-gradient(90deg,#6c4bff,#a15cff);color:#fff}small{color:#6b668f}`);
 const s=E('div'),i=E('div');s.className='s';i.className='i';
 i.append(E('button','‹ Geri','',()=>go('ana')),E('h1','PapChat'),...k);s.append(i);pcHost.shadowRoot.replaceChildren(stil,s)}
const pcHata=e=>{console.error(e);pcCiz(E('p','İşlem yapılamadı. İnterneti ve Firebase kurallarındaki PapChat bölümünü kontrol et.'))};
const pcAna=(t,fn)=>{const b=E('button',t,'',fn);b.className='ana';return b};
async function pcAc(){
 pcCiz(E('p','Bağlanıyor…'));const f=await fb(),id=f.uid();
 if(tab!=='papchat')return;
 if(!id)return pcCiz(E('p','Önce hesabınla giriş yap.'));
 if(st.ppRet)return pcCiz(E('p','PapChat yalnızca 18 yaş ve üzeri içindir.'));
 const ben=await f.get('pp/'+id);
 if(!ben)return pcKayit(f);
 const hepsi=await f.get('pp')||{},engel=await f.get('blocks/'+id)||{},ark=await f.get('friends/'+id)||{};
 if(tab!=='papchat')return;
 const kartlar=Object.entries(hepsi).filter(([u])=>u!==id&&!engel[u]).slice(0,50).map(([u,p])=>{
  const c=E('div');c.className='c';c.append(E('b',p.name+', '+p.yas),E('p',p.hakkinda||''));
  if(ark[u])c.append(pcAna('Mesaj yaz',()=>go('sohbet')));
  else{const b=pcAna('Tanışma isteği gönder',async()=>{try{await f.set(`requests/${u}/${id}`,st.n);b.textContent='İstek gönderildi';b.disabled=true}catch(e){pcHata(e)}});c.append(b)}
  const sik=E('button','Şikayet et','',async()=>{try{await f.set(`reports/${Date.now()}-${id}`,{by:id,about:u,tur:'papchat'});sik.textContent='Şikayet alındı';sik.disabled=true}catch(e){pcHata(e)}});
  c.append(sik,E('button','Engelle','',async()=>{try{await f.set(`blocks/${id}/${u}`,true);await f.set(`requests/${id}/${u}`,null);
   await f.set(`friends/${id}/${u}`,null);await f.set(`friends/${u}/${id}`,null);pcAc().catch(pcHata)}catch(e){pcHata(e)}}));
  return c});
 pcCiz(E('small','Gelen istekler Arkadaşlar/Mesajlar bölümünde görünür. Adres, telefon ya da para isteyen kimseye bilgi verme.'),
  ...(kartlar.length?kartlar:[E('p','Henüz başka üye yok.')]),
  E('button','Profilimi PapChat’ten kaldır','',async()=>{try{await f.set('pp/'+id,null);go('ana')}catch(e){pcHata(e)}}))}
function pcKayit(f){
 const d=E('input'),h=E('input'),msg=E('p');d.type='date';h.placeholder='Kendinden kısaca bahset';h.maxLength=120;
 const d_l=E('p','Doğum tarihin');
 pcCiz(E('p','Profilin diğer PapChat üyelerine görünür: kullanıcı adın, yaşın ve yazdığın tanıtım.'),d_l,d,h,msg,pcAna('18 yaşından büyüğüm, katıl',async()=>{
  if(!d.value)return msg.textContent='Doğum tarihini seç.';
  const t=new Date(d.value),sinir=new Date();sinir.setFullYear(sinir.getFullYear()-18);
  if(t>sinir){st.ppRet=1;stat();return pcAc()}
  const yas=Math.floor((Date.now()-t)/31557600000);
  try{await f.set('pp/'+f.uid(),{name:st.n,yas:Math.max(18,yas),hakkinda:h.value.trim()});await pcAc()}catch(e){pcHata(e)}}))}
const cizPc=draw;
draw=function(){cizPc();
 if(tab!=='papchat')return pcKapat();
 if(!pcHost)pcAc().catch(pcHata)};
draw();
/* bildirimler: uygulama açıkken ya da arka planda */
const bVar='Notification' in window&&'serviceWorker' in navigator;
const bildir=(baslikMetni,body,tag)=>{if(!bVar||Notification.permission!=='granted')return;
 navigator.serviceWorker.ready.then(r=>r.showNotification(baslikMetni,{body,tag,renotify:true,icon:'icon-192.png',badge:'badge.png',vibrate:[150,80,150]})).catch(console.error)};
let bKim=null,bAna=[],bSohbet=[];
let gorulen=null,yaz=()=>{},sonlar={},istekSayi=0;
document.head.append(E('style','.okunmadi{position:relative!important}.okunmadi::after{content:"";position:absolute;top:6px;right:calc(50% - 18px);width:11px;height:11px;border-radius:50%;background:#ff2d3d;pointer-events:none}'));
function nokta(){
 let var_=istekSayi>0;
 for(const[o,a]of Object.entries(sonlar)){
  if(talk&&talk.dataset.kim===o&&!document.hidden&&a&&gorulen[o]!==a){gorulen[o]=a;yaz()}
  if(a&&a>(gorulen[o]||''))var_=true}
 const b=[...document.querySelectorAll('nav>*')].find(x=>(x.textContent+(x.getAttribute('aria-label')||'')).includes('Sohbet'));
 b&&b.classList.toggle('okunmadi',var_)}
setInterval(nokta,500);
const bBirak=()=>{sonlar={};istekSayi=0;bAna.concat(bSohbet).forEach(s=>s&&s());bAna=[];bSohbet=[];bKim=null};
async function bDinle(){
 if(!me||me==='misafir'){if(bKim)bBirak();return}
 if(bKim===me||!navigator.onLine)return;
 bBirak();const k=bKim=me;
 try{const f=await fb(),id=f.uid();if(bKim!==k)return;
  if(!id||f.email()!==mail(k)){bKim=null;return}
  let istekler=null;
  const depo='gorulen_'+id;try{gorulen=JSON.parse(localStorage.getItem(depo))}catch(e){gorulen=null}
  const ilk=!gorulen;gorulen=gorulen||{};
  yaz=()=>{try{localStorage.setItem(depo,JSON.stringify(gorulen))}catch(e){}};yaz();
  bAna.push(f.on('requests/'+id,r=>{const yeni=Object.entries(r||{});
   if(istekler)for(const[u,n]of yeni)if(!istekler.has(u))bildir('Arkadaşlık isteği',n+' arkadaş olmak istiyor','istek-'+u);
   istekler=new Set(yeni.map(x=>x[0]));istekSayi=istekler.size;nokta()}));
  bAna.push(f.on('friends/'+id,r=>{bSohbet.forEach(s=>s&&s());
   bSohbet=Object.entries(r||{}).filter(x=>x[1]).map(([o,n])=>{let son;
    return f.son('chats/'+[id,o].sort().join('_'),1,v=>{const[anahtar,m]=Object.entries(v||{})[0]||[''];
     if(son!==undefined&&anahtar>son&&m&&m.from!==id&&(document.hidden||!talk||talk.dataset.kim!==o))bildir(n,m.text,'mesaj-'+o);
     son=anahtar;sonlar[o]=m&&m.from!==id?anahtar:'';
     if(ilk&&gorulen[o]===undefined){gorulen[o]=anahtar;yaz()}nokta()},console.error)})}));
 }catch(e){bKim=null;console.error(e)}}
const zil=E('button','🔔 Bildirimleri aç','position:fixed;right:12px;bottom:145px;z-index:1400;padding:12px 16px;border:0;border-radius:30px;background:#5aa9ff;color:#06102b;font:800 15px system-ui;display:none',async()=>{await Notification.requestPermission();bDinle();bildir('Papicorn','Bildirimler açıldı.','deneme')});
document.body.append(zil);
setInterval(()=>{bDinle();zil.style.display=bVar&&Notification.permission==='default'&&me&&me!=='misafir'&&tab==='ana'&&!document.querySelector('.splash')&&!document.querySelector('#okeykat:not([style*=none])')?'block':'none'},1000);
})();
