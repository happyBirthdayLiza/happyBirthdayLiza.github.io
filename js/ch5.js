/* Chapter 5 · The Storm */
(function(){
'use strict';
const G = window.G, AU = window.AU;

G.addText({
  'c5.card': ['Chapter 5 · The Storm', 'Глава 5 · Буря'],
  'c5.sub':  ['Two years ago.', 'Два года назад.'],
  'c5.i1':   ['Two years ago, your mum got sick.', 'Два года назад заболела мама.'],
  'c5.i2':   ["The doctors didn't know what it was. Neither did Dad.", 'Врачи не знали, что с ней. Папа тоже не знал.'],
  'c5.i3':   ['First there was one diagnosis. Then she only got worse.', 'Сначала поставили один диагноз. А ей становилось только хуже.'],
  'c5.door': ["You can't go in right now. You wait.", 'Сейчас туда нельзя. Ты ждёшь.'],
  'c5.b1':   ['You stayed at the hospital. All day. All night.', 'Ты оставалась в больнице. Весь день. Всю ночь.'],
  'c5.b2':   ['And someone had to keep the family going.', 'И кто-то должен был держать семью на плаву.'],
  'c5.b3':   ['So: two jobs.', 'Значит, две работы.'],
  'c5.o.sit':  ['Sit and wait', 'Сядь и жди'],
  'c5.o.j1':   ['Job one', 'Первая работа'],
  'c5.o.j2':   ['Job two', 'Вторая работа'],
  'c5.o.back': ['Back to the hospital', 'Обратно в больницу'],
  'c5.o.dad':  ['Sit down next to Dad', 'Сядь рядом с папой'],
  'c5.o.out':  ['Step outside', 'Выйди на улицу'],
  'c5.w1':   ['Job one. Done.', 'Первая работа. Сделано.'],
  'c5.w2':   ['Job two. Done.', 'Вторая работа. Сделано.'],
  'c5.busy': ['Not yet. There is still work to do.', 'Ещё рано. Работа ещё не сделана.'],
  'c5.again':['And then, again.', 'А потом снова.'],
  'c5.l2':   ['You were burning out.', 'Ты выгорала.'],
  'c5.l2b':  ['You cried. And you carried all of it on your shoulders anyway.', 'Ты плакала. И всё равно несла всё это на своих плечах.'],
  'c5.t.kindness':    ['Kindness kept you by her side.', 'Доброта держала тебя рядом с ней.'],
  'c5.t.resilience':  ['Resilience kept you on your feet.', 'Стойкость держала тебя на ногах.'],
  'c5.t.craft':       ['Your craft kept the family going.', 'Твоё мастерство кормило семью.'],
  'c5.t.persistence': ['Persistence: one more day. Then one more.', 'Упорство: ещё один день. И ещё один.'],
  'c5.t.friendship':  ['And your crew was still there.', 'И твои друзья никуда не делись.'],
  'c5.t.nature':      ['And your love for every living thing had someone new to look after.', 'И твоей любви ко всему живому появилось о ком заботиться.'],
  'c5.all':  ['Everything you had ever learned, you used.', 'Всё, чему ты когда-либо научилась, пригодилось.'],
  'c5.d0':   ['Dad is here.', 'Папа здесь.'],
  'c5.d1':   ['For the first time, he started to open up.', 'Впервые он начал открываться.'],
  'c5.d2':   ['You talked. Then you talked again. More and more often.', 'Вы поговорили. Потом ещё раз. И всё чаще и чаще.'],
  'c5.m1':   ['And slowly, Mum got better.', 'И понемногу маме становилось лучше.'],
  'c5.v0':   ['In the middle of that storm, you adopted a puppy that became your best friend.', 'Посреди этой бури ты взяла щенка, который стал твоим лучшим другом.'],
  'c5.v1':   ['A poodle the colour of autumn leaves. Varezhka.', 'Пудель цвета осенних листьев. Варежка.'],
  'c5.e1':   ['Recovery is slow. Nothing is back to normal yet.', 'Выздоровление идёт медленно. Ещё ничего не вернулось в норму.'],
  'c5.e2':   ['But it is getting better. And you and Dad talk now.', 'Но становится лучше. И вы с папой теперь разговариваете.'],
  'c5.e3':   ['You weathered the storm.', 'Ты выстояла в этой буре.']
});

const F = () => G.flags;
function objText(){ const f=F();
  if(f.stage===0) return G.T('c5.o.sit');
  if(f.stage===3) return G.T('c5.o.dad');
  if(f.stage>=4) return f.pup?null:G.T('c5.o.out');
  return G.T(f.next==='j1'?'c5.o.j1':f.next==='j2'?'c5.o.j2':'c5.o.back'); }
async function trait(id){
  const f=F(); G.hudGlow=id; AU.sfx('trait'); G.emote(G.player,'bang',900);
  f.r=(f.r||30)+10; f.sp=Math.min(1,(f.sp||.6)+.07); if(G.dark) G.dark.r=f.r; G.speedMul=f.sp;
  await G.say('c5.t.'+id); G.hudGlow=null;
}

G.scenes.ward = {
  w:16, h:6, bg:'#0e0d18', base:'lino', music:()=>F().stage>=4?'dawn':'storm',
  build(m){
    const f=F();
    m.rect(0,0,16,3,'wallHosp'); m.set(0,4,'mat');
    m.obj('win',2,2,{v:{night:f.stage<4},dy:-12}); m.obj('win',14,2,{v:{night:f.stage<4},dy:-12,dx:-4});
    m.obj('hdoor',11,2,{ id:'door', v:f.stage>=4?{open:1}:null, light:f.stage>=4?70:22, lightY:6, interact: async()=>{ if(F().stage<4) await G.say('c5.door'); } });
    m.obj('hbench',5,3,{ id:'bench', dy:-6, z:-12, hint:f.stage===0, interact:sit });
    if(f.stage===3) m.npc('dad','dadOld',6.19,2.75,{ dir:0, sit:true, solid:false, hint:true, interact:sit });
    m.zone(0,4,1,1,async()=>{ const f=F(); if(f.stage===0||f.stage===3){ G.player.x+=6; return; } await G.go('night',{x:3,y:6.6,dir:0}); G.objective(f.stage>=4?null:objText()); });
    m.spawn(3,4,2);
    G.dark = f.stage>=4 ? {a:.12,r:60,col:'60,40,30'} : {a:.5,r:52};
  }
};
async function sit(){
  const f=F(), p=G.player, bench=G.ent('bench'), dad=G.ent('dad');
  if(f.stage===0){
    bench.hint=false;
    await G.walk(p,bench.x+10,bench.y+4,40); p.x=bench.x+10; p.y=bench.y-2; p.dir=0; p.sit=true;
    await G.wait(1200); await G.say(['c5.b1','c5.b2','c5.b3']);
    p.sit=false; p.y=bench.y+6; f.stage=1; f.lap=1; f.next='j1'; G.objective(objText());
  } else if(f.stage===3){
    if(dad) dad.hint=false;
    await G.walk(p,bench.x+10,bench.y+4,36); p.x=bench.x+10; p.y=bench.y-2; p.dir=0; p.sit=true;
    await G.wait(1500); G.emote(dad,'dots',2200); await G.wait(1800);
    await G.say('c5.d1'); G.emote(p,'dots',1600); await G.wait(900); G.emote(dad,'heart',2400);
    await G.say('c5.d2');
    await G.fade(1,900); f.stage=4; p.sit=false;
    G.load('ward',{x:5,y:4,dir:2});
    G.ents.push({id:'dad',kind:'person',look:window.Art.looks.dadOld,x:107,y:56,dir:0,sit:true,solid:false});
    await G.fade(0,1200);
    await G.say('c5.m1'); G.objective(objText());
  }
}

G.scenes.night = {
  w:40, h:12, bg:'#12121f', base:'pave', music:()=>F().stage>=4?'dawn':'storm',
  build(m){
    const f=F(), dawn=f.stage>=4;
    m.rect(0,9,40,3,'asphalt'); [[4,10],[11,9],[12,9],[20,11],[27,10],[35,9]].forEach(p=>m.set(p[0],p[1],'puddle'));
    m.obj('panel',1,5,{v:{night:!dawn,cross:1,seed:11,lit:1,col:'#c9cdbe',col2:'#b0b5a4'}});
    m.obj('panel',5,5,{v:{night:!dawn,seed:12,col:'#c9cdbe',col2:'#b0b5a4'}});
    const cols=[['#8a7f8f','#6f6575'],['#7f8a8f','#657075'],['#8f8a7a','#757060'],['#7a8a80','#607066']];
    [9,12,15,18,21,24,27,30,33,36].forEach((x,i)=>{ const c=cols[i%4]; m.obj('facade',x,5,{v:{night:!dawn,col:c[0],col2:c[1],seed:i+20}}); });
    [7,13.5,19.5,25.5,29,37].forEach(x=>m.obj('lamp',x,8,{dy:-2,light:dawn?0:40,lightY:26}));
    const job=(n,tx)=>m.obj('jobdoor',tx,5,{ id:'job'+n, v:dawn?{off:1}:null, light:dawn?0:30, lightY:8, z:1, hint:!dawn&&f.next==='j'+n, interact: dawn?null:()=>work(n) });
    job(1,16.1); job(2,31.1);
    m.zone(2.6,6,1,.5,hospital);
    if(!dawn&&f.lap===2){
      const tz=(tx,next,id)=>{ if(f['t_'+id]) return; m.zone(tx,6,1,6,async()=>{ F()['t_'+id]=1; await trait(id); },{ once:true, when:()=>F().next===next }); };
      tz(7,'j1','kindness'); tz(11,'j1','resilience'); tz(23,'back','friendship');
      if(!f.t_all) m.zone(10,6,1,6,async()=>{ F().t_all=1; await G.say('c5.all'); },{ once:true, when:()=>F().next==='back'&&F().t_friendship });
    }
    if(dawn&&!f.pup){
      m.obj('kennel',8.1,6,{dy:2});
      m.dog('pup',9.2,6.95,{ puppy:true, hint:true, flip:false, interact: async e=>{ const f=F(); f.pup=1; G.objective(null);
        AU.sfx('bark'); G.emote(e,'heart',2200); await G.say('c5.v0');
        G.hudGlow='nature'; AU.sfx('trait'); await G.say('c5.t.nature'); G.hudGlow=null;
        G.follow(e); AU.sfx('bark'); await G.say('c5.v1');
        await G.say(['c5.e1','c5.e2','c5.e3']);
        await G.fade(1,1200); await G.nextChapter(); } });
    }
    G.weather = dawn ? null : 'rain';
    G.dark = dawn ? {a:.16,r:70,col:'70,30,50'} : {a:.74,r:f.r||(f.lap===2?30:62)};
    G.tint = dawn ? 'rgba(255,150,110,.14)' : null;
    G.speedMul = dawn ? 1 : (f.sp||(f.lap===2?.6:1));
  }
};
async function work(n){
  const f=F(); if(f.next!=='j'+n) return;
  const e=G.ent('job'+n); e.hint=false;
  await G.fade(1,350); for(let i=0;i<3;i++){ AU.sfx('chalk'); await G.wait(380); } await G.fade(0,350);
  await G.say('c5.w'+n);
  if(f.lap===2) await trait(n===1?'craft':'persistence');
  f.next = n===1?'j2':'back'; const o=G.ent('job2'); if(n===1&&o) o.hint=true;
  G.objective(objText());
}
async function hospital(){
  const f=F(), p=G.player;
  if(f.stage>=4) return;
  if(f.next!=='back'){ await G.say('c5.busy'); return; }
  if(f.lap===1){
    await G.say('c5.again'); await G.fade(1,600);
    f.lap=2; f.next='j1'; f.r=30; f.sp=.6; G.load('night',{x:3,y:6.9,dir:0}); await G.fade(0,600);
    await G.say(['c5.l2','c5.l2b']); G.objective(objText());
  } else {
    f.stage=3; await G.go('ward',{x:2,y:4,dir:2}); G.objective(objText()); await G.say('c5.d0');
  }
}

G.chapters[4] = { async start(){
  G.flags.stage=0;
  await G.card('c5.card','c5.sub',()=>{ G.load('ward'); });
  await G.say(['c5.i1','c5.i2','c5.i3']);
  G.objective(objText());
} };
})();
