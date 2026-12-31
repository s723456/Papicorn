/* Papicorn çevrim içi: Firebase ile giriş ve canlı düello */
(()=>{
const CFG={apiKey:"AIzaSyDN35_oMo7nNVWOn8zmmMtZejaq8oWa-Gg",authDomain:"papi-corn.firebaseapp.com",projectId:"papi-corn",appId:"1:512283918572:web:8ab6ece911baa3b5d425c9",databaseURL:"https://papi-corn-default-rtdb.europe-west1.firebasedatabase.app"};
const V='https://www.gstatic.com/firebasejs/10.12.2/firebase-',SURE=12000,N=10;
let ready;
const fb=()=>ready||(ready=window.__FB?Promise.resolve(window.__FB):(async()=>{
 const [a,au,d]=await Promise.all(['app','auth','database'].map(m=>import(V+m+'.js')));
 const app=a.initializeApp(CFG),A=au.getAuth(app),D=d.getDatabase(app);let off=0;
 d.onValue(d.ref(D,'.info/serverTimeOffset'),s=>off=s.val()||0);await A.authStateReady();
 return{email:()=>A.currentUser&&A.currentUser.email,uid:()=>A.currentUser&&A.currentUser.uid,up:(e,p)=>au.createUserWithEmailAndPassword(A,e,p),in:(e,p)=>au.signInWithEmailAndPassword(A,e,p),
  set:(p,v)=>d.set(d.ref(D,p),v),get:async p=>(await d.get(d.ref(D,p))).val(),on:(p,f)=>d.onValue(d.ref(D,p),s=>f(s.val())),now:()=>Date.now()+off}})().catch(e=>{ready=null;throw e}));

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
 screen(E('p','Arkadaşına bu kodu gönder:'),E('h1',code,'font-size:56px;letter-spacing:8px'),E('p','Rakip bekleniyor…'),exit());
 watch(f,code);
}
async function join(f,code,msg){
 if(!/^\d{5}$/.test(code))return msg.textContent='5 haneli kodu yaz.';
 const r=await f.get('rooms/'+code);
 if(!r)return msg.textContent='Böyle bir oda yok.';
 if(r.guest||r.host===f.uid())return msg.textContent='Bu odaya katılamazsın.';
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
  if(t<0)return screen(E('h1',String(Math.ceil(-t/1000)),'font-size:72px'),E('p','Hazır ol!'));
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
setInterval(()=>fab.style.display=me&&me!=='misafir'?'block':'none',500);
})();
