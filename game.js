const SB_URL='https://xfijlwhaoknoxqxcauzn.supabase.co';
const SB_KEY='sb_publishable_CHUFcuHKCzWKhIQb3RjYdg_21YZ3qVt';
const CODE='7777';
const baseLocs='Заброшенная школа|Сарай с доской|Сельская школа|Районная СОШ №1|Школа с евроокнами|Гимназия №5|Лицей с бассейном|Частный пансион|Кадетский корпус|Колледж ИТ|Техникум будущего|Институт Наук|Городской Универ|МГУ на максималках|Оксфорд|Гарвард|Стэнфорд|Массачусетский MIT|Кампус Google|Штаб Apple|Кибер-Академия|Бункер Гениев|Остров Знаний|Летающая Цитадель|Школа Хогвартс|Академия Джедаев|База Мстителей|Лаборатория Рика|Орбитальная Станция|Лунная Школа|Колония на Марсе|Универ на Юпитере|Кольца Сатурна|Звёздный Крейсер|Сфера Дайсона|Галактический ВУЗ|Центр Млечного Пути|Чёрная Дыра Знаний|Квантовый Портал|Измерение Х|Матрица Образования|Нейро-Облако|Сервер Вселенной|Храм Времени|Цитадель Бесконечности|Академия Богов|Мультивселенная|Омега-Кампус|Абсолют Разума|Властелин Образования'.split('|');
const locNames=[];
for(let k=0;k<100;k++){locNames.push(k<50?baseLocs[k]:baseLocs[k%50]+' [Ур. '+(k+1)+']')}
locNames[99]='Создатель Симуляции';
const emos=['🏚️','🏫','🏛️','🏰','🎓','💻','🚀','🧙‍♂️','🛸','🌌','👑'];
const stg=locNames.map((n,i)=>({n:n,m:i===0?0:Math.floor(150*Math.pow(1.52,i-1)),e:emos[Math.min(emos.length-1,Math.floor(i/9.5))]}));
const baseU=[
  {n:'Новые парты',d:'+1 за клик',p:15,k:'c',v:1,q:0},{n:'Ботаник на 1 парте',d:'+2 в сек',p:50,k:'a',v:2,q:0},
  {n:'Пирожки в столовке',d:'+5 за клик',p:200,k:'c',v:5,q:0},{n:'Злой завуч',d:'+15 в сек',p:650,k:'a',v:15,q:0},
  {n:'ИИ-директор',d:'+80 в сек',p:3000,k:'a',v:80,q:0},{n:'Квантовый мел',d:'+250 за клик',p:15000,k:'c',v:250,q:0},
  {n:'Клоны Эйнштейна',d:'+500 в сек',p:60000,k:'a',v:500,q:0},{n:'Спутник Wi-Fi',d:'+2.5K в сек',p:250000,k:'a',v:2500,q:0},
  {n:'Коллайдер знаний',d:'+15K за клик',p:1500000,k:'c',v:15000,q:0},{n:'Сервер Мультивселенной',d:'+100K в сек',p:10000000,k:'a',v:100000,q:0},
  {n:'Реактор Антиматерии',d:'+1M за клик',p:1e8,k:'c',v:1e6,q:0},{n:'Нейросеть Вселенной',d:'+10M в сек',p:1e9,k:'a',v:1e7,q:0},
  {n:'Машина Времени',d:'+250M за клик',p:5e10,k:'c',v:2.5e8,q:0},{n:'Кнопка Создателя',d:'+5B в сек',p:1e12,k:'a',v:5e9,q:0}
];
let d=JSON.parse(localStorage.getItem('sc3'))||{s:0,t:0,c:1,a:0,u:JSON.parse(JSON.stringify(baseU))};
d.pr=d.pr||0;d.codes=d.codes||[];d.gta=d.gta||false;d.last=d.last||Date.now();
d.taps=d.taps||0;d.sec=d.sec||0;d.luck=d.luck||false;d.admMult=d.admMult||1;
while(d.u.length<baseU.length)d.u.push(JSON.parse(JSON.stringify(baseU[d.u.length])));
const suf=['','K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc'];
function fmt(n){
  if(!isFinite(n))return'∞';if(n<1000)return Math.floor(n).toString();
  const idx=Math.floor(Math.log10(n)/3);
  return idx<suf.length?(n/Math.pow(1000,idx)).toFixed(2)+suf[idx]:n.toExponential(2).replace('+','');
}
const sv=()=>{d.last=Date.now();localStorage.setItem('sc3',JSON.stringify(d))};
const sb=(SB_URL.startsWith('http')&&window.supabase)?window.supabase.createClient(SB_URL,SB_KEY):null;
if(!d.nick){
  let n=prompt('Введи свой никнейм для живого топа:');
  d.nick=(n&&n.trim())?n.trim().slice(0,18):'Школьник#'+Math.floor(Math.random()*900+100);
  sv();
}
async function syncScore(){
  if(!sb||!d.nick)return;
  await sb.from('players').upsert({name:d.nick,score:d.t,prestige:d.pr,status:getAddiction()});
}
setInterval(syncScore,10000);setTimeout(syncScore,2000);
let evMult=1,evEnd=0,potMult=1,potEnd=0,wMult=1,wEnd=0,evChanceMult=1,evChEnd=0,wClickInt=null,wClickEnd=0;
const curC=()=>d.c*Math.pow(1.5,d.pr)*evMult*potMult*wMult*d.admMult;
const curA=()=>d.a*Math.pow(1.25,d.pr)*evMult*potMult*wMult*d.admMult;
const secGone=Math.floor((Date.now()-d.last)/1000);
if(secGone>10 && d.a>0){
  const offGain=Math.floor(secGone*(d.a*Math.pow(1.25,d.pr))*0.5);
  if(offGain>0){d.s+=offGain;d.t+=offGain;const ob=document.getElementById('offBox');ob.textContent='Пока тебя не было, школьники нафармили +'+fmt(offGain)+' очков!';ob.style.display='block'}
}
function tab(name){
  ['main','shop','wheel','top'].forEach(k=>{
    const s=k[0].toUpperCase()+k.slice(1);
    document.getElementById('p'+s).style.display=k===name?'flex':'none';
    document.getElementById('t'+s).className='tbtn'+(k===name?' act':'');
  });
  if(name==='top')renderTop();
}
function getAddiction(){
  if(d.pr>=50 && d.u.every(u=>u.q>=75))return'Выбери жизнь...';
  if(d.taps>=15000 && d.sec>=1800 && d.t>=1e15)return'Потерянный для общества';
  if(d.taps>=7000 && d.sec>=900 && d.t>=1e11)return'Н@рком@н';
  if(d.taps>=3000 && d.sec>=480 && d.t>=1e8)return'Кибер-Маньяк';
  if(d.taps>=1500 && d.sec>=240 && d.t>=1e6)return'Зомби';
  if(d.taps>=600 && d.sec>=120 && d.t>=50000)return'Зависимость';
  if(d.taps>=250 && d.sec>=45 && d.t>=5000)return'Задрот';
  if(d.taps>=80 && d.t>=500)return'Любитель';
  if(d.taps>=15)return'Школьный Новичок';
  return'Кликер-Чайник';
}
function ui(){
  document.getElementById('sc').textContent=fmt(d.s);
  document.getElementById('st').textContent='+'+fmt(curC())+' за клик • '+fmt(curA())+' в сек';
  document.getElementById('pot1').textContent=fmt(Math.max(100,Math.floor(d.s*0.2)));
  document.getElementById('pot2').textContent=fmt(Math.max(1000,Math.floor(d.s*0.45)));
  document.getElementById('pot3').textContent=fmt(Math.max(10000,Math.floor(d.s*0.75)));
  let i=0;stg.forEach((x,idx)=>{if(d.t>=x.m)i=idx});
  document.getElementById('lvl').textContent='Локация '+(i+1)+'/100';
  document.getElementById('prBadge').textContent='Престиж: '+d.pr;
  document.getElementById('platBadge').style.display=d.pr>=10?'inline-block':'none';
  document.getElementById('luckBadge').style.display=d.luck?'inline-block':'none';
  document.getElementById('gtaStatus').style.display=d.gta?'block':'none';
  document.getElementById('addBadge').textContent=getAddiction();
  document.getElementById('sname').textContent=stg[i].n;
  document.getElementById('emo').textContent=stg[i].e;
  document.getElementById('rebBtn').style.display=i>=99?'block':'none';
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
function buyPot(m,sec,pct){
  const cost=Math.max(100,Math.floor(d.s*pct));if(d.s<cost)return;
  d.s-=cost;potMult=m;potEnd=Date.now()+sec*1000;
  alert('🧪 Зелье активировано! Фарм ×'+m+' на '+sec+' сек!');sv();ui();
}
function spinWheel(){
  const cost=Math.floor(d.s*0.1);if(cost<10){alert('Нужно минимум 100 очков!');return}
  d.s-=cost;const r=Math.random()*100,res=document.getElementById('wheelRes');
  if(r<0.1){document.getElementById('adm').style.display='flex';res.textContent='👑 ДЖЕКПОТ 0.1%! Открыта Панель Админа!'}
  else if(r<1.0){d.luck=true;res.textContent='🍀 ТИТУЛ 0.9%! Повелитель Удачи (×50 к редким ивентам)!'}
  else if(r<5.0){evChanceMult=10;evChEnd=Date.now()+60000;res.textContent='⚡ Шанс ивентов ×10 на 1 минуту!'}
  else if(r<35.0){wMult=10;wEnd=Date.now()+60000;res.textContent='💰 Множитель очков ×10 на 1 минуту!'}
  else{
    wClickEnd=Date.now()+30000;
    if(!wClickInt)wClickInt=setInterval(()=>{if(Date.now()>wClickEnd){clearInterval(wClickInt);wClickInt=null;return}const ar=document.getElementById('area');if(ar.offsetWidth)doTap(Math.random()*(ar.offsetWidth-40)+20,Math.random()*(ar.offsetHeight-40)+20)},20);
    res.textContent='🔥 Автоклик +50 кликов/сек на 30 секунд!';
  }
  sv();ui();
}
setInterval(()=>{
  if(Date.now()<evEnd)return;
  const mult=(d.luck?50:1)*evChanceMult,r=Math.random()*100;let ev=null;
  if(r<0.05*mult)ev={t:'💻 ВЗЛОМАЛИ ЭЛ. ДНЕВНИК! (×200)',m:200,b:0};
  else if(r<0.15*mult)ev={t:'😷 КАРАНТИН! (×100)',m:100,b:0};
  else if(r<0.5*mult)ev={t:'🌴 Директор ушёл в отпуск! (×40)',m:40,b:0};
  else if(r<1.2*mult)ev={t:'🎓 ВЫПУСКНОЙ! (×25)',m:25,b:0};
  else if(r<2.5*mult)ev={t:'🎉 Урок отменили, сидим 45 минут! (×15)',m:15,b:0};
  else if(r<7.5*mult)ev={t:'🍕 Столовая! (×5)',m:5,b:0};
  else if(r<17.5)ev={t:'📖 Урок Литературы... (×0.5)',m:0.5,b:1};
  else if(r<25.0)ev={t:'2️⃣ Двойка в дневник! (×0.25)',m:0.25,b:1};
  else if(r<50.0)ev={t:'💯 Пятёрка! (×2)',m:2,b:0};
  if(ev){evMult=ev.m;evEnd=Date.now()+12000;const eb=document.getElementById('evBox');eb.textContent=ev.t+' — 12 сек!';eb.className='ev'+(ev.b?' bad':'');eb.style.display='block'}
},15000);
async function renderTop(){
  const lb=document.getElementById('lbList');
  lb.innerHTML='<div style="text-align:center;color:#94a3b8">Загрузка живого топа...</div>';
  if(sb){
    await syncScore();
    const{data,error}=await sb.from('players').select('*').order('score',{ascending:false}).limit(15);
    if(!error&&data){
      lb.innerHTML='';
      data.forEach((p,idx)=>{
        const row=document.createElement('div');
        row.style.cssText='display:flex;justify-content:space-between;padding:6px 8px;border-radius:8px;'+(p.name===d.nick?'background:#2563eb;font-weight:900':'background:rgba(15,23,42,.6)');
        row.textContent=(idx+1)+'. '+p.name+' (П:'+p.prestige+') — '+fmt(p.score);
        lb.appendChild(row);
      });
    }else lb.textContent='Ошибка базы: '+(error?error.message:'проверь ключи');
  }else lb.textContent='Ошибка подключения к Supabase';
  const achs=[
    {n:'Первый шаг (10 кликов)',ok:d.taps>=10},{n:'Машина кликов (5 000 кликов)',ok:d.taps>=5000},
    {n:'Миллионер (1M очков)',ok:d.t>=1e6},{n:'Миллиардер (1B очков)',ok:d.t>=1e9},
    {n:'Повелитель Времени (15 мин в игре)',ok:d.sec>=900},{n:'Первое Перерождение',ok:d.pr>=1},
    {n:'Платиновый Статус (10 Престижей)',ok:d.pr>=10},{n:'Бог Школы (50 Престижей)',ok:d.pr>=50},
    {n:'Счастливчик (Титул ×50)',ok:d.luck},{n:'Выбери жизнь... (Финал)',ok:getAddiction()==='Выбери жизнь...'}
  ];
  const al=document.getElementById('achList');al.innerHTML='';
  achs.forEach(a=>{const r=document.createElement('div');r.style.color=a.ok?'#4ade80':'#64748b';r.textContent=(a.ok?'✅ ':'🔒 ')+a.n;al.appendChild(r)});
}
function doRebirth(){if(confirm('Перерождение? Клик ×1.5, фарм ×1.25 навсегда!')){d.pr++;d.s=0;d.t=0;d.c=1;d.a=0;d.u=JSON.parse(JSON.stringify(baseU));sv();syncScore();ui()}}
function promo(){
  const raw=prompt('Введите промокод:');if(!raw)return;const k=raw.trim().toUpperCase();
  if(d.codes.includes(k)){alert('Уже активирован!');return}
  const map={'СТОЛОВАЯ':5000,'МЕЛЛСТРОЙ':500000,'ПК':50000,'GTAVI':10000000,'GTAIV':100000000,'ШКОЛА50':5e8,'ЧИТЕР':1e10,'ПЛАТИНА':1e12,'ЛЕГЕНДА':1e14,'ДУРОВ':5e15,'МАСК':1e18};
  if(map[k]){d.codes.push(k);d.s+=map[k];d.t+=map[k];if(k==='GTAIV')d.gta=true;alert('Промокод активирован! +'+fmt(map[k])+' очков!');sv();syncScore();ui()}
  else alert('Неверный промокод!');
}
function challenge(){
  const txt='Я ('+d.nick+') дошёл до «'+document.getElementById('sname').textContent+'» (Престиж: '+d.pr+') и фармлю '+fmt(curA())+'/сек! Залетай в общий топ: '+location.href;
  if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>alert('Вызов скопирован!'));else prompt('Скопируй вызов:',txt);
}
let taps=0,tTimer,acInt=null,acRate=20;
document.getElementById('lvl').onclick=()=>{taps++;clearTimeout(tTimer);if(taps>=5){taps=0;if(prompt('Код:')===CODE)document.getElementById('adm').style.display='flex'}else tTimer=setTimeout(()=>taps=0,1200)};
function setAcRate(r){acRate=Math.min(100,Math.max(1,r));if(acInt){togAC();togAC()}}
function togAC(){
  const b=document.getElementById('acBtn');
  if(acInt){clearInterval(acInt);acInt=null;b.classList.remove('on');b.textContent='Автоклик: ВЫКЛ'}
  else{b.classList.add('on');b.textContent='Автоклик: '+acRate+'/c';acInt=setInterval(()=>{const ar=document.getElementById('area');if(ar.offsetWidth)doTap(Math.random()*(ar.offsetWidth-40)+20,Math.random()*(ar.offsetHeight-40)+20)},Math.floor(1000/acRate))}
}
function add100B(){d.s+=1e11;d.t+=1e11;sv();ui()}
function maxLvl(){const m=stg[stg.length-1].m;if(d.t<m){d.s+=m;d.t=m}sv();ui()}
setInterval(()=>{
  d.sec+=0.1;
  if(evEnd>0 && Date.now()>evEnd){evMult=1;evEnd=0;document.getElementById('evBox').style.display='none'}
  if(potEnd>0 && Date.now()>potEnd){potMult=1;potEnd=0}
  if(wEnd>0 && Date.now()>wEnd){wMult=1;wEnd=0}
  if(evChEnd>0 && Date.now()>evChEnd){evChanceMult=1;evChEnd=0}
  const g=curA()/10;if(g>0){d.s+=g;d.t+=g;ui()}
},100);
setInterval(sv,3000);
function rst(){if(confirm('Сбросить всё до нуля?')){localStorage.removeItem('sc3');location.reload()}}
ui();
