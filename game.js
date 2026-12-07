const CODE='7777';
const locNames='Заброшенная школа|Сарай с доской|Сельская школа|Районная СОШ №1|Школа с евроокнами|Гимназия №5|Лицей с бассейном|Частный пансион|Кадетский корпус|Колледж ИТ|Техникум будущего|Институт Наук|Городской Универ|МГУ на максималках|Оксфорд|Гарвард|Стэнфорд|Массачусетский MIT|Кампус Google|Штаб Apple|Кибер-Академия|Бункер Гениев|Остров Знаний|Летающая Цитадель|Школа Хогвартс|Академия Джедаев|База Мстителей|Лаборатория Рика|Орбитальная Станция|Лунная Школа|Колония на Марсе|Универ на Юпитере|Кольца Сатурна|Звёздный Крейсер|Сфера Дайсона|Галактический ВУЗ|Центр Млечного Пути|Чёрная Дыра Знаний|Квантовый Портал|Измерение Х|Матрица Образования|Нейро-Облако|Сервер Вселенной|Храм Времени|Цитадель Бесконечности|Академия Богов|Мультивселенная|Омега-Кампус|Абсолют Разума|Властелин Образования'.split('|');
const emos=['🏚️','🏫','🏛️','🏰','🎓','💻','🚀','🧙‍♂️','🛸','🌌','👑'];
const stg=locNames.map((n,i)=>({n:n,m:i===0?0:Math.floor(150*Math.pow(1.62,i-1)),e:emos[Math.min(emos.length-1,Math.floor(i/4.6))]}));
const addLevels=[
  {t:0,n:'Кликер-Чайник'},{t:100,n:'Любитель'},{t:500,n:'Зависимость'},
  {t:1500,n:'Зомби'},{t:4000,n:'Н@рком@н'},{t:10000,n:'Выбери жизнь...'}
];
const baseU=[
  {n:'Новые парты',d:'+1 за клик',p:15,k:'c',v:1,q:0},
  {n:'Ботаник на 1 парте',d:'+2 в сек',p:50,k:'a',v:2,q:0},
  {n:'Пирожки в столовке',d:'+5 за клик',p:200,k:'c',v:5,q:0},
  {n:'Злой завуч',d:'+15 в сек',p:650,k:'a',v:15,q:0},
  {n:'ИИ-директор',d:'+80 в сек',p:3000,k:'a',v:80,q:0},
  {n:'Квантовый мел',d:'+250 за клик',p:15000,k:'c',v:250,q:0},
  {n:'Клоны Эйнштейна',d:'+500 в сек',p:60000,k:'a',v:500,q:0},
  {n:'Спутник Wi-Fi',d:'+2.5K в сек',p:250000,k:'a',v:2500,q:0},
  {n:'Коллайдер знаний',d:'+15K за клик',p:1500000,k:'c',v:15000,q:0},
  {n:'Сервер Мультивселенной',d:'+100K в сек',p:10000000,k:'a',v:100000,q:0}
];
let d=JSON.parse(localStorage.getItem('sc3'))||{s:0,t:0,c:1,a:0,u:JSON.parse(JSON.stringify(baseU))};
d.pr=d.pr||0;d.codes=d.codes||[];d.gta=d.gta||false;d.last=d.last||Date.now();d.taps=d.taps||0;
while(d.u.length<baseU.length)d.u.push(JSON.parse(JSON.stringify(baseU[d.u.length])));
const suf=['','K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc'];
function fmt(n){
  if(!isFinite(n))return'∞';
  if(n<1000)return Math.floor(n).toString();
  const idx=Math.floor(Math.log10(n)/3);
  if(idx<suf.length)return(n/Math.pow(1000,idx)).toFixed(2)+suf[idx];
  return n.toExponential(2).replace('+','');
}
const sv=()=>{d.last=Date.now();localStorage.setItem('sc3',JSON.stringify(d))};
let evMult=1,evEnd=0,potMult=1,potEnd=0;
const curC=()=>d.c*Math.pow(1.5,d.pr)*evMult*potMult;
const curA=()=>d.a*Math.pow(1.25,d.pr)*evMult*potMult;

const secGone=Math.floor((Date.now()-d.last)/1000);
if(secGone>10 && d.a>0){
  const offGain=Math.floor(secGone*(d.a*Math.pow(1.25,d.pr))*0.5);
  if(offGain>0){
    d.s+=offGain;d.t+=offGain;
    const ob=document.getElementById('offBox');
    ob.textContent='Пока тебя не было, школьники нафармили +'+fmt(offGain)+' очков!';
    ob.style.display='block';
  }
}
function tab(name){
  ['main','shop','cas'].forEach(k=>{
    document.getElementById('p'+k[0].toUpperCase()+k.slice(1)).style.display=k===name?'flex':'none';
    document.getElementById('t'+k[0].toUpperCase()+k.slice(1)).className='tbtn'+(k===name?' act':'');
  });
}
function ui(){
  document.getElementById('sc').textContent=fmt(d.s);
  document.getElementById('st').textContent='+'+fmt(curC())+' за клик • '+fmt(curA())+' в сек';
  document.getElementById('potCost').textContent=fmt(Math.max(100,Math.floor(d.s*0.25)));
  let i=0;stg.forEach((x,idx)=>{if(d.t>=x.m)i=idx});
  document.getElementById('lvl').textContent='Локация '+(i+1)+'/50';
  document.getElementById('prBadge').textContent='Престиж: '+d.pr;
  document.getElementById('platBadge').style.display=d.pr>=10?'inline-block':'none';
  document.getElementById('gtaStatus').style.display=d.gta?'block':'none';
  let ad='Кликер-Чайник';addLevels.forEach(x=>{if(d.taps>=x.t)ad=x.n});
  document.getElementById('addBadge').textContent=ad;
  document.getElementById('sname').textContent=stg[i].n;
  document.getElementById('emo').textContent=stg[i].e;
  document.getElementById('rebBtn').style.display=i>=49?'block':'none';
  const nx=stg[i+1];
  document.getElementById('pb').style.width=nx?Math.min(100,((d.t-stg[i].m)/(nx.m-stg[i].m))*100)+'%':'100%';
  const sh=document.getElementById('shop');sh.innerHTML='';
  d.u.forEach(u=>{
    const el=document.createElement('div');el.className='item'+(d.s<u.p?' dis':'');
    const l=document.createElement('div');
    const nm=document.createElement('div');nm.className='iname';nm.textContent=u.n+' ('+u.q+')';
    const ds=document.createElement('div');ds.className='idesc';ds.textContent=u.d;
    l.appendChild(nm);l.appendChild(ds);
    const pr=document.createElement('div');pr.className='buy';pr.textContent=fmt(u.p);
    el.appendChild(l);el.appendChild(pr);
    el.onclick=()=>{if(d.s>=u.p){d.s-=u.p;u.q++;u.p=Math.ceil(u.p*1.45);u.k=='c'?d.c+=u.v:d.a+=u.v;if(navigator.vibrate)navigator.vibrate(20);sv();ui()}};
    sh.appendChild(el);
  });
}
function doTap(x,y){
  d.taps++;const g=curC();d.s+=g;d.t+=g;
  const ar=document.getElementById('area'),f=document.createElement('div');
  f.className='fnum';f.textContent='+'+fmt(g);
  f.style.left=(x-15)+'px';f.style.top=(y-20)+'px';
  ar.appendChild(f);setTimeout(()=>f.remove(),800);ui();
}
document.getElementById('area').addEventListener('pointerdown',e=>{
  if(navigator.vibrate)navigator.vibrate(10);
  const r=e.currentTarget.getBoundingClientRect();doTap(e.clientX-r.left,e.clientY-r.top);
});
function buyPotion(){
  const cost=Math.max(100,Math.floor(d.s*0.25));
  if(d.s<cost)return;
  d.s-=cost;potMult=5;potEnd=Date.now()+30000;
  alert('🧪 Зелье Гения активировано! Весь фарм ×5 на 30 секунд!');sv();ui();
}
function bet(pct){
  const res=document.getElementById('casRes'),st=Math.floor(d.s*pct);
  if(st<10){res.textContent='Нужно минимум 10 очков!';res.style.color='#f87171';return}
  d.s-=st;
  if(Math.random()<0.45){
    const win=st*2;d.s+=win;d.t+=st;
    res.textContent='🎉 ПОБЕДА! Выигрыш: +'+fmt(win)+'!';res.style.color='#4ade80';
  }else{
    res.textContent='💀 Проигрыш! Сгорело: -'+fmt(st);res.style.color='#f87171';
  }
  sv();ui();
}
setInterval(()=>{
  if(Date.now()<evEnd)return;
  const r=Math.random()*100;let ev=null;
  if(r<0.1)ev={t:'😷 КАРАНТИН! (×100)',m:100,b:0};
  else if(r<1.1)ev={t:'🎉 Урок отменили, сидим 45 минут! (×15)',m:15,b:0};
  else if(r<6.1)ev={t:'🍕 Столовая! (×5)',m:5,b:0};
  else if(r<16.1)ev={t:'📖 Урок Литературы... (×0.5)',m:0.5,b:1};
  else if(r<41.1)ev={t:'💯 Пятёрка! (×2)',m:2,b:0};
  if(ev){
    evMult=ev.m;evEnd=Date.now()+12000;
    const eb=document.getElementById('evBox');eb.textContent=ev.t+' — 12 сек!';
    eb.className='ev'+(ev.b?' bad':'');eb.style.display='block';
  }
},18000);
function doRebirth(){
  if(!confirm('Пройти Перерождение? Очки сбросятся, но клик станет ×1.5, а фарм ×1.25 навсегда!'))return;
  d.pr++;d.s=0;d.t=0;d.c=1;d.a=0;d.u=JSON.parse(JSON.stringify(baseU));sv();ui();
}
function promo(){
  const raw=prompt('Введите промокод:');if(!raw)return;
  const k=raw.trim().toUpperCase();
  if(d.codes.includes(k)){alert('Уже активирован!');return}
  const map={'СТОЛОВАЯ':5000,'МЕЛЛСТРОЙ':500000,'ПК':50000,'GTAVI':10000000,'GTAIV':100000000};
  if(map[k]){
    d.codes.push(k);d.s+=map[k];d.t+=map[k];if(k==='GTAIV')d.gta=true;
    alert('Промокод активирован! +'+fmt(map[k])+' очков!');sv();ui();
  }else alert('Неверный промокод!');
}
function challenge(){
  const txt='Я дошёл до локации «'+document.getElementById('sname').textContent+'» (Престиж: '+d.pr+') и фармлю '+fmt(curA())+'/сек в Школа Кликер! Попробуй догони: '+location.href;
  if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>alert('Вызов скопирован!'));
  else prompt('Скопируй вызов:',txt);
}
let taps=0,tTimer,acInt=null;
document.getElementById('lvl').onclick=()=>{
  taps++;clearTimeout(tTimer);
  if(taps>=5){taps=0;if(prompt('Код:')===CODE)document.getElementById('adm').style.display='flex'}
  else tTimer=setTimeout(()=>taps=0,1200);
};
function togAC(){
  const b=document.getElementById('acBtn');
  if(acInt){clearInterval(acInt);acInt=null;b.classList.remove('on');b.textContent='Автокликер: ВЫКЛ'}
  else{b.classList.add('on');b.textContent='Автокликер: ВКЛ';acInt=setInterval(()=>{const ar=document.getElementById('area');if(ar.offsetWidth)doTap(Math.random()*(ar.offsetWidth-40)+20,Math.random()*(ar.offsetHeight-40)+20)},50)}
}
function add100B(){d.s+=1e11;d.t+=1e11;sv();ui()}
function maxLvl(){const m=stg[stg.length-1].m;if(d.t<m){d.s+=m;d.t=m}sv();ui()}
setInterval(()=>{
  if(evEnd>0 && Date.now()>evEnd){evMult=1;evEnd=0;document.getElementById('evBox').style.display='none'}
  if(potEnd>0 && Date.now()>potEnd){potMult=1;potEnd=0}
  const g=curA()/10;if(g>0){d.s+=g;d.t+=g;ui()}
},100);
setInterval(sv,3000);
function rst(){if(confirm('Сбросить всё до нуля?')){localStorage.removeItem('sc3');location.reload()}}
ui();
