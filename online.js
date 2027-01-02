/* Papicorn çevrim içi: Firebase ile giriş ve canlı düello */
/* Papi Vida: 3'lü eşleştirme (tek kişi ve 2 kişi) */
{const SN=100000,W=6,H=7,N=W*H,C=['#ef4d5a','#ffb627','#2fc58a','#3d8bfd','#a66bff','#ff7ac6'],IM=['✚','▲','●','■','★','⬢'];
const tohum=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};
const tas=(r=V.rnd)=>({c:r()*V.renk|0,s:0,f:0});
const seriler=g=>{const R=[];for(const dik of[0,1])for(let a=0;a<(dik?W:H);a++){let r=[];const L=dik?H:W;for(let b=0;b<=L;b++){const i=dik?b*W+a:a*W+b,p=b<L?g[i]:null;
 if(p&&p.c>=0&&r.length&&g[r[0]].c===p.c)r.push(i);else{if(r.length>2)R.push({h:r,dik});r=p?[i]:[]}}}return R};
const komsu=(a,b)=>Math.abs(a%W-b%W)+Math.abs((a/W|0)-(b/W|0))===1;
const degis=(g,a,b)=>{[g[a],g[b]]=[g[b],g[a]]};
const hamleVar=g=>g.some((p,a)=>[a+1,a+W].some(b=>{if(b>=g.length||!komsu(a,b)||p.kutu||g[b].kutu)return false;if(p.s===3||g[b].s===3)return true;degis(g,a,b);const v=seriler(g).length>0;degis(g,a,b);return v}));
const tahta=()=>{let g;do{g=[];for(let i=0;i<N;i++){let p;do p=tas();while((i%W>1&&g[i-1].c===p.c&&g[i-2].c===p.c)||(i>=2*W&&g[i-W].c===p.c&&g[i-2*W].c===p.c));g.push(p)}}while(!hamleVar(g));return g};
const kutulu=k=>{let g;do{g=tahta();for(let j=0;j<k;){const i=V.rnd()*N|0;if(!g[i].kutu){g[i]={c:-1,s:0,f:0,kutu:1};j++}}}while(!hamleVar(g));return g};
const kutuSay=g=>g.filter(p=>p.kutu).length;
vdStart=function(n,seed){n=Math.min(SN-1,Math.max(0,n));vdPage=null;if(seed===undefined)seed=Math.random()*1e9|0;
 V={n,rnd:tohum(seed),sutun:Array.from({length:W},(_,x)=>tohum(seed+7919*(x+1))),renk:n<10?5:6,skor:0,hedef:Math.min(8000,4000+n*100),guc:{cekic:2,degnek:2,bomba:1,karistir:1},arac:null,hamle:22,sec:null,busy:false,pop:null,msg:'',state:'play'};
 V.seker=0;V.sekerHedef=Math.min(60,3*(n+1));V.g=kutulu(Math.min(16,4*(n+1)));tab='vida';draw()};
vdTap=function(){};
/* 2 kişi: 10 bölüm, her bölüm iki tarafta aynı; biten hemen sonrakine geçer */
const vsBolum=(o,i)=>{const t=o.vs.tohum+i*104729;Object.assign(o,{n:i,rnd:tohum(t),sutun:Array.from({length:W},(_,x)=>tohum(t+7919*(x+1))),renk:5,seker:0,sekerHedef:3*(i+1),sec:null,arac:null,pop:null});o.g=kutulu(2+(i>>1))};
const kalanSn=o=>Math.max(0,Math.ceil((o.bitis-Date.now())/1000));
const sureBaslat=o=>{o.bitis=Date.now()+30000;const z=setInterval(()=>{if(V!==o||tab!=='vida'||o.state!=='play')return clearInterval(z);
 const e=document.getElementById('sc-sure'),sn=kalanSn(o);if(e)e.textContent='⏱ '+sn;
 if(!sn){clearInterval(z);o.state='lose';o.msg='Süren bitti!';o.sureBitti&&o.sureBitti();draw()}},250)};
/* maç sohbeti: draw() ekranı yenilese de yazı kutusu kaybolmasın diye ayrı katman */
const macSohbet=(f,kod,rakip,ad,ek={})=>{const ben=f.uid(),yol=ek.yol||`rooms/${kod}/chat`,bas=f.now(),mor='linear-gradient(135deg,#8b5cf6,#ec4899)';
 const yap=(t,css,x)=>{const e=document.createElement(t);e.style.cssText=css;if(x)e.textContent=x;return e};
 const dugme=(css,x,fn)=>{const d=yap('button','border:0;color:#fff;font-family:inherit;'+css,x);d.onclick=fn;return d};
 const kutu=yap('div','position:fixed;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:1900;display:flex;flex-direction:column;align-items:flex-end;gap:10px;text-align:left');
 const panel=yap('div','display:none;width:min(300px,calc(100vw - 20px));max-height:70vh;overflow:auto;border-radius:22px;background:#1f1535f2;color:#fff;box-shadow:0 12px 32px #0007;font-size:14px');
 const ust=yap('div','display:flex;gap:10px;align-items:center;padding:10px 14px;background:'+mor),isim=yap('b','flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap',ad);
 const liste=yap('div','display:flex;flex-direction:column;gap:6px;padding:12px;height:130px;overflow:auto;overflow-wrap:anywhere'),hazir=yap('div','display:flex;flex-wrap:wrap;gap:6px;padding:0 10px');
 const satir=yap('div','display:flex;gap:8px;padding:10px'),yaz=yap('input','flex:1;min-width:0;border:0;border-radius:22px;background:#ffffff1a;color:#fff;padding:10px 14px;font-size:16px');
 const ac=dugme('width:50px;height:50px;border-radius:50%;font-size:22px;box-shadow:0 4px 14px #0006;background:'+mor,'💬',()=>goster(panel.style.display==='none'));
 const goster=v=>{panel.style.display=v?'block':'none';if(v){ac.textContent='💬';liste.scrollTop=1e6}};
 const yolla=async t=>{if(!t)return;try{await f.set(`${yol}/${Math.floor(f.now())}-${Math.floor(Math.random()*1e6)}`,{from:ben,...(rakip&&{to:rakip}),text:t});return true}catch(e){console.error(e);yaz.placeholder='Gönderilemedi'}};
 const yazdan=async()=>{const t=yaz.value.trim();yaz.value='';if(t&&!await yolla(t))yaz.value=t};
 yaz.maxLength=120;yaz.placeholder='Mesaj yaz…';yaz.onkeydown=e=>{if(e.key==='Enter')yazdan()};
 ust.append(yap('span','width:28px;height:28px;border-radius:50%;background:#fff;color:#8b5cf6;display:grid;place-items:center;font-weight:700',[...ad][0]||'?'),isim,dugme('background:none;font-size:16px;padding:4px 8px','✕',()=>goster(false)));
 hazir.append(...['👏 Bravo','🍀 Bol şans','😄 Hızlısın','👋 Selam','🔥 Harikasın','😅 Az kaldı',ek.yol?'🀄 Güzel el':'🏁 Yetiş bana',ek.yol?'⏳ Hadi oyna':'🤔 Zor bölüm','😂 Olamaz','🤝 İyi oyundu','🔁 Bir daha?','👋 Görüşürüz'].map(m=>dugme('background:#ffffff14;border:1px solid #fff3;border-radius:20px;padding:5px 9px;font-size:12px',m,()=>yolla(m))));
 satir.append(yaz,dugme('width:40px;height:40px;flex:none;border-radius:50%;background:'+mor,'➤',yazdan));
 panel.append(ust,liste,hazir,satir);kutu.append(panel,ac);document.body.append(kutu);ek.kur&&ek.kur(kutu,panel,liste);
 let son=0;const dur=f.on(yol,r=>{const m=Object.entries(r||{}).map(([k,v])=>[+k.split('-')[0],v]).filter(x=>x[0]>=bas).sort((a,b)=>a[0]-b[0]);
  liste.replaceChildren(...m.map(([,v])=>{const o=v.from===ben;return yap('div','max-width:85%;padding:8px 12px;'+(o?'align-self:flex-end;border-radius:16px 16px 4px 16px;background:'+mor:'align-self:flex-start;border-radius:16px 16px 16px 4px;background:#ffffff1f'),!o&&ek.adlar?(ek.adlar[v.from]||'Oyuncu')+': '+v.text:v.text)}));liste.scrollTop=1e6;
  if(m.length>son&&panel.style.display==='none'&&m[m.length-1][1].from!==ben)ac.textContent='🔴';son=m.length});
 return()=>{dur&&dur();kutu.remove()}};
const vsBas=(ad,t)=>{vdStart(0,t);const o=V;o.vs={foe:ad,done:0,ben:0,total:10,tohum:t};vsBolum(o,0);sureBaslat(o);draw();return o};
const vsGec=(o,bildir)=>{if(o.state!=='play'||o.seker<o.sekerHedef)return;o.vs.ben++;o.bitis+=30000;bildir&&bildir(o.vs.ben);
 if(o.vs.ben>=o.vs.total){o.state='win';coins+=1000;save();o.msg='Kazandın! +1.000 jeton'}else{vsBolum(o,o.vs.ben);o.msg=(o.n+1)+'. bölüm!'}};
/* blok dışındaki 2 kişilik oyun ve 101 Okey de kullanıyor */
Object.assign(window,{macSohbet,vsBas,vsGec});
const bekle=ms=>new Promise(r=>setTimeout(r,ms));
/* patlayacak taşları genişlet: sıra, sütun ve renk bombası */
const yay=(g,sil)=>{for(const i of sil){const p=g[i];if(p.s===1)for(let x=0;x<W;x++)sil.add((i/W|0)*W+x);if(p.s===2)for(let y=0;y<H;y++)sil.add(y*W+i%W);
 if(p.s===3){const c=p.hc??(V.rnd()*V.renk|0);g.forEach((q,j)=>{if(q.c===c)sil.add(j)})}}};
const dus=g=>{for(let x=0;x<W;x++){const kalan=[];for(let y=H-1;y>=0;y--){const p=g[y*W+x];if(p)kalan.push([p,y])}
 const yeni=H-kalan.length;for(let y=H-1,k=0;y>=0;y--,k++){if(k<kalan.length){const[p,eski]=kalan[k];p.f=y-eski;g[y*W+x]=p}else{const p=tas(V.sutun[x]);p.f=yeni;g[y*W+x]=p}}}};
const kaydir=(a,b)=>{const e=document.querySelectorAll('.m3-t'),x=e[a],y=e[b];if(!x||!y||!x.animate)return;const p=x.getBoundingClientRect(),q=y.getBoundingClientRect(),dx=q.left-p.left,dy=q.top-p.top,ayar={duration:110,easing:'cubic-bezier(.3,.7,.4,1)',fill:'forwards'};
 x.style.zIndex=2;x.animate([{transform:'none'},{transform:`translate(${dx}px,${dy}px) scale(1.08)`},],ayar);y.animate([{transform:'none'},{transform:`translate(${-dx}px,${-dy}px)`}],ayar);return bekle(110)};
/* patlama: parıltı halkası, şeker kırıntıları ve uçan puan */
const patlat=(sil,g,puan)=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const e=document.querySelectorAll('.m3-t');
 const kat=document.createElement('div');kat.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:2001;overflow:hidden';document.body.append(kat);
 const ekle=(x,y,css,kare,sure)=>{const d=document.createElement('div');d.style.cssText=`position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-50%);`+css;kat.append(d);d.animate(kare,{duration:sure,easing:'cubic-bezier(.15,.7,.3,1)',fill:'forwards'});return d};
 const adet=Math.max(4,Math.min(10,100/sil.size|0));let sx=0,sy=0,n=0;
 sil.forEach(i=>{if(!e[i]||!g[i])return;const r=e[i].getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,c=C[g[i].c]||'#ffd24a',w=r.width;sx+=x;sy+=y;n++;
  ekle(x,y,`width:${w}px;height:${w}px;border-radius:50%;background:radial-gradient(circle,#fff 0,${c}cc 40%,#0000 70%)`,[{transform:'translate(-50%,-50%) scale(.4)',opacity:1},{transform:'translate(-50%,-50%) scale(1.9)',opacity:0}],320);
  ekle(x,y,`width:${w}px;height:${w}px;border-radius:50%;border:3px solid ${c}`,[{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:'translate(-50%,-50%) scale(1.7)',opacity:0}],380);
  for(let k=0;k<adet;k++){const t=k/adet*6.283+Math.random(),u=w*(.7+Math.random()*.8),b=6+Math.random()*8,dx=Math.cos(t)*u,dy=Math.sin(t)*u;
   ekle(x,y,`width:${b}px;height:${b}px;border-radius:${k%2?'50%':'3px'};background:${k%3?c:'#fff'};box-shadow:0 0 6px ${c}`,[{transform:'translate(-50%,-50%) rotate(0deg)',opacity:1},{transform:`translate(${dx}px,${dy}px) rotate(200deg)`,opacity:1,offset:.6},{transform:`translate(${dx*1.15}px,${dy+w*.6}px) rotate(320deg) scale(.2)`,opacity:0}],520)}});
 if(n)ekle(sx/n,sy/n,'font:900 30px system-ui;color:#fff;-webkit-text-stroke:5px #7a2466;paint-order:stroke fill;white-space:nowrap',[{transform:'translate(-50%,-50%) scale(.5)',opacity:0},{transform:'translate(-50%,-90%) scale(1.25)',opacity:1,offset:.35},{transform:'translate(-50%,-180%) scale(1)',opacity:0}],700).textContent='+'+puan;
 setTimeout(()=>kat.remove(),750)};
async function oyna(a,b,zor){const o=V;if(o.state!=='play'||o.busy||(!zor&&(!komsu(a,b)||V.g[a].kutu||V.g[b].kutu)))return;const g=o.g;o.sec=null;o.busy=true;o.msg='';
 g.forEach(p=>p.f=0);let bomba=null;
 if(!zor){await kaydir(a,b);if(V!==o)return;degis(g,a,b);
 if(g[a].s===3){bomba=a;g[a].hc=g[b].c}else if(g[b].s===3){bomba=b;g[b].hc=g[a].c}}
 draw();
 if(!zor&&bomba===null&&!seriler(g).length){await kaydir(a,b);if(V!==o)return;degis(g,a,b);o.busy=false;return draw()}
 if(!zor)o.hamle--;let zincir=1;
 for(;;){const R=seriler(g),sil=new Set(),ozel=new Map();
  if(zor){zor.forEach(i=>sil.add(i));zor=null}
  if(bomba!==null){sil.add(bomba);if(g[a].s===3&&g[b].s===3)g.forEach((q,j)=>sil.add(j));bomba=null}
  for(const{h,dik}of R){h.forEach(i=>sil.add(i));if(h.length>3){const yer=h.includes(b)?b:h.includes(a)?a:h[1];ozel.set(yer,h.length>4?{c:-1,s:3,f:0}:{c:g[yer].c,s:dik?2:1,f:0})}}
  if(!sil.size)break;
  yay(g,sil);[...sil].forEach(i=>[i-1,i+1,i-W,i+W].forEach(j=>{if(g[j]&&g[j].kutu&&komsu(i,j))sil.add(j)}));o.pop=sil;o.skor+=sil.size*60*zincir;if(zincir>1)o.msg=['Güzel!','Harika!','Muhteşem!'][Math.min(zincir-2,2)]+' x'+zincir;
  snd(420+zincir*90,800);draw();patlat(sil,g,sil.size*60*zincir);await bekle(190);if(V!==o)return;
  o.seker+=[...sil].filter(i=>g[i]&&!g[i].kutu).length;o.pop=null;g.forEach(p=>p.f=0);sil.forEach(i=>g[i]=ozel.get(i)||null);dus(g);
  draw();await bekle(230);if(V!==o||o.state!=='play')return;zincir++}
 o.skorDegisti&&o.skorDegisti();
 if(!o.vs&&o.seker>=o.sekerHedef){o.state='win';if((st.vd||0)<o.n+1){st.vd=o.n+1;coins+=1000;save();o.msg='Seviye tamam! +1.000 jeton'}else o.msg='Seviye tamam!';stat()}
 else if(!o.vs&&o.hamle<=0){o.state='lose';o.msg='Hamlen bitti!'}
 else if(!hamleVar(o.g)){o.g=kutulu(kutuSay(o.g));o.msg='Hamle kalmadı, şekerler karıştırıldı.'}
 o.busy=false;draw()}
let bas=null;
addEventListener('pointermove',e=>{const d=bas;if(!d||d.o!==V||V.busy||V.arac||V.state!=='play')return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.hypot(dx,dy)<=14)return;bas=null;
 const b=d.i+(Math.abs(dx)>Math.abs(dy)?Math.sign(dx):W*Math.sign(dy));if(b>=0&&b<N)oyna(d.i,b)});
addEventListener('pointerup',e=>{const d=bas;bas=null;if(!d||d.o!==V||V.busy||V.state!=='play')return;
 const dx=e.clientX-d.x,dy=e.clientY-d.y;
 if(Math.hypot(dx,dy)>14){const yatay=Math.abs(dx)>Math.abs(dy),b=d.i+(yatay?Math.sign(dx):W*Math.sign(dy));if(b>=0&&b<N)oyna(d.i,b);return}
 if(!V.arac&&V.sec!==null&&komsu(V.sec,d.i))return oyna(V.sec,d.i);if(V.arac)return kullan(d.i);V.sec=V.sec===d.i?null:d.i;draw()});
const svg=b=>'url("data:image/svg+xml,'+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>"+b+"</svg>")+'")';
const sekil=(d,c1,c2,c3,ek='')=>svg(`<defs><radialGradient id='g' cx='.38' cy='.28' r='.85'><stop offset='0' stop-color='${c1}'/><stop offset='.55' stop-color='${c2}'/><stop offset='1' stop-color='${c3}'/></radialGradient><linearGradient id='p' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#fff' stop-opacity='.95'/><stop offset='1' stop-color='#fff' stop-opacity='0'/></linearGradient><clipPath id='c'><path d='${d}'/></clipPath></defs><ellipse cx='50' cy='92' rx='30' ry='6' fill='#1a0b3a' opacity='.28'/><path d='${d}' transform='translate(0 4)' fill='${c3}'/><path d='${d}' fill='url(#g)'/><g clip-path='url(#c)'><path d='${d}' fill='none' stroke='#fff' stroke-opacity='.45' stroke-width='5' transform='translate(0 -5)'/><path d='${d}' fill='none' stroke='${c3}' stroke-opacity='.7' stroke-width='7'/>${ek}<ellipse cx='50' cy='80' rx='26' ry='8' fill='#fff' opacity='.28'/><g fill='#fff' opacity='.8'><circle cx='24' cy='52' r='1.4'/><circle cx='72' cy='40' r='1.8'/><circle cx='60' cy='60' r='1'/><circle cx='36' cy='68' r='1.2'/><circle cx='55' cy='35' r='1'/></g><path d='M20 46Q21 28 38 20' fill='none' stroke='#fff' stroke-width='3' stroke-linecap='round' opacity='.8'/><ellipse cx='48' cy='26' rx='27' ry='15' fill='url(#p)' opacity='.75'/></g><circle cx='31' cy='31' r='4.5' fill='#fff'/><circle cx='68' cy='72' r='2.5' fill='#fff' opacity='.7'/><path d='M74 15l2.5 7.5 7.5 2.5-7.5 2.5-2.5 7.5-2.5-7.5-7.5-2.5 7.5-2.5Z' fill='#fff'/>`);
const daire='M50 8a40 40 0 1 0 .1 0Z';
const serit="<path d='M-5 45L45 -5M10 80L80 10M45 105L105 45' stroke='#fff' stroke-opacity='.45' stroke-width='9'/>";
const TAS=[sekil('M50 88C20 68 6 50 8 30C10 9 38 5 50 24C62 5 90 9 92 30C94 50 80 68 50 88Z','#ffb3bd','#ec2450','#7d0526',serit),
 sekil('M50 6C68 11 85 42 85 60C85 80 69 90 50 90C31 90 15 80 15 60C15 42 32 11 50 6Z','#ffe6a3','#ff8c0a','#a84300',"<path d='M30 45h.1M45 33h.1M62 47h.1M72 66h.1M55 60h.1M38 70h.1M50 78h.1M28 62h.1' stroke='#fff' stroke-width='4' stroke-linecap='round'/>"),
 sekil('M50 5Q57 5 65 32L90 35Q99 40 91 48L73 61L80 84Q80 93 70 89L50 76L30 89Q20 93 20 84L27 61L9 48Q1 40 10 35L35 32Q43 5 50 5Z','#d8ffb0','#3fc44a','#0e5c27',"<path d='M35 45h.1M50 32h.1M65 45h.1M50 55h.1M38 68h.1M62 68h.1M22 43h.1M78 43h.1' stroke='#fff' stroke-width='4' stroke-linecap='round'/>"),
 sekil(daire,'#c4e4ff','#3679e0','#0c1f66',"<path d='M50 48c6-2 9 7 2 10-10 4-18-8-11-17 9-11 28-4 27 11-1 19-26 27-39 13-15-17-4-45 22-46 22 0 38 18 36 40' fill='none' stroke='#fff' stroke-width='7' stroke-linecap='round' opacity='.8'/>"),
 sekil(daire,'#efd0ff','#a23fd6','#40096b',serit),
 sekil('M26 50C26 22 74 22 74 50C74 78 26 78 26 50ZM27 45L5 27Q13 50 5 73L27 55ZM73 45L95 27Q87 50 95 73L73 55Z','#fffdd0','#ffd412','#b57300',"<path d='M38 20L28 80M54 20L44 80M70 20L60 80' stroke='#ff7a1a' stroke-width='7' opacity='.7'/>")];
window.scTAS=TAS;const GOKKUSAGI=svg(`<circle cx='50' cy='50' r='42' fill='#fff'/>`+['#ff6b81','#ffb347','#ffe566','#6fe08a','#5ec8ff','#b58cff'].map((c,i)=>`<path d='M50 50C60 30 80 30 86 30A42 42 0 0 1 92 52C75 40 60 44 50 50Z' fill='${c}' transform='rotate(${i*60} 50 50)'/>`).join(''));
const GUC=[['cekic','🔨','Çekiç'],['degnek','🪄','Sihirli değnek'],['bomba','💣','Bomba'],['karistir','🔄','Karıştır']];
function kullan(i){const a=V.arac;V.arac=null;V.guc[a]--;
 if(a==='degnek'){if(V.g[i].kutu){V.guc[a]++;return draw()}if(V.g[i].s!==3)V.g[i].s=1+(Math.random()*2|0);V.msg='Şeker güçlendi.';return draw()}
 const sil=[];for(let j=0;j<N;j++)if(a==='cekic'?j===i:Math.abs(j%W-i%W)<2&&Math.abs((j/W|0)-(i/W|0))<2)sil.push(j);oyna(i,i,sil)}
vida=function(v){const p=el('div','','pv');v.append(p);const add=(...x)=>p.append(...x);window.scBolum=V.n;
 {const h=Math.round(V.n*137.508)%360,r=(k,l=84)=>`hsl(${(h+k)%360} 85% ${l}%)`,d=V.n%6;
 const desen=['radial-gradient(circle at 20px 20px,#fff9 0 5px,#0000 6px) 0 0/44px 44px','repeating-linear-gradient(45deg,#ffffff59 0 14px,#0000 14px 34px)','repeating-linear-gradient(0deg,#ffffff59 0 3px,#0000 3px 30px)','repeating-radial-gradient(circle at 50% 0,#0000 0 30px,#ffffff59 30px 40px)','conic-gradient(#ffffff59 25%,#0000 0 50%,#ffffff59 0 75%,#0000 0) 0 0/60px 60px','repeating-conic-gradient(from 0deg at 50% 30%,#ffffff59 0 10deg,#0000 10deg 24deg)'][d];
 p.style.setProperty('background',`${desen},linear-gradient(${160+V.n%5*10}deg,${r(0,78)},${r(50)} 55%,${r(110,90)})`,'important')}
 const ust=el('div','','pv-cam pv-ust'),geri=btn('⏸',()=>go('ana'),'pv-yuv');geri.setAttribute('aria-label','Ana sayfa');
 const muzik=btn(scMuzik()?'🎵':'🔇',()=>{scMuzik(true);draw()},'pv-yuv');muzik.setAttribute('aria-label','Müziği aç veya kapat');
 ust.append(geri,el('b',V.vs?'⚔️ Bölüm '+(V.n+1)+'/10':'Seviye '+(V.n+1)),V.vs?Object.assign(el('b','⏱ '+kalanSn(V)),{id:'sc-sure'}):'',muzik,el('span','🪙 '+coins,'pv-cam'));add(ust);const ad=el('div','','sc-logo');ad.append(el('span','Sugar'),el('span','Cash'));add(ad);
 if(vdPage!==null){const open=Math.min(SN-1,st.vd||0),m=el('div','','pv-cam pv-harita'),son=Math.floor((SN-1)/25);for(let n=vdPage*25;n<Math.min(SN,vdPage*25+25);n++)m.append(btn(n>open?'🔒':String(n+1),()=>vdStart(n),'',n>open));
  add(m,btn('‹ Önceki',()=>{vdPage--;draw()},'',vdPage===0),btn('Sonraki ›',()=>{vdPage++;draw()},'',vdPage===son),btn('Oyuna dön',()=>{vdPage=null;draw()}));return}
 const oran=Math.min(1,V.seker/V.sekerHedef),cubuk=(o,cls)=>{const k=el('div','','pv-bar '+cls),i=el('i');i.style.width=o*100+'%';k.append(i);return k};
 const yol=cubuk(oran,'gok');for(const x of[.33,.66,1]){const y=el('span','★',oran>=x?'dolu':'');y.style.left=x*100+'%';yol.append(y)}add(yol);
 const orta=el('div','','pv-orta'),sol=el('div','','pv-cam'),sag=el('div','','pv-cam');
 if(V.vs){sol.append(el('small',V.vs.foe+' '+V.vs.done+'/10'),cubuk(V.vs.done/V.vs.total,''));sag.append(el('small','🍬 Şeker'),el('b',Math.min(V.seker,V.sekerHedef)+' / '+V.sekerHedef))}
 else{sol.append(el('small','🍬 Şeker'),el('b',Math.min(V.seker,V.sekerHedef)+' / '+V.sekerHedef));sag.append(el('small','⏳ Hamle'),el('b',String(V.hamle)))}
 orta.append(sol,sag);add(orta);
 add(el('div',V.msg||(V.arac?'Bir şeker seç.':'Kaydır ve 3 şekeri eşleştir.'),'pv-msg'));
 const t=el('div','','pv-cam m3');
 V.g.forEach((q,i)=>{const h=el('div','','m3-h'),k=el('button','','m3-t'+(V.sec===i?' sec':'')+(V.pop&&V.pop.has(i)?' pat':'')+(q.f?' dus':''));
  const resim=q.kutu?svg("<rect x='8' y='10' width='84' height='82' rx='10' fill='#c98a45' stroke='#6b3f17' stroke-width='7'/><path d='M15 18L85 84M85 18L15 84' stroke='#8a5426' stroke-width='9'/>"):q.s===3?GOKKUSAGI:TAS[q.c],cizgi=q.s===1?'repeating-linear-gradient(0deg,#0000 0 7px,#fffb 7px 10px)':q.s===2?'repeating-linear-gradient(90deg,#0000 0 7px,#fffb 7px 10px)':'';
  k.style.setProperty('background-image',resim,'important');if(cizgi){h.style.backgroundImage=cizgi}
  k.style.setProperty('--f',q.f);k.setAttribute('aria-label',q.kutu?'Kutu':q.s===3?'Renk bombası':['Kalp şeker','Damla şeker','Yıldız jelibon','Girdap şeker','Çizgili bonbon','Paketli şeker'][q.c]);
  k.onpointerdown=e=>{bas={i,x:e.clientX,y:e.clientY,o:V}};q.f=0;h.append(k);t.append(h)});
 add(t);
 if(V.state!=='play')add(V.vs?btn('Ana sayfaya dön',()=>go('ana'),'pv-ana'):btn(V.state==='win'?'Sonraki seviye':'Tekrar dene',()=>vdStart(V.state==='win'?V.n+1:V.n),'pv-ana'));
 else if(!V.vs){const g=el('div','','pv-guc');for(const[id,ik,ad]of GUC){const b=btn(ik,()=>{if(V.busy)return;if(id==='karistir'){V.guc[id]--;V.g=kutulu(kutuSay(V.g));V.sec=V.arac=null;V.msg='Şekerler karıştırıldı.'}else V.arac=V.arac===id?null:id;draw()},V.arac===id?'sec':'',!V.guc[id]);
   b.setAttribute('aria-label',ad);b.append(el('em',String(V.guc[id])));g.append(b)}add(g);
  add(btn('Seviyeler',()=>{vdPage=Math.floor(V.n/25);draw()},'pv-ana ince'))}};
document.head.appendChild(document.createElement('style')).textContent=`
.pv{position:fixed;inset:0;z-index:50;overflow:auto;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 20px;color:#fff;font:700 14px system-ui;text-align:center;background:radial-gradient(circle,#fff9 0 1.5px,#0000 3px) 0 0/97px 131px,linear-gradient(#5c61ad,#b87bb8 45%,#f4b5a8 68%,#8ccbb8 82%,#c99bc4)}
.pv>*{max-width:420px;margin:0 auto 10px}.pv-cam{background:#ffffff2e;border:2px solid #ffffff73;border-radius:22px;box-shadow:inset 0 2px 6px #fff6,0 6px 16px #2a1c5a40}
.pv-ust{display:flex;justify-content:space-between;align-items:center;padding:8px}.pv-ust span{padding:7px 14px}
html body #view .pv button{margin:0;min-height:0;border:2px solid #ffffff90;color:#fff;background:#ffffff33;font:800 15px system-ui;border-radius:16px;box-shadow:inset 0 2px 6px #fff6,0 4px 10px #2a1c5a40;padding:10px}
.pv-bar{position:relative;height:16px;border-radius:10px;background:#ffffff33;border:2px solid #ffffff80}.pv-bar i{display:block;height:100%;border-radius:8px;background:linear-gradient(90deg,#ffd36e,#ff9fb0);transition:width .3s}
.pv-bar.gok{margin:18px auto 20px;width:calc(100% - 30px)}.pv-bar.gok i{background:linear-gradient(90deg,#9db4ff,#ffb3d1,#ffe9a0,#a0f0d8)}.pv-bar span{position:absolute;top:50%;transform:translate(-50%,-50%);font-size:30px;color:#fff8;text-shadow:0 2px 4px #0005}.pv-bar span.dolu{color:#ffd24a}
.pv-orta{display:flex;gap:10px}.pv-orta>div{flex:1;padding:8px 12px}.pv-orta small{display:block;opacity:.85}.pv-orta b{font-size:18px}.pv-msg{min-height:18px;text-shadow:0 1px 3px #0007}
.pv .m3{display:grid;grid-template-columns:repeat(6,1fr);gap:3px;padding:8px;touch-action:none}.m3-h{aspect-ratio:1;border-radius:12px;background-color:#ffffff30;overflow:visible}
html body #view .pv .m3 button.m3-t{display:block;width:100%;height:100%;padding:0;border:0;border-radius:12px;background-color:transparent;background-size:88%;background-position:center;background-repeat:no-repeat;box-shadow:none;touch-action:none}
html body #view .pv .m3 button.sec{background-color:#fff8;transform:scale(1.1)}
.pv-guc{display:flex;justify-content:center;gap:14px}html body #view .pv .pv-guc button{position:relative;width:64px;height:64px;font-size:30px}html body #view .pv .pv-guc button.sec{background:#fff9}html body #view .pv .pv-guc button:disabled{opacity:.4}
.pv-guc em{position:absolute;right:-6px;top:-6px;min-width:22px;border-radius:11px;background:#e0467c;font:800 13px/22px system-ui}
html body #view .pv button.pv-ana{display:block;width:100%;margin:0 auto 10px}html body #view .pv button.ince{width:auto;font-size:13px;padding:6px 18px}
.pv-harita{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;padding:12px}
.m3 .pat{animation:m3p .22s forwards}.m3 .dus{animation:m3d .26s ease-in}
html body #view .pv .pv-cam{background:linear-gradient(160deg,#ffffff5c,#ffffff1f 45%,#ffffff33);box-shadow:inset 0 2px 1px #fffc,inset 0 -5px 8px #3b246b40,0 5px 0 #4a347855,0 14px 24px #22124a66}
html body #view .pv .m3{transform:perspective(900px) rotateX(5deg);padding:10px;border-width:3px}
.pv .m3-h{background-color:transparent;background-image:linear-gradient(#3a256a40,#ffffff38);box-shadow:inset 0 3px 6px #2a165a59,0 1px 0 #ffffff80}
html body #view .pv .m3 button.m3-t{background-size:96%;filter:drop-shadow(0 4px 3px #1f0d4a66)}
html body #view .pv .m3 button.sec{animation:m3s .6s infinite alternate;filter:drop-shadow(0 0 8px #fff)}
.pv .pv-bar{height:20px;box-shadow:inset 0 4px 6px #24124f80,0 2px 0 #ffffff80}.pv .pv-bar i{box-shadow:inset 0 5px 3px #ffffffb0,inset 0 -4px 4px #5a2a7a55}
.pv .pv-bar span{font-size:36px;text-shadow:0 2px 0 #b87400,0 4px 8px #0007}
html body #view .pv .pv-guc button{background:linear-gradient(#ffffff80,#b9a2ea66);box-shadow:inset 0 2px 1px #fff,0 6px 0 #5b438f,0 12px 16px #1f0d4a66;text-shadow:0 4px 5px #0007}
@keyframes m3s{from{transform:translateY(0) scale(1.08)}to{transform:translateY(-5px) scale(1.16)}}
@keyframes m3p{50%{transform:scale(1.25);filter:brightness(1.6)}to{transform:scale(0);opacity:0}}
@keyframes m3d{from{transform:translateY(calc(var(--f)*-115%))}}`}

{const u=b=>'url("data:image/svg+xml,'+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 260' preserveAspectRatio='none'>"+b+"</svg>")+'")';
const bulut=(x,y)=>`<g transform='translate(${x} ${y})' fill='#fff' opacity='.5'><circle r='16'/><circle cx='20' cy='-8' r='20'/><circle cx='42' r='15'/><rect x='-4' y='0' width='50' height='15' rx='8'/></g>`;
const tepe=u(bulut(30,40)+bulut(320,70)+"<path d='M0 170L70 90L130 160L210 80L300 165L360 110L400 150V260H0Z' fill='#8f78b8' opacity='.55'/><path d='M0 180Q100 130 210 190T400 170V260H0Z' fill='#7fc4ae'/><path d='M0 220Q130 180 250 225T400 215V260H0Z' fill='#c79ac6'/>");
document.head.appendChild(document.createElement('style')).textContent=`
html body #view .pv{background:${tepe} bottom/100% 330px no-repeat,radial-gradient(circle,#fff 0 1.5px,#0000 3px) 0 0/97px 131px,radial-gradient(circle,#fffb 0 1px,#0000 2px) 31px 47px/71px 89px,linear-gradient(#3f3f8f,#a66bb5 42%,#ffb9a6 72%,#f7d7b0)}
.sc-logo{font:900 38px/1.1 system-ui;letter-spacing:1px}.sc-logo span{display:inline-block;color:#ff5fa2;-webkit-text-stroke:6px #fff;paint-order:stroke fill;text-shadow:0 5px 0 #7a2466,0 10px 14px #0007;transform:rotate(-3deg)}.sc-logo span+span{color:#ffc21c;transform:rotate(3deg)}
.pv .m3{background-image:repeating-linear-gradient(135deg,#ffffff14 0 10px,#0000 10px 20px)!important}`}
document.head.appendChild(document.createElement('style')).textContent=`
html body #view .pv{background-image:linear-gradient(#ffffff73,#ffffff4d),radial-gradient(circle,#fff 0 1.5px,#0000 3px),linear-gradient(#8fd3ff,#d9c8ff 45%,#ffd3e0 72%,#fff0cf);background-size:auto,97px 131px,auto;background-position:0 0;background-repeat:repeat;color:#4a2a78}
html body #view .pv .pv-cam{background:linear-gradient(160deg,#fffffff2,#ffffffa6);box-shadow:inset 0 2px 1px #fff,0 5px 0 #b9a6e0,0 10px 18px #6a4aa033}
html body #view .pv button{color:#4a2a78;background-color:#fffc}
html body #view .pv .m3 button.m3-t{background-color:transparent}
.pv .m3-h{background-image:linear-gradient(#b9a6e04d,#fff9);box-shadow:inset 0 2px 5px #7a5ab033,0 1px 0 #fff}
.pv .pv-bar{background:#fff9;box-shadow:inset 0 3px 5px #7a5ab04d}.pv .pv-msg{text-shadow:none}`;
document.head.appendChild(document.createElement('style')).textContent='html body #view .pv .m3{overflow:hidden}';

/* Özgün fon müziği: WebAudio ile üretilir, yalnızca oyun ekranında çalar */
{const EZGI=[72,76,79,76,81,79,76,0,74,77,81,77,83,81,79,0,76,79,84,79,81,77,74,0,72,74,76,79,74,71,72,0],BAS=[48,53,45,43],ADIM=.3;
let ac,i=0,sira=0,acik=true;try{acik=localStorage.getItem('sc-muzik')!=='0'}catch(e){}
const nota=(m,t,sure,tip,ses)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=tip;o.frequency.value=440*2**((m-69)/12);g.gain.setValueAtTime(ses,t);g.gain.exponentialRampToValueAtTime(.001,t+sure);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+sure)};
clearInterval(window.scZaman);window.scZaman=setInterval(()=>{if(!ac)return;if(!acik||document.hidden||!document.querySelector('.pv')){sira=0;return}
 if(sira<ac.currentTime)sira=ac.currentTime+.05;
 while(sira<ac.currentTime+.4){const B=window.scBolum||0,T=[0,2,4,5,-3,-5,-1][B%7],n=EZGI[(i*(1+2*(B%8))+B)%32];if(n)nota(n+T,sira,.33,['triangle','sine','square'][B%3],B%3===2?.03:.07);if(i%2===0)nota(BAS[(i>>3)%4]+(i%4?7:0)+T,sira,.45,'sine',.09);sira+=ADIM;i++}},100);
addEventListener('pointerdown',()=>{try{ac=ac||new AudioContext();ac.resume()}catch(e){console.error(e)}},true);
window.scMuzik=degistir=>{if(degistir){acik=!acik;try{localStorage.setItem('sc-muzik',acik?'1':'0')}catch(e){}}return acik}}
{window.scLogo=()=>{const d=document.createElement('div');d.className='logo';for(const u of[0,5,3].map(n=>window.scTAS[n])){const i=document.createElement('i');i.style.backgroundImage=u;d.append(i)}return d}}

document.head.appendChild(document.createElement('style')).textContent=`
html body #view .pv .m3 button.m3-t{filter:none;transition:none}
html body #view .pv .m3 button.pat{animation:m3p2 .19s ease-in forwards}
html body #view .pv .m3 button.dus{animation:m3d2 .23s cubic-bezier(.4,0,.6,1)}
@keyframes m3p2{45%{transform:scale(1.3);filter:brightness(2.2)}to{transform:scale(0);opacity:0}}
@keyframes m3d2{0%{transform:translateY(calc(var(--f)*-115%))}80%{transform:translateY(0)}90%{transform:translateY(-7%) scale(1.05,.95)}100%{transform:none}}`;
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

window.adamFb=fb; /* Adam Asmaca penceresi kullanıyor */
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
function screen(...kids){if(!box){box=E('div','','position:fixed;inset:0;z-index:1500;overflow:auto;background:#030612;color:#fff;padding:20px;text-align:center;font:16px system-ui');document.body.append(box)}box.className='';box.replaceChildren(E('h2','⚔️ Canlı Düello','color:#ffd76a;-webkit-text-fill-color:#ffd76a'),...kids)}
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
const fab=E('button','🧠 Bilgini Yarıştır','position:fixed;right:12px;bottom:90px;z-index:1400;padding:12px 16px;border:0;border-radius:30px;background:#ffd76a;color:#111;font:800 15px system-ui;display:none',()=>go('odalar'));
document.body.append(fab);
/* yarışma düğmesi yalnızca giriş yapıldıktan ve açılış ekranı kapandıktan sonra, ana sayfada görünür */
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
const baslik=()=>{const h=box&&box.querySelector('h2');if(h)h.textContent='🍬 SugarCash · 2 Kişi'};
const goster=(...k)=>{screen(...k);baslik()};
const bitir=()=>{if(!mac)return;clearInterval(mac.t);mac.stop&&mac.stop();mac=null};
const pes=m=>m.f.set(`rooms/${m.kod}/ans/${m.f.uid()}/x`,0).catch(()=>{});
const VD_CSS=`*{box-sizing:border-box;margin:0;padding:0}
.s{position:fixed;inset:0;overflow:auto;padding:calc(16px + env(safe-area-inset-top,0px)) 18px 24px;font:700 14px system-ui;color:#2d2157;text-align:center;background:radial-gradient(circle at 10% 10%,#d9c8ff,#0000 45%),radial-gradient(circle at 95% 35%,#ffd3c2,#0000 45%),radial-gradient(circle at 20% 95%,#c5ecff,#0000 45%),#f6f3ff}
.i{max-width:420px;margin:auto}button{display:block;width:100%;border:0;border-radius:18px;font:900 17px system-ui;color:#fff;padding:14px;cursor:pointer}button:active{transform:translateY(3px)}
.top{display:flex;justify-content:space-between;align-items:center}.chip{width:auto;background:#fff;color:#2d2157;border-radius:30px;padding:10px 16px;box-shadow:0 6px 16px #3a25801f;font-size:14px}
.hero{position:relative;margin:14px 0;padding:16px 12px 20px;border-radius:30px;color:#fff;background:repeating-conic-gradient(from 0deg at 50% 52%,#ffffff14 0 10deg,#0000 10deg 20deg),linear-gradient(150deg,#6d2fe0,#c33f9b 60%,#ff6f8e);border:3px solid #fff9;box-shadow:inset 0 -8px 0 #0002,0 18px 30px #5a2aa055;overflow:hidden}
h1{font-size:38px;text-shadow:0 4px 0 #6a1a62}.sw{position:absolute;top:12px;width:64px;height:64px;background:center/contain no-repeat;filter:drop-shadow(0 8px 6px #0006)}
.vs{display:flex;align-items:center;justify-content:center;gap:16px;margin-top:16px}.p{width:96px;overflow:hidden}.a{width:86px;height:86px;margin:0 auto 6px;border-radius:50%;display:grid;place-items:center;font-size:42px;background:linear-gradient(#fff,#e9defe);border:5px solid #ffd45c;box-shadow:0 8px 16px #0005}
.v{font:900 italic 44px system-ui;color:#ffe27a;-webkit-text-stroke:6px #5a1760;paint-order:stroke fill}
.row{display:flex;gap:10px}.st{flex:1;background:#fff;border-radius:18px;padding:10px 4px;box-shadow:0 6px 16px #3a25801a;font-size:12px}.st b{display:block;font-size:17px}
.ana{margin:14px 0;border:3px solid #fff8;border-radius:24px;font-size:22px;background:linear-gradient(#ff8a5c,#ee3f7c);box-shadow:inset 0 3px 0 #fff5,0 7px 0 #a82158,0 16px 24px #a8215855}.ana small{display:block;font-size:12px;margin-top:3px}
.card{background:#fff;border-radius:26px;padding:14px;margin-top:14px;box-shadow:0 10px 24px #3a258022}label{display:block;margin-bottom:10px}
input{flex:1;min-width:0;border:2px solid #d8ccf8;border-radius:16px;background:#f6f3ff;color:#2d2157;text-align:center;font:900 22px system-ui;letter-spacing:8px;padding:12px}
.row button{width:auto;padding:0 20px;background:#1faa78;box-shadow:0 5px 0 #0f6e4c}.kur{margin-top:14px;background:#6a45e0;box-shadow:0 5px 0 #43269c}
.msg{min-height:18px;margin-top:8px;color:#b0103c}.kod{display:flex;justify-content:center;gap:8px;margin:14px 0}.kod b{width:52px;height:64px;border-radius:14px;display:grid;place-items:center;font-size:34px;background:#fff;box-shadow:0 5px 0 #b9a6e0}.bekle{margin-top:10px;font-size:18px}
.don{width:110px;height:110px;margin:20px auto;background:center/contain no-repeat;animation:d 1.6s linear infinite}@keyframes d{to{rotate:360deg}}`;
const skResim=n=>window.scTAS?window.scTAS[n]:'none';
let sekerSira=null;
const skIptal=()=>{const b=sekerSira;sekerSira=null;if(b){b.f.set('vidaq',null).catch(()=>{});b.f.set(`rooms/${b.kod}/guest`,b.f.uid()).catch(()=>{})}};
const skEl=(t,c,...x)=>{const e=E(t);if(c)e.className=c;e.append(...x);return e};
function vEkran(...k){
 const host=E('div'),kok=host.attachShadow({mode:'open'});host.style.cssText='all:initial!important;position:fixed!important;inset:0!important;z-index:2000!important;display:block!important';
 const geri=skEl('button','chip','‹ Geri');geri.onclick=()=>{skIptal();close()};
 const sw=(n,yer,don)=>{const i=skEl('i','sw');i.style.backgroundImage=skResim(n);i.style.cssText+=yer+':10px;rotate:'+don+'deg';return i};
 const oyuncu=(yuz,ad)=>skEl('div','p',skEl('div','a',yuz),ad);
 kok.append(E('style',VD_CSS),skEl('div','s',skEl('div','i',skEl('div','top',geri,skEl('span','chip','🪙 '+coins.toLocaleString('tr'))),
  skEl('div','hero',sw(0,'left',-15),sw(5,'right',18),skEl('h1','','Sugar'),skEl('div','','Canlı Düello'),skEl('div','vs',oyuncu('😎',st.n||'Sen'),skEl('span','v','VS'),oyuncu('❔','Rakip'))),...k)));
 goster(host)}
vsMatch=async function(){
 try{clean();bitir();skIptal();let f=null;
  const msg=skEl('p','msg'),inp=E('input');inp.id='vk';inp.placeholder='00000';inp.inputMode='numeric';inp.maxLength=5;
  const hazir=()=>{if(f&&f.uid())return true;msg.textContent='Kodla oynamak için giriş yap ve internetini kontrol et.';return false};
  const hemen=skEl('button','ana','⚡ Hemen Oyna',skEl('small','','Rakip yoksa bilgisayarla eşleşirsin'));hemen.onclick=async()=>{f=f||await fb();vHemen(f)};
  const katil=()=>{if(hazir())vKatil(f,inp.value.trim(),msg).catch(fail)};inp.onkeydown=e=>{if(e.key==='Enter')katil()};
  const kat=skEl('button','','Katıl');kat.onclick=katil;const kur=skEl('button','kur','＋ Kodlu oda kur');kur.onclick=()=>{if(hazir())vKur(f).catch(fail)};
  const l=skEl('label','','👥 Arkadaşınla oyna');l.htmlFor='vk';
  const bilgi=(a,b)=>skEl('div','st',a,skEl('b','',b));
  vEkran(skEl('div','row',bilgi('🏆 Ödül','1.000'),bilgi('🎯 Kural','Hedef skor'),bilgi('🍬 Tahta','Aynı')),hemen,skEl('div','card',l,skEl('div','row',inp,kat),kur,msg));
  f=await fb();
 }catch(e){console.error(e)}};
/* otomatik eşleşme: sekerSira gerçek oyuncu varsa ona katıl, yoksa 10 sn bekle, sonra bilgisayar */
async function vHemen(f){
 clean();const son=Date.now()+10000,yazi=skEl('p','bekle','Rakip aranıyor…'),d=skEl('div','don');d.style.backgroundImage=skResim(3);
 let bitti=false;const vaz=skEl('button','kur','Vazgeç');vaz.onclick=()=>{bitti=true;skIptal();clean();vsMatch()};
 const alt=skEl('p','','Bulunamazsa bilgisayar gelir');vEkran(skEl('div','card',d,yazi,alt,vaz));
 const ekran=box&&box.lastChild;
 const bot=()=>{if(bitti||!box||box.lastChild!==ekran)return;bitti=true;skIptal();close();vBot(Math.floor(Math.random()*50))};
 timer=setInterval(()=>{const sn=Math.max(0,Math.ceil((son-Date.now())/1000));yazi.textContent=`Rakip aranıyor… ${sn}`;if(!sn)bot()},200);
 try{if(!f||!f.uid())return;
  const q=await f.get('vidaq');if(bitti)return;
  if(q&&q.uid!==f.uid()&&f.now()-q.at<10000){const r=await f.get('rooms/'+q.code);
   if(!bitti&&r&&r.tur==='vida'&&!r.guest){bitti=true;clearInterval(timer);await f.set('vidaq',null);return await vKatil(f,q.code,alt)}}
  if(bitti)return;
  const kod=String(10000+Math.floor(Math.random()*90000));
  await f.set('rooms/'+kod,{host:f.uid(),hostName:st.n,tur:'vida',lvl:Math.floor(Math.random()*Math.min(VDN,50))});
  if(bitti)return;sekerSira={f,kod};await f.set('vidaq',{code:kod,at:f.now(),uid:f.uid()});
  if(bitti)return;clearInterval(timer);
  vBekle(f,kod,yazi,Math.max(1,Math.ceil((son-Date.now())/1000)));
  /* aynı anda arayanlar ayrı oda kurabiliyor: beklerken sırayı tekrar kontrol et */
  let bakiyor=false;const ara=setInterval(async()=>{if(!sekerSira||sekerSira.kod!==kod)return clearInterval(ara);if(bakiyor)return;bakiyor=true;
   try{const q=await f.get('vidaq');if(q&&q.uid!==f.uid()&&f.now()-q.at<10000){const r=await f.get('rooms/'+q.code),benim=await f.get('rooms/'+kod);
     if(sekerSira&&sekerSira.kod===kod&&!(benim&&benim.guest)&&r&&r.tur==='vida'&&!r.guest){clearInterval(ara);sekerSira=null;clean();
      await f.set(`rooms/${kod}/guest`,f.uid());await f.set('vidaq',null);await vKatil(f,q.code,alt)}}}catch(e){console.error(e)}bakiyor=false},1200);
  stops.push(()=>clearInterval(ara));
 }catch(e){console.error(e)/* kuyruk kapalıysa süre dolunca bilgisayar gelir */}
}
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
function vBekle(f,kod,sayac,sure=30){
 clean();let oda;const son=Date.now()+sure*1000;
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
   sekerSira=null;f.set('vidaq',null).catch(()=>{});
   close();return vBot(Math.floor(Math.random()*50));
  }
  if(!oda||!oda.start)return;
  const kalan=Math.ceil((oda.start-f.now())/1000);
  if(kalan>0)return goster(E('h1',String(kalan),'font-size:72px;color:#fff;-webkit-text-fill-color:#fff'),E('p','Hazır ol!'));
  const ev=oda.host===f.uid(),rakip=ev?oda.guest:oda.host,ad=ev?oda.guestName||'Rakip':oda.hostName,lvl=oda.lvl;
  sekerSira=null;close();vBasla(f,kod,rakip,ad,lvl);
 },200);
}
function vBasla(f,kod,rakip,ad,lvl){
 const o=vsBas(ad,Number(kod));
 const m=mac={f,kod,oyun:o};
 o.skorDegisti=()=>vsGec(o,no=>f.set(`rooms/${kod}/ans/${f.uid()}/${no}`,1).catch(fail));
 o.sureBitti=()=>pes(m);
 m.stop=f.on(`rooms/${kod}/ans/${rakip}`,a=>{
  if(mac!==m||V!==m.oyun||V.state!=='play')return;
  V.vs.done=Object.keys(a||{}).filter(k=>k!=='x').length;
  if(V.vs.done>=V.vs.total){V.state='lose';V.msg=ad+' hedefe önce ulaştı!';pes(m)}
  else if(a&&a.x!==undefined){V.state='win';coins+=1000;save();V.msg=ad+' süresini doldurdu ya da bıraktı. +1.000 jeton'}
  draw()});
 const sohbetKapat=macSohbet(f,kod,rakip,ad),dinle=m.stop;m.stop=()=>{dinle&&dinle();sohbetKapat()};
 m.t=setInterval(()=>{if(tab!=='vida'||V!==m.oyun){if(m.oyun.state==='play')pes(m);bitir()}},500);
}
function vBot(lvl){
 const o=vsBas('Bilgisayar',Math.random()*1e9|0);
 o.skorDegisti=()=>vsGec(o);
 const t=setInterval(()=>{if(V!==o||tab!=='vida'||o.state!=='play')return clearInterval(t);
  if(Math.random()<.15)o.vs.done++;
  if(o.vs.done>=o.vs.total){o.state='lose';o.msg='Bilgisayar hedefe önce ulaştı!'}
  if(!o.busy)draw()},2200);
 draw();
}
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
/* yarış sahnesi: vektör/CSS, her çözünürlükte net */
document.head.append(E('style',`.ys{background:radial-gradient(120% 60% at 50% 0,#4527a8,#1b0f4d 55%,#0d0828)!important;color:#fff!important;font:600 16px system-ui}
.ys *{box-sizing:border-box}.ys .w{max-width:480px;margin:0 auto;display:flex;flex-direction:column;gap:14px;min-height:100%;padding:calc(16px + env(safe-area-inset-top)) 16px 20px}
.ys .os{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(92px,1fr))}
.ys .o{background:#ffffff14;border:2px solid var(--r);border-radius:18px;padding:10px 6px;text-align:center;box-shadow:0 0 18px -6px var(--r)}
.ys .av{font-size:30px;line-height:1.3}.ys .ad{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ys .pu{font-size:26px;font-weight:900;color:var(--r)}
.ys .pip{display:flex;gap:4px;justify-content:center}.ys .pip i{width:10px;height:5px;border-radius:3px;background:#ffffff2e}.ys .pip i.d{background:var(--r)}
.ys .ust{display:flex;justify-content:space-between;align-items:center}.ys .sn{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;background:#ffd23f;color:#1b0f4d;font:900 24px system-ui}
.ys .cub{height:8px;border-radius:8px;background:#ffffff22;overflow:hidden}.ys .cub i{display:block;height:100%;background:linear-gradient(90deg,#25d3c4,#ffd23f,#ff5d73);transform-origin:left;animation:ysure 20s linear forwards}@keyframes ysure{to{transform:scaleX(0)}}
.ys .soru{background:#fff;color:#20154f;border-radius:24px;padding:28px 18px;font-size:21px;font-weight:800;line-height:1.35;text-align:center;box-shadow:0 14px 34px #0007}
.ys button{display:flex;align-items:center;gap:12px;width:100%;min-height:60px;padding:10px 14px;border:0;border-radius:18px;background:#ffffff17;color:#fff;font:700 17px system-ui;text-align:left;box-shadow:inset 0 0 0 2px #ffffff26,0 5px 0 #0004}
.ys button b{flex:none;width:36px;height:36px;border-radius:11px;display:grid;place-items:center;background:var(--r);color:#150b3d}
.ys button.dg{background:#12a36b}.ys button.yn{background:#d93a57}.ys button.ana{justify-content:center;background:linear-gradient(90deg,#ffd23f,#ff9f43);color:#20154f}.ys button.gri{justify-content:center;background:none}
.ys .bil{text-align:center;min-height:22px;color:#ffd23f}.ys .dev{text-align:center;font:900 112px system-ui;color:#ffd23f;margin:auto}.ys .kod{font-size:52px;letter-spacing:10px;font-weight:900;text-align:center;background:#ffffff14;border:2px dashed #ffd23f;border-radius:22px;padding:14px 0}.ys .bas{text-align:center;font-size:26px;font-weight:900}`));
const YR=['#25d3c4','#ff5d73','#ffd23f','#a78bfa','#6ee7a0'];
const D=(c,t,...k)=>{const e=E('div',t===0?'0':t);e.className=c;e.append(...k);return e};
const dug=(c,t,fn,h,n)=>{const b=E('button','','',fn);b.className=c;if(h){const x=E('b',h);x.style.setProperty('--r',YR[n]);b.append(x)}b.append(E('span',t));return b};
function sahne(...k){screen();box.style.cssText='position:fixed;inset:0;z-index:1500;overflow:auto';box.className='ys';box.replaceChildren(D('w','',...k))}
const oyuncular=(ids,ad,pts)=>D('os','',...ids.map((u,n)=>{const o=D('o','',D('av',YUZ[n]),D('ad',ad[u]));o.style.setProperty('--r',YR[n]);
 if(pts)o.append(D('pu',pts[u]),D('pip','',...[0,1,2,3,4].map(x=>{const i=E('i');if(x<pts[u])i.className='d';return i})));return o}));
function deste(r){
  const L=Q.filter(q=>level(q)===r+1||(r===4&&level(q)===6));
  return mix(L).map(q=>{const o=mix([q[0],...wrong(q).slice(0,3)]);return{q:q[1],o,a:o.indexOf(q[0])}}).filter(x=>x.o.length===4).slice(0,TUR)}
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
 clean();let oda,son,bitti=false;const ben=f.uid(),secim={};
 stops.push(f.on('rooms/'+kod,r=>{oda=r}));
 timer=setInterval(()=>{
  if(!oda||!oda.p)return;
  const ids=Object.keys(oda.p).sort().slice(0,5);
  if(!ids.includes(ben)){clean();return yg(E('p','Oda dolu.'),exit())}
  if(!oda.start){
   const key=ids.join();if(son===key)return;son=key;
    const bas=dug('ana','Başlat',()=>f.set(`rooms/${kod}/start`,f.now()+4000).catch(fail));
    return sahne(D('bas','Arkadaşlarını çağır'),D('kod',kod),D('bil',`Bu kodu gönder (${ids.length}/5 oyuncu)`),oyuncular(ids,oda.p),
     oda.host!==ben?D('bil','Kurucunun başlatması bekleniyor…'):ids.length>1?bas:D('bil','Başlamak için en az 2 oyuncu gerekli.'),dug('gri','Kapat',close));
  }
  const t=f.now()-oda.start;
  if(t<0){const k='s'+Math.ceil(-t/1000);if(son===k)return;son=k;return sahne(oyuncular(ids,oda.p),D('dev',Math.ceil(-t/1000)),D('bas','Hazır ol!'))}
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
  if(asama==='bitti'){
   if(bitti)return;bitti=true;clean();
   const tepe=Math.max(...Object.values(pts)),ilk=ids.filter(u=>pts[u]===tepe),kazandim=ilk.length===1&&ilk[0]===ben;
   st.g++;if(kazandim){st.w++;coins+=ROOMS[oda.r][1]}save();
   return sahne(D('dev',kazandim?'🏆':ilk.length===1?'🏁':'🤝'),D('bas',kazandim?'Kazandın! +'+ROOMS[oda.r][1]+' jeton':ilk.length===1?oda.p[ilk[0]]+' kazandı':'Berabere'),oyuncular(ids,oda.p,pts),dug('ana','Yeni yarışma',()=>yMenu()),dug('gri','Kapat',close));
  }
  const q=oda.qs[i],benim=cevap(ben,i),kalan=Math.max(0,Math.ceil((i*boy+SURE_Y-t)/1000)),key=[i,asama,kalan,benim,asama==='sonuc'?hizli:''].join();
  if(son===key)return;son=key;
  const cub=D('cub','',E('i'));cub.firstChild.style.animationDelay=-(asama==='soru'?Math.max(0,t-i*boy):SURE_Y)/1000+'s';
  sahne(oyuncular(ids,oda.p,pts),D('ust','',D('','Tur '+(i+1)),D('sn',asama==='soru'?kalan:0)),cub,D('soru',q.q),
   ...q.o.map((o,n)=>dug((asama==='sonuc'||benim>0)&&n===q.a?'dg':benim===0&&secim[i]===n?'yn':'',o,async()=>{
     const gecen=f.now()-oda.start-i*boy;
     if(asama!=='soru'||cevap(ben,i)!==undefined||gecen<0||gecen>=SURE_Y)return;
     secim[i]=n;
     try{await f.set(`rooms/${kod}/ans/${ben}/${i}`,n===q.a?Math.min(200,Math.max(1,Math.ceil(gecen/100))):0)}catch(e){fail(e)}},'ABCD'[n],n)),
   D('bil',asama==='sonuc'?(hizli?oda.p[hizli]+' en hızlı doğru yanıtı verdi.':'Doğru yanıt veren olmadı.'):benim===undefined?'':benim>0?'Doğru! Diğerleri bekleniyor…':'Yanlış. 1 puan gider.'),dug('gri','Kapat',close));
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
 if(q&&q.katla===katla&&f.now()-q.at<30000){const r=await f.get('okey/'+q.code);if(r&&r.host!==f.uid()&&await oKatil(f,q.code,true))return}
 await oKur(f,true,katla)}
function oBekle(f,k,koltuk,hizli){oTemizle();close();let oda,basladi=false,ui=null;const bitis=Date.now()+30000;
 perde((o,y)=>{const baslik=y('h2','',hizli?'RAKİPLER ARANIYOR':'ODA KODU: '+k),sira=y('div','es'),bilgi=y('div','','Masa kuruluyor…'),dugmeler=y('div');
  const koltuklar=[0,1,2,3].map(i=>{const p=y('div','p'),a=y('div','',i?'?':'S'),ad=y('span','',i?'???':'Sen');p.append(a,ad);sira.append(p);if(!i)sira.append(y('em','','VS'));return{a,ad}});
  const vazgec=y('button','','Vazgeç'),basla=y('button','','Başlat');vazgec.onclick=()=>oTemizle();dugmeler.append(basla,' ',vazgec);basla.style.display='none';
  o.append(baslik,sira,bilgi,dugmeler,y('div','fl'));ui={o,y,baslik,bilgi,koltuklar,dugmeler,basla}});
 oDur.push(f.on('okey/'+k,r=>oda=r));
 if(hizli&&koltuk===0){let bakiyor=false;const ara=setInterval(async()=>{if(bakiyor||basladi||!oda||!oda.p||Object.values(oda.p).filter(Boolean).length>1)return;bakiyor=true;
   try{const q=await f.get('okeyq');if(q&&q.code!==k&&q.katla===oda.katla&&f.now()-q.at<30000){const r=await f.get('okey/'+q.code);
     if(!basladi&&r&&r.host!==f.uid()){basladi=true;if(!await oKatil(f,q.code,true))basladi=false}}}catch(e){basladi=false;console.error(e)}bakiyor=false},1500);
  oDur.push(()=>clearInterval(ara))}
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
 kat.append(fr,E('button','✕','',()=>{oTemizle();kat.remove()}));document.body.append(kat);
 okeySohbet(f,k,p,kat)}
/* 101 Okey masa sohbeti: yalnızca masada başka gerçek oyuncu varsa */
function okeySohbet(f,k,p,kat){
 const digerleri=p.filter(x=>x&&x.uid!==f.uid());if(!digerleri.length)return;
 let izle,yon;
 const kapat=macSohbet(f,k,null,'Masa sohbeti',{yol:`okey/${k}/chat`,adlar:Object.fromEntries(digerleri.map(x=>[x.uid,x.name])),
  kur:(kutu,panel,liste)=>{
   /* dikey tutulan telefonda masa gibi 90° döner */
   const dik=matchMedia('(orientation:portrait)');
   yon=()=>{const d=dik.matches;
    Object.assign(kutu.style,{bottom:'auto',right:d?'auto':'60px',left:d?'100vw':'auto',top:d?'0':'4px',width:d?'100vh':'auto',transformOrigin:'0 0',transform:d?'rotate(90deg)':'none',flexDirection:'column-reverse',paddingRight:d?'60px':'0',boxSizing:'border-box',pointerEvents:'none',zIndex:2147483000});
    [...kutu.children].forEach(c=>c.style.pointerEvents='auto');
    panel.style.maxHeight=d?'calc(100vw - 60px)':'calc(100vh - 60px)';liste.style.height='90px';
    const hazir=panel.children[2];Object.assign(hazir.style,{flexWrap:'nowrap',overflowX:'auto'});[...hazir.children].forEach(b=>b.style.flex='none')};
   yon();dik.addEventListener('change',yon);
   const ac=kutu.lastChild;Object.assign(ac.style,{width:'38px',height:'38px',fontSize:'17px'});
   izle=setInterval(()=>{if(!kat.isConnected)return bitir();kutu.style.display=kat.style.display==='none'?'none':'flex'},300);
   oDur.push(()=>dik.removeEventListener('change',yon))}});
 const bitir=()=>{clearInterval(izle);kapat()};
 oDur.push(bitir)}
const cizOkey=draw;
draw=function(){cizOkey();const b=document.querySelector('#view .o101');
 if(!b||b.dataset.online||!me||me==='misafir')return;const tek=b.onclick;b.dataset.online=1;b.onclick=()=>oMenu(tek)};
/* Ortak sıralama: Para Merdiveni, Çengel Bulmaca, Papi Vida */
const LIG=[['pm','💰 Para Merdiveni',()=>st.pm||0,v=>v.toLocaleString('tr-TR')+' ödül'],['cw','📰 Çengel Bulmaca',()=>Object.keys(st.cwok||{}).length,v=>v+' bulmaca'],['vida','🍬 SugarCash',()=>st.vd||0,v=>v+'. seviye']];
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

/* Vida ve Vida 2: atölye teması */
document.head.appendChild(document.createElement('style')).textContent=`
html body.vdbg #view div.vd-board.vd-board{border:10px solid #2b1a12!important;border-radius:16px!important;background:radial-gradient(circle,#0c2a2a 0 3px,#0000 4px) 0 0/28px 28px,linear-gradient(160deg,#2f6b66,#184440)!important;box-shadow:0 0 0 3px #c99a4b,0 16px 28px #0008!important}
body.vdbg .vd-plate{border-radius:10px!important;opacity:.96;border:2px solid #3a2113!important;background-image:repeating-radial-gradient(ellipse 160% 38% at 12% 55%,#0000 0 6px,#4a25101f 7px 9px,#0000 10px 15px),linear-gradient(170deg,#fff5,#fff0 40%,#0003)!important;box-shadow:inset 0 2px 0 #fff7,inset 0 -6px 0 #0004,0 7px 10px #0007!important}
body.vdbg .vd-board button.vd-screw,body.vdbg .vd-head{border:0!important;border-radius:50%!important;background-image:radial-gradient(circle at 34% 24%,#fffc,#fff0 38%),radial-gradient(circle,#0000 58%,#0006 72%)!important;box-shadow:0 0 0 2px #f1d08a,0 0 0 4px #6b4a1d,0 6px 8px 3px #0008!important}
body.vdbg .vd-board button.vd-screw::before,body.vdbg .vd-head::before{content:""!important;position:absolute!important;left:27%!important;top:27%!important;right:auto!important;width:46%!important;height:46%!important;border-radius:0!important;background:#1d120ccc!important;clip-path:polygon(25% 4%,75% 4%,100% 50%,75% 96%,25% 96%,0 50%);transform:rotate(var(--r,0deg))!important;box-shadow:none!important}
body.vdbg .vd-board button.vd-screw::after,body.vdbg .vd-head::after{display:none!important}
body.vdbg .vd-board button.vd-screw.under{opacity:.4}`;

/* 101 Okey: geniş Papi101 masası; açılan tüm perler sığacak şekilde küçülür */
setTimeout(()=>{const k=document.getElementById('okey101');if(!k)return;
const css=`html body #top canvas,html body #melds{display:none!important}html body #top::after{display:none}
html body #stage::before{content:'';position:absolute;inset:24px 60px 2px;border:0;border-radius:24px;background:radial-gradient(ellipse at 50% 30%,#17706a,#083536);box-shadow:none}
html body #stage::after{content:'PAPİ101';position:absolute;left:68px;right:136px;top:46%;text-align:center;font:italic 900 40px system-ui;color:#ffe2a8;opacity:.18;pointer-events:none}
html body #sutun{position:absolute!important;left:70px!important;right:138px;top:34px!important;bottom:12px;width:auto!important;max-height:none!important;display:grid;grid-template:1fr 1fr/1fr 1fr;gap:4px;background:none;border:0;box-shadow:none;padding:0;z-index:2}
html body #sutun>div{min-width:0;min-height:0;overflow:hidden;border:1px dashed #fff3;border-radius:6px;padding:2px 3px;font-size:9px}
html body #sutun .pl{gap:2px 5px;margin:1px 0}html body #sutun span{gap:1px;flex-wrap:wrap}
html body #sutun .t{width:var(--w,20px);height:calc(var(--w,20px)*1.4);font-size:calc(var(--w,20px)*.62);box-shadow:0 1px 0 #a8915a}
html body #mid>div{width:52px!important;height:auto!important;transform:none!important;right:auto!important;bottom:auto!important}
html body #mid>div .spot{width:36px!important;height:46px!important;min-width:36px!important;min-height:46px!important}
html body #mid>.w-d2{left:4px!important;top:30px!important}html body #mid>.w-d3{left:4px!important;top:calc(100% - 78px)!important}
html body #mid>.w-d1{left:calc(100% - 56px)!important;top:30px!important}html body #mid>.w-d0{left:calc(100% - 56px)!important;top:calc(100% - 78px)!important}
html body #mid>.w-ind{left:calc(100% - 128px)!important;top:36px!important}html body #mid>.w-pile{left:calc(100% - 128px)!important;top:calc(100% - 86px)!important}
html body #msg{position:absolute;left:70px;right:138px;bottom:0;z-index:3;font-size:10px}
/* modern tasarım: krem ıstaka, sade masa, çift alanı ayrı */
html body{background:#0a0f1a!important}
html body #stage::before{background:radial-gradient(ellipse at 50% 40%,#12706a,#0a4245 55%,#072a33);border:1px solid #7ff0d833!important}
html body #sutun{display:flex!important;gap:4px}
html body #sutun .sol,html body #sutun .sag{display:flex;flex-direction:column;gap:3px;min-width:0;min-height:0;overflow:hidden}
html body #sutun .sol{flex:3}html body #sutun .sag{flex:1;border-left:1px solid #fff3;padding-left:4px}
html body #sutun .sol>div,html body #sutun .sag>div{flex:1;min-height:0;overflow:hidden;font-size:9px;color:#d5fff4}
html body #sutun .pl{display:flex;flex-wrap:wrap;align-content:flex-start;gap:3px 7px}
html body #sutun span{display:flex;gap:1px;flex-wrap:nowrap}
html body #sutun .t{margin:0;flex:none;border-radius:3px;background:#fffaea}
html body #rack{background:repeating-linear-gradient(2deg,#0000 0 7px,#c9a46a14 8px 9px,#0000 10px 17px),linear-gradient(#f6e8c9,#eedcb4)!important;border-inline:12px solid #7a4a2b!important;box-shadow:inset 0 2px 0 #fff9,0 5px 0 #c7a873!important}
html body #rack .s{border-bottom:5px solid #dcc08a!important;box-shadow:0 3px 3px #7a542a44!important}
html body #rack .t{background:linear-gradient(#fffdf0,#fbf3da)!important;box-shadow:0 2px 0 #c9b98f,0 3px 5px #0005!important}
html body #rack .t.isl{background:#e9dcb8!important}
html body #bar button{background:linear-gradient(#222b3d,#131927);border:1px solid #ffffff2a;color:#eef4fa}
html body #bar #bo:not(:disabled){background:linear-gradient(#ffdf8a,#f0b429);color:#1b1400}
html body #sutun{top:46px!important;right:182px!important}
html body #mid .spot .t{visibility:visible!important;width:30px;height:42px;font-size:17px;margin:auto}
html body #mid>.w-pile,html body #mid>.w-ind{font-size:10px;color:#fff}
html body #mid>.w-d1,html body #mid>.w-d2{top:46px!important}
html body #mid>.w-pile>div:last-child,html body #mid>.w-ind>div:last-child{display:block!important}
/* fotoğraftaki gibi kayın ıstaka, koyu ceviz başlıklar */
html body #rack{position:relative;box-sizing:border-box;height:114px;margin:1px 8px 11px!important;padding:4px 24px 6px!important;gap:8px 0!important;grid-template-columns:repeat(14,minmax(0,46px))!important;grid-template-rows:48px 48px!important;justify-content:center;align-content:start;border:0!important;border-radius:5px!important;
background:linear-gradient(#0000 50px,#7a461f55 52px,#f8d3a0 52px,#eab878 55px,#b9783f 55px,#b9783f 58px,#5a2f1155 60px,#0000 65px,#0000 106px,#7a461f55 108px,#f8d3a0 108px,#e5ae6c 111px,#a96a35 111px),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='140'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.012 .22' numOctaves='4' seed='7'/%3E%3CfeColorMatrix values='0 0 0 0 .45 0 0 0 0 .22 0 0 0 0 .07 1.4 0 0 0 -.5'/%3E%3C/filter%3E%3Crect width='600' height='140' filter='url(%23f)'/%3E%3C/svg%3E"),linear-gradient(#c98f55,#e3ab6e 45%,#d39a5e 60%,#e0a96c)!important;
box-shadow:inset 0 2px 0 #fbdcae,inset 0 5px 7px #7a461f44,0 3px 0 #8a5426,0 8px 10px #000b!important}
html body #rack::before,html body #rack::after{content:'';position:absolute;top:-3px;bottom:-3px;width:18px;border-radius:4px;background:radial-gradient(circle,#5a5550 0 1px,#e8e2d8 1.5px 3px,#7a6f62 3.5px 4px,#0000 4.5px) center 14px/100% 12px no-repeat,radial-gradient(circle,#5a5550 0 1px,#e8e2d8 1.5px 3px,#7a6f62 3.5px 4px,#0000 4.5px) center calc(100% - 14px)/100% 12px no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='140'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.012 .22' numOctaves='4' seed='7'/%3E%3CfeColorMatrix values='0 0 0 0 .45 0 0 0 0 .22 0 0 0 0 .07 1.4 0 0 0 -.5'/%3E%3C/filter%3E%3Crect width='600' height='140' filter='url(%23f)'/%3E%3C/svg%3E"),linear-gradient(90deg,#3b1d0e,#7a4426 40%,#5c2f18 70%,#2e160a);box-shadow:inset 0 1px 1px #fff5,0 3px 5px #0009}
html body #rack::before{left:0}html body #rack::after{right:0}
html body #rack .s{height:48px!important;border:0!important;box-shadow:none!important}
html body #rack .t{height:48px!important;border-radius:4px;box-shadow:inset 0 1px 0 #fff,0 2px 0 #cdbb8e,1px 4px 5px #3a1c0877!important}
html body #rack .t::after{background:none!important;box-shadow:none!important}

/* Efe sol ortada, Ayşe sağ ortada */
html body #names{position:absolute;inset:0!important;pointer-events:none}
html body #names #n2{position:absolute;left:50%;top:4px;transform:translateX(-50%)}
html body #names #n3,html body #names #n1{position:absolute;top:47%;transform:translateY(-50%);width:54px;padding:6px 2px;border-radius:14px;font-size:10px;line-height:1.35}
html body #names #n3{left:3px}html body #names #n1{right:3px}

/* ıstaka yalnızca 14 taşlık genişlikte */
html body #rack{width:min(692px,calc(100% - 16px))!important;justify-self:center;margin:1px auto 11px!important}

/* düğmeler ıstakanın iki yanında, masa bilgisi, belirgin taş yerleri */
html body main{grid-template-columns:1fr!important;position:relative}
html body #rack{width:min(692px,calc(100% - 184px))!important}
html body #bar{grid-area:auto!important;position:absolute!important;left:0;right:0;bottom:11px;height:114px;padding:0!important;display:block!important;pointer-events:none;z-index:4}
html body #bar button{position:absolute;pointer-events:auto;width:min(122px,calc((100% - 692px)/2 - 14px));min-width:82px;height:34px!important;border-radius:17px!important;font-size:12px!important;box-shadow:0 4px 10px #0008,inset 0 1px 0 #ffffff22}
html body #bar #bs,html body #bar #bp,html body #bar #bg{left:8px}
html body #bar #bo,html body #bar #bi,html body #bar #bk{right:8px}
html body #bar #bs,html body #bar #bo{top:0}
html body #bar #bp,html body #bar #bi{top:40px}
html body #bar #bg,html body #bar #bk{top:80px}
#masabilgi{position:absolute;z-index:5;left:6px;top:4px;display:flex;gap:6px;pointer-events:none;font:800 11px system-ui}
#masabilgi b{padding:7px 11px;border-radius:20px;background:linear-gradient(#222b3d,#131927);border:1px solid #f0b42988;color:#ffe29a}
html body #mid>.w-d1,html body #mid>.w-d2,html body #mid>.w-d3{font:700 9px system-ui;color:#cfe}
html body #mid>.w-d1>div,html body #mid>.w-d2>div,html body #mid>.w-d3>div{display:block!important;text-align:center}
html body #mid>.w-d1 .spot,html body #mid>.w-d2 .spot,html body #mid>.w-d3 .spot{width:40px!important;height:50px!important;min-width:40px!important;min-height:50px!important;border:1.5px dashed #f0b429aa!important;border-radius:10px!important;background:#0006!important}
html body #mid>.w-d1,html body #mid>.w-d2{top:48px!important}

`;
const js=()=>{const s=document.getElementById('sutun');let mo;
window.diz=null;window.uzan=null;
/* İşle: seçili taşı, seçim yoksa işlenebilen tüm taşları işler */
const isle=(ts,hedef)=>{let n=0;for(const t of ts)if((hedef?[hedef]:G.melds).some(x=>push(0,t,x)))n++;if(n){G.sel=null;clack()}return n};
$('bi').onclick=()=>{if(G.over)return;const sec=G.slot[G.sel];
 if(G.turn)G.msg='Sıra sende değil.';else if(!G.drawn)G.msg='Önce taş çek.';else if(!G.open[0])G.msg='İşlemek için önce el açmalısın.';
 else if(!isle(sec?[sec]:[...G.hand[0]]))G.msg=sec?'Bu taş işlenemiyor.':'İşlenecek taş yok.';else G.msg='Taş işlendi.';draw()};
/* masadaki pere sürükleyip bırakma ve yandan alınan taşı geri sürükleme */
let tut=null;addEventListener('pointerdown',e=>{const q=e.target.closest('.s');tut=q&&G.slot[+q.dataset.i]?{t:G.slot[+q.dataset.i],x:e.clientX,y:e.clientY}:null},true);
addEventListener('pointerup',e=>{const d=tut;tut=null;if(!d||Math.hypot(e.clientX-d.x,e.clientY-d.y)<8||G.turn||!G.drawn||G.over)return;
 const o=document.elementFromPoint(e.clientX,e.clientY);if(!o)return;
 if(o.closest('.w-d3')){if(d.t===G.took)$('bg').click();return}
 const per=o.closest('#sutun .pl>span');if(!o.closest('#sutun'))return;
 let hedef;if(per){const k=[...per.children].length,ilk=per.textContent;hedef=G.melds.find(x=>x.m.length===k&&x.m.map(q=>tile(q).textContent).join('')===ilk&&x.m.every((q,i)=>tile(q).className===per.children[i].className))}
 if(isle([d.t],hedef))draw();else{G.msg=G.open[0]?'Bu taş işlenemiyor.':'İşlemek için önce el açmalısın.';draw()}},true);

/* takılı kalan taş: ikinci parmak yok sayılır, sahipsiz kopyalar silinir */
const sil=()=>document.querySelectorAll('body>.t').forEach(x=>x.remove());
addEventListener('pointerdown',e=>{if(!e.isPrimary)return e.stopImmediatePropagation();sil()},true);
addEventListener('pointerup',e=>{if(!e.isPrimary)e.stopImmediatePropagation()},true);
addEventListener('pointerup',()=>document.querySelectorAll('body>.ghost').forEach(x=>x.remove()));
addEventListener('pointercancel',sil);document.addEventListener('visibilitychange',sil);
new MutationObserver(l=>l.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1&&n.classList.contains('t')&&!n.classList.contains('ghost'))setTimeout(()=>n.remove(),700)}))).observe(document.body,{childList:true});
/* el açma: perler oyuncunun ıstakaya dizdiği gibi açılır (boşluk ve sıra sonu perleri ayırır) */
const perler=()=>{const S=[];let m=[];G.slot.forEach((t,i)=>{if(i===14||!t){if(m.length)S.push(m);m=[]}if(t)m.push(t)});if(m.length)S.push(m);return S};
const seriPer=S=>S.filter(m=>m.length>=3&&points(m)>0);
const dizili=m=>{const r=m.map((t,i)=>isJ(t)?null:val(t)[1]-i).filter(x=>x!==null);return r.length&&r.every(x=>x===r[0])&&r[0]>=1&&r[0]+m.length<=14?m:sirala(m)};
const layBot=lay;lay=p=>{if(p)return layBot(p);const S=perler(),first=!G.open[0],seri=seriPer(S),cf=S.filter(m=>m.length===2&&(isJ(m[0])||isJ(m[1])||''+val(m[0])===''+val(m[1])));let g;
 if(G.open[0]!==2&&seri.length&&(!first||seri.reduce((a,m)=>a+points(m),0)>=G.esik)){g=seri;G.open[0]=1}else if(G.open[0]!==1&&cf.length>=(first?5:1)){g=cf;G.open[0]=2}else return false;
 for(const m of g){if(G.hand[0].length-m.length<1)break;G.melds.push({m:dizili(m),p:0,pair:m.length===2});if(m.length===2)G.cift[0]++;else G.sayi[0]+=points(m);remove(0,m)}
 if(first)G.ilk[0]=G.open[0]===2?G.cift[0]+' çift':G.sayi[0];if(first&&KATLA&&G.open[0]===1)G.esik=Math.max(G.esik,G.sayi[0]+1);return true};
$('bo').onclick=()=>{if(G.turn||!G.drawn||G.over)return;const top=seriPer(perler()).reduce((a,m)=>a+points(m),0);if(lay(0)){clack();G.msg='Açtın. Şimdi bir taş at.'}else G.msg='Dizdiğin perler '+top+' puan. Açmak için '+G.esik+' puan ya da 5 çift gerek.';draw()};
/* sürüklerken tek taş görünür; sahipsiz kopya kalmaz */
document.head.append(Object.assign(document.createElement('style'),{textContent:'#rack,.t{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-user-drag:none}.suruklenen{opacity:0!important}'}));
const temizle=()=>{document.querySelectorAll('body>.ghost').forEach(x=>x.remove());document.querySelectorAll('.suruklenen').forEach(x=>x.classList.remove('suruklenen'))};
const birak=()=>{temizle();D=null};
addEventListener('pointerdown',temizle,true);
addEventListener('pointermove',e=>{if(!D||!D.g)return;if(e.pointerType==='mouse'&&!e.buttons)return birak();const k=D.i!==undefined?$('rack').children[D.i]:$(D.src?'d3':'pile'),t=k&&k.querySelector('.t');t&&t.classList.add('suruklenen')});
addEventListener('pointerup',temizle);addEventListener('pointercancel',birak);addEventListener('blur',birak);document.addEventListener('visibilitychange',birak);
/* açık, ferah tema (ıstakaya dokunmaz) */
document.head.append(Object.assign(document.createElement('style'),{textContent:`html:root body{background:radial-gradient(circle at 15% 10%,#fff 0,#fff0 35%),linear-gradient(160deg,#fdf6ec,#e3f1f4 55%,#f6e9f0)!important;color:#27424a}
html:root body #stage::before{border:9px solid transparent!important;border-radius:28px!important;background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%2744%27%20height%3D%2744%27%20viewBox%3D%270%200%2044%2044%27%3E%3Cg%20fill%3D%27none%27%20stroke%3D%27%23b8863b%27%20stroke-width%3D%271.6%27%20stroke-linecap%3D%27round%27%3E%3Cpath%20d%3D%27M3%2040V12Q3%203%2012%203H40%27/%3E%3Cpath%20d%3D%27M9%2030V15Q9%209%2015%209H30%27/%3E%3Cpath%20d%3D%27M14%2014q10%200%2010%2010q-10%200-10-10z%27/%3E%3C/g%3E%3Ccircle%20cx%3D%2735%27%20cy%3D%279%27%20r%3D%272%27%20fill%3D%27%23b8863b%27/%3E%3C/svg%3E") 4px 4px no-repeat padding-box,url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%2744%27%20height%3D%2744%27%20viewBox%3D%270%200%2044%2044%27%3E%3Cg%20transform%3D%27matrix(-1%200%200%201%2044%200)%27%20fill%3D%27none%27%20stroke%3D%27%23b8863b%27%20stroke-width%3D%271.6%27%20stroke-linecap%3D%27round%27%3E%3Cpath%20d%3D%27M3%2040V12Q3%203%2012%203H40%27/%3E%3Cpath%20d%3D%27M9%2030V15Q9%209%2015%209H30%27/%3E%3Cpath%20d%3D%27M14%2014q10%200%2010%2010q-10%200-10-10z%27/%3E%3C/g%3E%3Ccircle%20transform%3D%27matrix(-1%200%200%201%2044%200)%27%20cx%3D%2735%27%20cy%3D%279%27%20r%3D%272%27%20fill%3D%27%23b8863b%27/%3E%3C/svg%3E") calc(100% - 4px) 4px no-repeat padding-box,url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%2744%27%20height%3D%2744%27%20viewBox%3D%270%200%2044%2044%27%3E%3Cg%20transform%3D%27matrix(1%200%200%20-1%200%2044)%27%20fill%3D%27none%27%20stroke%3D%27%23b8863b%27%20stroke-width%3D%271.6%27%20stroke-linecap%3D%27round%27%3E%3Cpath%20d%3D%27M3%2040V12Q3%203%2012%203H40%27/%3E%3Cpath%20d%3D%27M9%2030V15Q9%209%2015%209H30%27/%3E%3Cpath%20d%3D%27M14%2014q10%200%2010%2010q-10%200-10-10z%27/%3E%3C/g%3E%3Ccircle%20transform%3D%27matrix(1%200%200%20-1%200%2044)%27%20cx%3D%2735%27%20cy%3D%279%27%20r%3D%272%27%20fill%3D%27%23b8863b%27/%3E%3C/svg%3E") 4px calc(100% - 4px) no-repeat padding-box,url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%2744%27%20height%3D%2744%27%20viewBox%3D%270%200%2044%2044%27%3E%3Cg%20transform%3D%27matrix(-1%200%200%20-1%2044%2044)%27%20fill%3D%27none%27%20stroke%3D%27%23b8863b%27%20stroke-width%3D%271.6%27%20stroke-linecap%3D%27round%27%3E%3Cpath%20d%3D%27M3%2040V12Q3%203%2012%203H40%27/%3E%3Cpath%20d%3D%27M9%2030V15Q9%209%2015%209H30%27/%3E%3Cpath%20d%3D%27M14%2014q10%200%2010%2010q-10%200-10-10z%27/%3E%3C/g%3E%3Ccircle%20transform%3D%27matrix(-1%200%200%20-1%2044%2044)%27%20cx%3D%2735%27%20cy%3D%279%27%20r%3D%272%27%20fill%3D%27%23b8863b%27/%3E%3C/svg%3E") calc(100% - 4px) calc(100% - 4px) no-repeat padding-box,url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%27200%27%20height%3D%27200%27%20viewBox%3D%270%200%20200%20200%27%3E%3Cg%20fill%3D%27none%27%20stroke%3D%27%23b8863b%27%20stroke-width%3D%271.2%27%3E%3Cpath%20d%3D%27M100%20100Q88%2062%20100%2034Q112%2062%20100%20100Z%27%20transform%3D%27rotate%280%20100%20100%29%27/%3E%3Cpath%20d%3D%27M100%20100Q88%2062%20100%2034Q112%2062%20100%20100Z%27%20transform%3D%27rotate%2830%20100%20100%29%27/%3E%3Cpath%20d%3D%27M100%20100Q88%2062%20100%2034Q112%2062%20100%20100Z%27%20transform%3D%27rotate%2860%20100%20100%29%27/%3E%3Cpath%20d%3D%27M100%20100Q88%2062%20100%2034Q112%2062%20100%20100Z%27%20transform%3D%27rotate%2890%20100%20100%29%27/%3E%3Cpath%20d%3D%27M100%20100Q88%2062%20100%2034Q112%2062%20100%20100Z%27%20transform%3D%27rotate%28120%20100%20100%29%27/%3E%3Cpath%20d%3D%27M100%20100Q88%2062%20100%2034Q112%2062%20100%20100Z%27%20transform%3D%27rotate%28150%20100%20100%29%27/%3E%3Cpath%20d%3D%27M100%20100Q88%2062%20100%2034Q112%2062%20100%20100Z%27%20transform%3D%27rotate%28180%20100%20100%29%27/%3E%3Cpath%20d%3D%27M100%20100Q88%2062%20100%2034Q112%2062%20100%20100Z%27%20transform%3D%27rotate%28210%20100%20100%29%27/%3E%3Cpath%20d%3D%27M100%20100Q88%2062%20100%2034Q112%2062%20100%20100Z%27%20transform%3D%27rotate%28240%20100%20100%29%27/%3E%3Cpath%20d%3D%27M100%20100Q88%2062%20100%2034Q112%2062%20100%20100Z%27%20transform%3D%27rotate%28270%20100%20100%29%27/%3E%3Cpath%20d%3D%27M100%20100Q88%2062%20100%2034Q112%2062%20100%20100Z%27%20transform%3D%27rotate%28300%20100%20100%29%27/%3E%3Cpath%20d%3D%27M100%20100Q88%2062%20100%2034Q112%2062%20100%20100Z%27%20transform%3D%27rotate%28330%20100%20100%29%27/%3E%3Ccircle%20cx%3D%27100%27%20cy%3D%27100%27%20r%3D%2772%27/%3E%3Ccircle%20cx%3D%27100%27%20cy%3D%27100%27%20r%3D%2780%27%20stroke-dasharray%3D%272%205%27/%3E%3Ccircle%20cx%3D%27100%27%20cy%3D%27100%27%20r%3D%2794%27/%3E%3Ccircle%20cx%3D%27100%27%20cy%3D%27100%27%20r%3D%2797%27%20stroke-width%3D%27.6%27/%3E%3C/g%3E%3C/svg%3E") center/auto 82% no-repeat padding-box,url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%2748%27%20height%3D%2748%27%20viewBox%3D%270%200%2048%2048%27%3E%3Cg%20fill%3D%27none%27%20stroke%3D%27%232f8f83%27%20stroke-opacity%3D%27.16%27%3E%3Cpath%20d%3D%27M24%202Q30%2018%2046%2024Q30%2030%2024%2046Q18%2030%202%2024Q18%2018%2024%202Z%27/%3E%3Ccircle%20cx%3D%2724%27%20cy%3D%2724%27%20r%3D%275%27/%3E%3Ccircle%20cx%3D%270%27%20cy%3D%270%27%20r%3D%277%27/%3E%3Ccircle%20cx%3D%2748%27%20cy%3D%2748%27%20r%3D%277%27/%3E%3Ccircle%20cx%3D%2748%27%20cy%3D%270%27%20r%3D%277%27/%3E%3Ccircle%20cx%3D%270%27%20cy%3D%2748%27%20r%3D%277%27/%3E%3C/g%3E%3C/svg%3E") padding-box,radial-gradient(ellipse at 50% 30%,#f2fffb,#c4e9df 70%,#a9dacd) padding-box,repeating-linear-gradient(92deg,#a8742f22 0 2px,#fff0 2px 7px,#ffffff45 7px 9px,#fff0 9px 15px) border-box,linear-gradient(135deg,#f3dcae,#d3a865 30%,#f7e6c2 55%,#c99a58 80%,#ecd09c) border-box!important;box-shadow:0 10px 24px #6b4f2a38,0 2px 4px #6b4f2a30,inset 0 0 0 2px #fff,inset 0 0 0 4px #d6b271,inset 0 6px 18px #1f6f6238!important}
html:root body #stage::after{color:#8a5f1f!important;opacity:.22!important;text-shadow:0 1px 0 #fff}
html:root body #sutun>div{border:1px solid #ffffffd0!important;border-radius:12px!important;background:#ffffff70!important;box-shadow:0 2px 6px #2f6f6322,inset 0 0 0 1px #b8863b30;color:#27424a!important}
html:root body #sutun b{color:#27424a!important;text-shadow:none!important}
html:root body #names b,html:root body #masabilgi b{background:linear-gradient(#fff,#f3ead9)!important;color:#5a421c!important;-webkit-text-fill-color:#5a421c;border:1px solid #d9b77a!important;box-shadow:0 3px 8px #6b4f2a30,inset 0 1px 0 #fff!important;text-shadow:none!important}
html:root body #names b.on{background:linear-gradient(#ffe9a8,#ffcf5c)!important;box-shadow:0 0 0 3px #ffcf5c66,0 3px 10px #b9801f55!important}
html:root body #names small{color:#1f7a6c!important;-webkit-text-fill-color:#1f7a6c}
html:root body #mid>div,html:root body #mid>div>div{color:#27424a!important;text-shadow:0 1px 0 #fff!important}
html:root body #mid>div .spot{background:linear-gradient(160deg,#fff,#e9f6f3)!important;border:1.5px solid #cfa960!important;border-radius:10px!important;box-shadow:inset 0 0 0 3px #fff,inset 0 0 0 4px #cfa96055,0 4px 10px #2f6f6335!important}
html:root body #msg{color:#27424a!important;text-shadow:0 1px 0 #fff!important;font-weight:700}
html:root body #bar button{background:linear-gradient(#fff,#ece3d2)!important;color:#3d3220!important;-webkit-text-fill-color:#3d3220;border:1px solid #d3b174!important;box-shadow:0 3px 0 #c9a566,0 6px 12px #6b4f2a2e,inset 0 1px 0 #fff!important;text-shadow:none!important}
html:root body #bar #bo{background:linear-gradient(#7fe0c6,#2fb596)!important;color:#06392d!important;-webkit-text-fill-color:#06392d;border-color:#249579!important}
html:root body #bar button:disabled{opacity:.55}
html:root body #mid>div.w-d0,html:root body #mid>div.w-pile,html:root body #mid>div.w-d3{background:#ffffffb0!important;border-radius:12px!important}`}));
/* taş sesi: kısa vuruş + kemik ve ahşap tınısı */
let ses;clack=()=>{try{ses=ses||new AudioContext();ses.resume();const t=ses.currentTime,k=.96+Math.random()*.08,out=ses.createDynamicsCompressor();out.connect(ses.destination);
 const n=ses.sampleRate*.025|0,buf=ses.createBuffer(1,n,ses.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(n*.12));
 const src=ses.createBufferSource(),f=ses.createBiquadFilter(),g=ses.createGain();src.buffer=buf;f.type='highpass';f.frequency.value=1800;g.gain.value=.35;src.connect(f).connect(g).connect(out);src.start(t);
 for(const[hz,v,sn]of[[2150,.22,.035],[1180,.3,.055],[520,.35,.08],[190,.4,.09]]){const o=ses.createOscillator(),h=ses.createGain();o.frequency.value=hz*k;h.gain.setValueAtTime(0,t);h.gain.linearRampToValueAtTime(v,t+.002);h.gain.exponentialRampToValueAtTime(.001,t+sn);o.connect(h).connect(out);o.start(t);o.stop(t+sn+.01)}}catch(e){console.error(e)}};
/* çekilen taş tek kez görünür: uçan kopya yerine ıstakadaki taş belirir */
const ucur=fly;fly=(x,a,b)=>{if(b!=='rack')return ucur(x,a,b);clack();requestAnimationFrame(()=>{const e=$('rack').children[G.slot.indexOf(x)],tas=e&&e.querySelector('.t');tas&&tas.animate([{transform:'translateY(-14px) scale(1.12)'},{transform:'none'}],{duration:220,easing:'ease-out'})})};

/* 30 saniye kuralı: ortada dolan halka; süre bitince rastgele taş atılır */
const halka=document.createElement('div'),ic=document.createElement('div');let sira='',basi=0;
halka.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:50;width:64px;height:64px;border-radius:50%;display:none;place-items:center;pointer-events:none;box-shadow:0 4px 12px #0005;opacity:.92';
ic.style.cssText='width:48px;height:48px;border-radius:50%;background:#fff;display:grid;place-items:center;font:900 22px system-ui;color:#1d3b40;-webkit-text-fill-color:currentColor';
halka.append(ic);document.body.append(halka);
const sureDoldu=p=>{
 if(p===0){birak();if(G.took&&!G.open[0])$('bg').click()}
 if(!G.drawn){const t=G.pile.pop();if(!t){finish(-1);return}G.hand[p].push(t);if(p===0)G.slot[G.slot.indexOf(null)]=t;G.drawn=true}
 const el=G.hand[p];let aday=el.filter(t=>!isJ(t)&&t!==G.took);if(!aday.length)aday=el;
 const tas=aday[Math.random()*aday.length|0];G.sel=null;G.msg=p?'Süre doldu, taş atıldı.':'Süren doldu, rastgele bir taş atıldı.';
 throwTile(p,tas);clack();draw()};
setInterval(()=>{
 if(typeof G==='undefined'||!G||G.over||document.body.classList.contains('bekle')){halka.style.display='none';sira='';return}
 const k=round+':'+G.turn;if(k!==sira){sira=k;basi=Date.now()}
 const gecen=(Date.now()-basi)/1000,kalan=Math.max(0,Math.ceil(30-gecen)),renk=kalan<=5?'#e5484d':kalan<=10?'#f0a020':'#2fb596';
 halka.style.display='grid';halka.style.background=`conic-gradient(${renk} ${Math.min(360,gecen*12)}deg,#ffffffcc 0)`;ic.textContent=kalan;
 /* kendi süren 30 sn; bağlantısı kopan gerçek oyuncu için kurucu 5 sn sonra atar */
 const A=parent.okeyNet;
 if(G.turn===0){if(gecen>=30){basi=Date.now();sureDoldu(0)}}
 else if(A&&A.seat===0&&!A.botlar[G.turn]&&gecen>=35){basi=Date.now();sureDoldu(G.turn)}},200);
try{const m=document.createElement('div');m.id='masabilgi';for(const x of[KATLA?'Katlamalı':'Katlamasız',UCRET.toLocaleString('tr')+' jetonluk masa']){const b=document.createElement('b');b.textContent=x;m.append(b)}document.getElementById('stage').append(m)}catch(e){console.error(e)}
/* seri açanlar solda, çift açanlar sağda iki ayrı sütunda; taşlar sığana kadar küçülür */
const diz2=()=>{mo.disconnect();
 try{const b=document.querySelector('#masabilgi b');if(b)b.textContent=KATLA?'Katlamalı':'Katlamasız'}catch(e){}const sol=document.createElement('div'),iki=[0,1].map(()=>document.createElement('div'));sol.className='sol';iki.forEach(d=>d.className='sag');
 let n=0;[...s.children].forEach(k=>{const m=[...k.querySelectorAll('.pl>span')];if(!m.length)return;
  if(m.every(x=>x.children.length===2))iki[n++%2].append(k);else sol.append(k)});
 s.replaceChildren(sol,...iki);
 for(let w=22;w>=8;w--){s.style.setProperty('--w',w+'px');if([sol,...iki].every(c=>[c,...c.children].every(x=>x.scrollHeight<=x.clientHeight+1&&x.scrollWidth<=x.clientWidth+1)))break}
 mo.observe(s,{childList:true})};
mo=new MutationObserver(()=>{if(![...s.children].some(x=>x.className==='sol'))diz2()});mo.observe(s,{childList:true});addEventListener('resize',()=>{const h=[...s.querySelectorAll('.sol>div,.sag>div')];s.replaceChildren(...h);diz2()});diz2()};
k.textContent=JSON.stringify(JSON.parse(k.textContent).replace("contains('bekle'))return;","contains('bekle')||!cvs.clientWidth)return;").replace('duration:450,','duration:240,').replace('setTimeout(clack,450)','setTimeout(clack,240)').replace('},900)}','},550)}')+'<style>'+css+'</style><script>('+js+')()<\/script>').replace(/</g,'\\u003c')},0);

/* ana sayfa kartlarında oyun adı */
{const onceki=draw,adla=()=>{if(tab!=='ana')return;document.querySelectorAll('.hg button').forEach(b=>{const y=b.querySelector('span'),i=b.querySelector('b');if(!y||!i)return;const m={'Vida · Tek':['🍬','Sugar · Tek'],'Vida · 2 Kişi':['🍭','Sugar · 2 Kişi']}[y.textContent];if(m){i.textContent=m[0];y.textContent=m[1]}})};
draw=function(){onceki.apply(this,arguments);adla()};adla()}

/* Adam Asmaca: ana sayfa kartı ve tam ekran pencere */
window.adamKapat=()=>{const k=document.getElementById('adamkat');if(k)k.remove()};
setInterval(()=>{
 const hg=document.querySelector('#view .hg');if(tab!=='ana'||!hg||hg.querySelector('#adamkart'))return;
 const o=[...hg.querySelectorAll('button')].find(b=>b.textContent.includes('101 Okey'));if(!o)return;
 const k=o.cloneNode(true);k.id='adamkart';
 const w=document.createTreeWalker(k,NodeFilter.SHOW_TEXT);let t;while((t=w.nextNode()))t.nodeValue=t.nodeValue.replace('🀄','🪢').replace('101 Okey','Adam Asmaca');
 k.onclick=()=>{adamKapat();const f=document.createElement('iframe');f.id='adamkat';f.src='adam_asmaca.html?v=2';
  f.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2000;background:#1b1d22';document.body.append(f)};
 hg.append(k)},400);
/* ana sayfa kutuları: her birine ayrı renk */
const KUTU={'Papi Akış':['#14b8a6','#0f766e'],'Bilgini Yarıştır':['#ec4899','#9d174d'],'Para Merdiveni':['#f59e0b','#b45309'],'Çengel':['#22c55e','#166534'],
 'Sugar · Tek':['#8b5cf6','#5b21b6'],'Sugar · 2':['#f97316','#c2410c'],'101 Okey':['#ef4444','#991b1b'],'Adam Asmaca':['#475569','#0f172a']};
setInterval(()=>{if(tab!=='ana')return;document.querySelectorAll('#view .hg button').forEach(b=>{if(b.dataset.renk)return;
 const ad=Object.keys(KUTU).find(k=>b.textContent.includes(k));if(!ad)return;const[a,c]=KUTU[ad];b.dataset.renk=1;
 b.style.setProperty('background',`linear-gradient(160deg,${a},${c})`,'important')})},300);
