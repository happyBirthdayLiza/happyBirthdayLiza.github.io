/* Chapter 2 · Baranavichy */
(function(){
'use strict';
const G = window.G, AU = window.AU;

G.addText({
  'n.kidf': ['Classmate', 'Одноклассница'], 'n.kidm': ['Classmate', 'Одноклассник'],
  'c2.card': ['Chapter 2 · Baranavichy', 'Глава 2 · Барановичи'],
  'c2.sub':  ['A new town. A new school.', 'Новый город. Новая школа.'],
  'c2.i1':   ['Baranavichy. A town, and the opportunities Mum had talked about.', 'Барановичи. Город и те возможности, о которых говорила мама.'],
  'c2.i2':   ['You missed the village.', 'Ты скучала по деревне.'],
  'c2.i3':   ['But a new town meant a new school.', 'Но новый город означал и новую школу.'],
  'c2.o.school': ['Go to school', 'Иди в школу'],
  'c2.o.hello':  ['Say hello', 'Поздоровайся'],
  'c2.o.music':  ['Go to the music school', 'Иди в музыкальную школу'],
  'c2.o.bayan':  ['Your lesson with Mum', 'Урок у мамы'],
  'c2.o.home':   ['Carry the bayan home', 'Отнеси баян домой'],
  'c2.o.stool':  ['Sit down and practise', 'Садись заниматься'],
  'c2.o.chair':  ['Take your seat', 'Садись на стул'],
  'c2.hint':     ['Press on the beat', 'Нажимай в такт'],
  'c2.bro':    ['It is so loud here. Cars everywhere!', 'Тут так шумно. Везде машины!'],
  // school
  'c2.s1':   ['The new school started well. Before long you knew everyone.', 'В новой школе всё началось хорошо. Скоро ты знала всех.'],
  'c2.hi':   ['Hi!', 'Привет!'],
  'c2.s2':   ['Later came a lonely stretch: for half a year, the class kept its distance.', 'Потом было одинокое время: около полугода класс держался от тебя в стороне.'],
  'c2.s3':   ['You kept turning up anyway. Every single day.', 'А ты всё равно приходила. Каждый день.'],
  'c2.res':  ['You stood your ground, and it passed.', 'Ты выстояла, и это прошло.'],
  'c2.sch9': ['School. That is enough of it for today.', 'Школа. На сегодня хватит.'],
  // music school
  'c2.ms0':  ['The music school. Mum teaches here. But school comes first.', 'Музыкальная школа. Здесь преподаёт мама. Но сначала обычная школа.'],
  'c2.ms9':  ['The lesson is over. The bayan goes home with you.', 'Урок окончен. Баян едет с тобой домой.'],
  'c2.mu1':  ['Mum taught bayan at the music school.', 'Мама преподавала баян в музыкальной школе.'],
  'c2.mu2':  ['She was very good at it. Good enough that the other teachers were slow to warm to her.', 'У неё это очень хорошо получалось. Настолько, что коллеги приняли её не сразу.'],
  'c2.mu3':  ['Back in the village, music had been just you, Mum and a bayan. Here Mum worked much harder, and competitions became part of your life.', 'В деревне музыка была только для вас: ты, мама и баян. Здесь маме приходилось работать гораздо больше, и в вашу жизнь вошли конкурсы.'],
  'c2.bay1': ['Your bayan. Your hands already know it.', 'Твой баян. Руки его уже знают.'],
  'c2.mum3': ['Back straight. Listen to the bellows. Begin.', 'Спину ровно. Слушай мех. Начинай.'],
  'c2.mum4': ['Good. Now home. Practise.', 'Хорошо. А теперь домой, заниматься.'],
  // home
  'c2.home0': ['Home. But the day is not over yet.', 'Дом. Но день ещё не закончился.'],
  'c2.h1':    ['Evenings were for practice. And Dad listened.', 'Вечера были для занятий. А папа слушал.'],
  'c2.dad1':  ['Again.', 'Ещё раз.'],
  'c2.dadn1': ['Dad was strict. Honestly, he was harsh.', 'Папа был строгим. Если честно, даже жёстким.'],
  'c2.dadn2': ['Whatever you played, the answer was the same.', 'Что бы ты ни сыграла, ответ был один.'],
  'c2.dadn3': ['So you played it again. And again. Until the music was yours.', 'И ты играла снова. И снова. Пока музыка не стала твоей.'],
  'c2.stage0':['Then came the competitions. All the way up to the national ones.', 'А потом были конкурсы. Вплоть до республиканских.'],
  // the competition
  'c2.st1':  ['A full hall. One chair. One girl with a bayan.', 'Полный зал. Один стул. Одна девочка с баяном.'],
  'c2.st1b': ['And Mum in the wings, worrying.', 'И мама за кулисами. Волнуется.'],
  'c2.st2':  ['The hall applauds.', 'Зал аплодирует.'],
  'c2.c1':   ['Losing never scared you.', 'Проиграть тебе было не страшно.'],
  'c2.c2':   ['What you cared about was Mum. Backstage she was no longer your teacher, just a mother nervous for her girl.', 'Ты думала о маме. За кулисами она была уже не учительницей, а просто мамой, которая волнуется за свою девочку.'],
  'c2.c3':   ['You enjoy a contest. You enjoy it far less when someone you love is hurting over the result.', 'Соревноваться тебе нравится. Гораздо меньше нравится, когда из-за результата переживают близкие.'],
  'c2.end1': ['Baranavichy taught you resilience.', 'Барановичи научили тебя стойкости.'],
  'c2.end2': ['Next stop: St Petersburg.', 'Следующая остановка: Санкт-Петербург.']
});

const F = () => G.flags;
function objText(){ const f=F();
  if(f.lesson) return G.T('c2.o.home');
  if(f.res) return G.T('c2.o.music');
  if(f.seenSch) return G.T('c2.o.hello')+' '+(f.hi||0)+'/3';
  return G.T('c2.o.school'); }

/* ---------- the town ---------- */
G.scenes.town = {
  w:30, h:16, bg:'#585d6a', base:'autumn', music:'town',
  build(m){
    m.rect(0,9,30,1,'pave'); m.rect(0,10,30,2,'asphalt'); m.rect(0,12,30,1,'pave');
    [[3,10],[18,10],[26,11]].forEach(p=>m.set(p[0],p[1],'puddle'));
    m.obj('panel',0.3,8,{v:{seed:1}});
    m.obj('school',5.5,8);
    m.obj('house',13,8,{v:{wall:'#c9b98f',wall2:'#b3a277',trim:'#f4f1e6',crown:'#3f8a6a',roof:'#7d6a60',roof2:'#665449'}});
    m.obj('panel',17,8,{v:{seed:2,col:'#c2b8a8',col2:'#a89e8e'}});
    m.obj('classic',22,8,{v:{col:'#d9cfb4',col2:'#bfb497',seed:4}});
    m.obj('plaque',23.2,8,{dy:-9,z:20});
    [11.4,21.2,28].forEach(x=>m.obj('lamp',x,9,{dy:-3}));
    [[0,13],[4,14],[9,13.5],[16,14],[21,13.5],[25,14.5],[29,13],[11.6,7],[28.2,7]].forEach((p,i)=>m.obj(i%2?'birchR':'birchA',p[0],p[1]));
    m.obj('bench',12,13); m.obj('bench',23,13);
    m.npc('bro','brotherT',8,12.3,{ solid:false, update:G.wander(40,196,300,204,40), interact: async()=>{ await G.say('c2.bro','bro'); } });
    // school
    m.zone(7.6,9,.8,.5,async()=>{ const f=F(); if(f.res){ await G.say('c2.sch9'); return; }
      await G.go('school',{x:2,y:8,dir:3}); if(!f.seenSch){ f.seenSch=1; await G.say('c2.s1'); } G.objective(objText()); });
    // home
    m.zone(15.1,9,.8,.5,async()=>{ const f=F(); if(!f.lesson){ await G.say('c2.home0'); return; }
      await G.go('bhome',{x:7,y:8,dir:3}); if(!f.seenIn){ f.seenIn=1; await G.say('c2.h1'); } G.objective(G.T('c2.o.stool')); });
    // music school
    m.zone(24,9,1,.5,async()=>{ const f=F(); if(!f.res){ await G.say('c2.ms0'); return; } if(f.lesson){ await G.say('c2.ms9'); return; }
      await G.go('music',{x:5,y:7,dir:3}); if(!f.seenMu){ f.seenMu=1; await G.say(['c2.mu1','c2.mu2','c2.mu3']); } G.objective(G.T('c2.o.bayan')); });
    m.spawn(3,10.5,2);
  }
};

/* ---------- school ---------- */
const tag = e => (e.look.long?'kidf':'kidm');
async function hi(e){
  const f=F(); G.emote(e,'heart',1200); await G.say('c2.hi',tag(e));
  if(e.greeted||f.res) return;
  e.greeted=1; e.hint=false; f.hi=(f.hi||0)+1; G.objective(objText());
  if(f.hi<3) return;
  // the hard stretch, told briefly
  const kids=G.ents.filter(k=>k.kind==='person'&&!k.isPlayer);
  await G.fade(1,600); kids.forEach(k=>{ k.d0=k.dir; k.dir=3; k.hint=false; }); G.tint='rgba(60,90,160,.16)'; await G.fade(0,600);
  await G.say(['c2.s2','c2.s3']);
  await G.fade(1,600); kids.forEach(k=>{ k.dir=k.d0; }); G.tint=null; await G.fade(0,600);
  await G.give('resilience'); await G.say('c2.res');
  f.res=1; G.objective(objText());
}
G.scenes.school = {
  w:18, h:10, bg:'#1d1a2b', base:'lino', music:'town',
  build(m){
    const f=F();
    m.rect(0,0,18,2,'wallUni'); m.set(2,9,'mat');
    [3,6,9].forEach(x=>m.obj('win',x,1,{dx:1,dy:-3}));
    m.obj('buffet',13.4,2,{dy:6}); m.obj('plant',0.3,2,{dy:4}); m.obj('plant',11.6,2,{dy:4});
    m.obj('bench',4.2,2,{dy:3}); m.obj('bench',7.3,2,{dy:3});
    [['k4',4,6.6,2],['crush',6.2,4.6,0],['k2',8.8,6.2,0],['k3',12.6,4.6,2],['k1',14.6,4.8,1]].forEach(k=>m.npc(k[0],k[0],k[1],k[2],{ dir:k[3], hint:!f.res, interact:hi }));
    m.zone(2,9,1,1,async()=>{ await G.go('town',{x:8,y:9.3,dir:0}); G.objective(objText()); });
  }
};

/* ---------- music ---------- */
const P1 = { bpm:84,  beats:[0,1,2,3,4,5,6,7],             notes:[-3,0,4,0, 2,0,-1,-3] };
const P2 = { bpm:96,  beats:[0,1,2,2.5,3,4,5,6,6.5,7],     notes:[-3,0,4,2,0, 2,5,4,2,0] };
const P3 = { bpm:104, beats:[0,.5,1,2,3,3.5,4,5,6,7],      notes:[4,2,0,4, 5,4,2,0,-1,-3] };
const SHOW = { bpm:104, auto:true,
  beats:[0,1,2,2.5,3, 4,5,6, 8,9,10,10.5,11, 12, 16,17,18,18.5,19, 20,21,22, 24,25,26,26.5,27, 28],
  notes:[4,9,7,5,4, 2,5,4, 0,4,2,0,-1, -3, 4,9,7,5,4, 5,9,7, 5,4,2,0,-1, -3],
  durs: [1,1,.5,.5,1, 1,1,2, 1,1,.5,.5,1, 3, 1,1,.5,.5,1, 1,1,2, 1,1,.5,.5,1, 3] };

/* the lesson with Mum, at the music school */
async function lesson(){
  const f=F(), p=G.player, b=G.ent('bayan'), mum=G.ent('mum');
  if(f.lesson){ await G.say('c2.mum4','mum'); return; }
  AU.sfx('pick'); if(b){ b.hidden=true; b.interact=null; } p.carry='bayan'; await G.say('c2.bay1');
  await G.walk(p,5.5*16,5*16+10,50); p.dir=0;
  await G.say('c2.mum3','mum');
  G.objective(G.T('c2.hint')); AU.music(null);
  await G.rhythm(P1);
  AU.music('town'); if(mum) G.emote(mum,'heart',1600); await G.wait(700);
  await G.say('c2.mum4','mum');
  f.lesson=1; G.objective(objText());
}
G.scenes.music = {
  w:12, h:9, bg:'#1d1a2b', base:'floor', music:'town',
  build(m){
    const f=F();
    m.rect(0,0,12,2,'wallUni'); m.set(5,8,'mat'); m.rect(4,4,3,2,'rug');
    m.obj('win',2,1,{dx:1,dy:-3}); m.obj('win',5,1,{dx:1,dy:-3});
    m.obj('piano',8.4,2,{dy:6}); m.obj('plant',0.3,2,{dy:4});
    m.obj('table',0.6,6,{v:{metro:1}});
    m.obj('stool',5.1,5,{dy:-4});
    if(!f.lesson) m.obj('bayan',5,5,{ id:'bayan', dy:-9, z:6, hint:true, interact:lesson });
    m.npc('mum','mum',3.4,5.2,{ dir:2, interact:lesson });
    m.zone(5,8,1,1,async()=>{ await G.go('town',{x:24.4,y:9.3,dir:0}); G.objective(objText()); });
  }
};

/* evening practice at home, with Dad listening */
async function practice(e){
  const f=F(), p=G.player, dad=G.ent('dad');
  if(f.practiced) return;
  e.hint=false; e.interact=null;
  await G.walk(p,8.5*16,6*16+10,50); p.dir=0;
  await G.say('c2.dadn1');
  G.objective(G.T('c2.hint')); AU.music(null);
  await G.rhythm(P2);
  G.emote(dad,'dots',1200); await G.wait(900); await G.say('c2.dad1','dad');
  await G.say('c2.dadn2');
  await G.rhythm(P3);
  G.emote(dad,'dots',1800); await G.wait(1100); await G.say('c2.dad1','dad');
  await G.say(['c2.dadn3','c2.stage0']);
  f.practiced=1; G.objective(null);
  await G.fade(1,800); G.load('hall',{x:2,y:4,dir:2}); await G.fade(0,800);
  G.objective(G.T('c2.o.chair')); await G.say(['c2.st1','c2.st1b']);
}
G.scenes.bhome = {
  w:14, h:10, bg:'#1d1a2b', base:'floor', music:'town',
  build(m){
    const f=F();
    m.rect(0,0,14,2,'wallBar'); m.set(7,9,'mat'); m.rect(7,5,3,2,'rug');
    m.obj('win',3,1,{v:{night:1},dx:1,dy:-3}); m.obj('win',9,1,{v:{night:1},dx:1,dy:-3});
    m.obj('bed',0.4,4);
    m.obj('stove',11.6,3,{ v:{lit:1}, light:40, lightY:10 });
    m.obj('plant',5.2,2,{dy:4});
    m.obj('table',10.9,7,{v:{metro:1}});
    m.obj('stool',8.1,6,{ dy:-4, hint:!f.practiced, interact:practice });
    m.npc('mum','mum',6.6,6.2,{ dir:2 });
    m.npc('dad','dad',10.4,6,{ dir:1, interact: async e=>{ G.emote(e,'dots'); } });
    m.zone(7,9,1,1,async()=>{ await G.go('town',{x:15.4,y:9.3,dir:0}); G.objective(objText()); });
    G.tint='rgba(255,170,80,.08)';
  }
};

/* ---------- the competition ---------- */
G.scenes.hall = {
  w:16, h:10, bg:'#120f1c', base:'stage', music:'stage',
  build(m){
    m.rect(0,0,16,2,'curtain'); m.rect(0,6,16,4,'pit');
    for(let y=7;y<10;y++) for(let x=0;x<16;x++) m.obj('audience',x,y,{v:{seed:x*7+y},dx:(y%2)*4-2,id:'aud'+x+'_'+y});
    m.obj('chair',7.7,3,{ id:'chair', hint:true, dy:6, z:-14, interact:perform });
    m.npc('mum','mum',0.7,2.5,{ dir:2, light:20, lightY:10 });
    G.dark={a:.6,r:46};
  }
};
async function perform(e){
  const p=G.player, mum=G.ent('mum'); e.hint=false; e.interact=null;
  await G.walk(p,8*16,3*16+12,40); p.dir=0; p.sit=true;
  G.objective(G.T('c2.hint')); await G.wait(700);
  await G.rhythm(SHOW);
  G.objective(null); AU.sfx('applause');
  G.ents.forEach(a=>{ if(a.type==='audience'&&Math.random()<.4) G.emote(a,Math.random()<.5?'heart':'note',2600); });
  G.dark.a=.3; await G.wait(1600);
  await G.say('c2.st2'); p.sit=false;
  if(mum) G.emote(mum,'heart',3000);
  await G.say(['c2.c1','c2.c2','c2.c3','c2.end1','c2.end2']);
  await G.fade(1,900); p.carry=null;
  await G.nextChapter();
}

G.chapters[1] = { async start(){
  await G.card('c2.card','c2.sub',()=>{ G.load('town'); });
  await G.say(['c2.i1','c2.i2','c2.i3']);
  G.objective(objText());
} };
})();
