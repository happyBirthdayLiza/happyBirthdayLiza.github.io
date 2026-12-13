/* Chapter 4 · The First Job (a short interlude) */
(function(){
'use strict';
const G = window.G, AU = window.AU;

G.addText({
  'c4.card': ['Chapter 4 · The First Job', 'Глава 4 · Первая работа'],
  'c4.sub':  ['An interlude.', 'Интерлюдия.'],
  'c4.i1':   ['Your first job.', 'Твоя первая работа.'],
  'c4.i2':   ['And your first boss: rude, and openly dismissive.', 'И первый начальник: грубый и откровенно пренебрежительный.'],
  'c4.obj':  ['Get your work to his desk', 'Донеси работу до его стола'],
  'c4.cry1': ['You cried.', 'Ты плакала.'],
  'c4.cry2': ['And the next morning, you came back.', 'А на следующее утро пришла снова.'],
  'c4.e1':   ['It never got kinder. You simply did not stop.', 'Добрее не стало. Ты просто не остановилась.'],
  'c4.e2':   ['This is the thread through your whole life: it gets hard, and you keep going.', 'Это нить через всю твою жизнь: становится трудно, а ты идёшь дальше.']
});

const F = () => G.flags;
const KNOCK = [46,46,46,30,18,10,4];
let spawnT = 0;

G.scenes.office = {
  w:24, h:10, bg:'#1d1a2b', base:'carpet', music:'office',
  build(m){
    m.rect(0,0,24,2,'wallOff');
    [2,6,10,14,18].forEach(x=>m.obj('win',x,1,{dx:1,dy:-3}));
    [3,7,11,15].forEach((x,i)=>{ m.obj('odesk',x,3,{v:{mug:i%2,papers:(i+1)%2},dy:-4}); m.npc('w'+i,i%2?'worker1':'worker2',x+.8,1.9,{solid:false,dir:0}); });
    [3,7,11,15].forEach((x,i)=>{ m.obj('odesk',x,7,{v:{off:i===1,mug:(i+1)%2}}); m.npc('v'+i,i%2?'mate3':'mate1',x+.8,8.2,{solid:false,dir:3}); });
    m.obj('plant',0.2,3); m.obj('plant',22.8,3);
    m.obj('bossdesk',20.2,5,{dy:4});
    m.npc('boss','boss',22.6,4.4,{dir:1});
    m.zone(18.6,3,1,5,arrive,{once:true});
    m.spawn(1,4.6,2);
  },
  update(dt){
    const f=F(), p=G.player; if(!f.run) return;
    const words=G.ents.filter(e=>e.type==='word');
    if(!G.busy){
      spawnT-=dt;
      if(spawnT<=0){ spawnT = f.cried ? 1.5 : .95;
        const aim = Math.max(0,Math.min(2,Math.round((p.y-75)/16)));
        const lanes = f.cried ? [Math.random()<.6?aim:(Math.random()*3|0)] : [0,1,2];
        lanes.forEach(l=>G.ents.push({type:'word',kind:'obj',def:window.Art.obj.word,x:20*16,y:74+l*16,v:{k:Math.random()*3|0},z:30}));
        const boss=G.ent('boss'); if(boss) G.emote(boss,'bang',350); AU.sfx('tock'); }
    }
    for(const e of words){
      e.x-=(f.cried?58:74)*dt;
      if(e.x<-30){ G.remove(e); continue; }
      if(!G.busy&&Math.abs((e.x+13)-p.x)<15&&Math.abs((e.y-7)-(p.y-8))<13){ G.ents.filter(w=>w.type==='word'&&Math.abs(w.x-e.x)<4).forEach(G.remove); hit(); break; }
    }
  }
};
function hit(){
  const f=F(), p=G.player; f.hits=(f.hits||0)+1;
  const k=KNOCK[Math.min(KNOCK.length-1,f.hits-1)];
  AU.sfx('hit'); G.shake(k>10?260:120);
  G.run(async()=>{
    if(k>0) await G.walk(p,Math.max(20,p.x-k),p.y,190); p.dir=2;
    if(f.hits===3){
      G.ents.filter(e=>e.type==='word').forEach(G.remove);
      AU.sfx('cry'); G.emote(p,'tear',2600); G.tint='rgba(20,20,60,.35)'; await G.wait(1500);
      await G.say('c4.cry1'); await G.fade(1,700); await G.wait(500); p.x=24; G.tint=null; await G.fade(0,700);
      await G.say('c4.cry2'); f.cried=1; spawnT=1;
    } else if(f.hits<3) G.emote(p,'tear',700);
  });
}
async function arrive(){
  const f=F(), p=G.player, boss=G.ent('boss'); f.run=false;
  G.ents.filter(e=>e.type==='word').forEach(G.remove); G.objective(null);
  await G.walk(p,19.4*16,p.y,50); p.dir=2; AU.sfx('pick'); G.emote(boss,'dots',1800); await G.wait(1400);
  await G.say('c4.e1');
  await G.give('persistence');
  await G.say('c4.e2');
  await G.fade(1,900); await G.nextChapter();
}

G.chapters[3] = { async start(){
  await G.card('c4.card','c4.sub',()=>{ G.load('office'); });
  await G.say(['c4.i1','c4.i2']);
  G.objective(G.T('c4.obj')); spawnT=.6; G.flags.run=true;
} };
})();
