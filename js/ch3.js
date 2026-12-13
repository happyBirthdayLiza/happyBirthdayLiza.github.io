/* Chapter 3 · St Petersburg */
(function(){
'use strict';
const G = window.G, AU = window.AU;

G.addText({
  'c3.card': ['Chapter 3 · St Petersburg', 'Глава 3 · Санкт-Петербург'],
  'c3.sub':  ['University. Computer science.', 'Университет. Информатика и IT.'],
  'c3.i1':   ['St Petersburg. Another country, canals, and a university.', 'Санкт-Петербург. Другая страна, каналы и университет.'],
  'c3.i2':   ['Some of your classmates arrived with a big head start.', 'Некоторые однокурсники пришли с большой форой.'],
  'c3.i3':   ['You arrived with everything Baranavichy had taught you.', 'А ты пришла со всем, чему тебя научили Барановичи.'],
  'c3.o.uni':    ['Go to class', 'Иди на пару'],
  'c3.o.notes':  ['Catch up: find the lecture notes', 'Догнать: собери конспекты'],
  'c3.o.board':  ['Back to the blackboard', 'Вернись к доске'],
  'c3.mates':    ['Classmates', 'Однокурсники'],
  'c3.you':      ['You', 'Ты'],
  'c3.p0':   ['Your maths professor gave you university-level problems when you had only just arrived.', 'Преподаватель математики давал тебе задачи вузовского уровня, когда ты только-только поступила.'],
  'c3.p1':   ['Solve it.', 'Решайте.'],
  'c3.p2':   ['You stare at the board. Nothing.', 'Ты смотришь на доску. Ничего.'],
  'c3.p3':   ["You won't make it in IT. Just go.", 'В IT у вас ничего не получится. Уходите.'],
  'c3.p4':   ["You didn't go.", 'Ты не ушла.'],
  'c3.b0':   ['A problem from far beyond the first year.', 'Задача далеко не для первого курса.'],
  'c3.b1':   ['Not yet. Catch up first.', 'Пока рано. Сначала нужно догнать.'],
  'c3.n3':   ['You are catching up. Faster than anyone expected.', 'Ты догоняешь. Быстрее, чем кто-либо ожидал.'],
  'c3.n6':   ['Caught up. Now, back to that blackboard.', 'Догнала. А теперь обратно к той доске.'],
  'c3.s1':   ['Line by line, the problem gives way.', 'Строчка за строчкой задача сдаётся.'],
  'c3.s2':   ['…Correct.', '…Верно.'],
  'c3.gb':   ['Record book', 'Зачётная книжка'],
  'c3.sub1': ['Mathematical analysis', 'Математический анализ'],
  'c3.sub2': ['Linear algebra', 'Линейная алгебра'],
  'c3.sub3': ['Programming', 'Программирование'],
  'c3.sub4': ['Algorithms', 'Алгоритмы'],
  'c3.sub5': ['Databases', 'Базы данных'],
  'c3.grade':['A', '5'],
  'c3.gb2':  ["After that: almost straight A's.", 'После этого почти одни пятёрки.'],
  'c3.craft':['He was wrong. You were only getting started.', 'Он ошибся. Ты только начинала.'],
  'c3.fb':   ["Don't listen to him. Here, take my notes.", 'Не слушай его. Держи мой конспект.'],
  'c3.fg':   ['We will have so much fun together!', 'Нам будет так весело вместе!'],
  'c3.f0':   ['And it was here that you began to find yourself.', 'И именно здесь ты начала находить себя.'],
  'c3.f1':   ['Coming with us?', 'Идёшь с нами?'],
  'c3.f1b':  ['Of course she is.', 'Конечно, идёт.'],
  'c3.f2':   ['A boy and a girl. Your crew.', 'Парень и девушка. Твоя компания.'],
  'c3.f3':   ['You are still in touch today.', 'Вы на связи и сегодня.'],
  'c3.e1':   ['St Petersburg gave you friends, and a strong start.', 'Петербург подарил тебе друзей и сильный старт.']
});

const F = () => G.flags;
const bar = n => '█'.repeat(n)+'░'.repeat(10-n);
function objText(){ const f=F();
  if(!f.told) return G.T('c3.o.uni');
  if((f.notes||0)<6) return G.T('c3.o.notes')+' '+(f.notes||0)+'/6\n'+G.T('c3.mates')+' '+bar(7)+'  '+G.T('c3.you')+' '+bar(Math.round(1+(f.notes||0)*1.5));
  if(!f.solved) return G.T('c3.o.board');
  return null; }
function note(m,i,tx,ty){ const f=F(); f.np=f.np||{}; if(!f.told||f.np[i]) return;
  m.obj('note',tx,ty,{ bob:true, pickup: async()=>{ F().np[i]=1; await gotNote(); } }); }
async function gotNote(){ const f=F(); f.notes=(f.notes||0)+1; G.objective(objText());
  if(f.notes===3) await G.say('c3.n3');
  if(f.notes===6){ await G.say('c3.n6'); const b=G.ent('board'); if(b) b.hint=true; } }
/* her two friends sit in the back row; he hands over the two missing sets of notes, she is just glad to have her */
async function friend(e){
  const f=F(), k='g_'+e.id;
  if(!f.told){ G.emote(e,'dots'); return; }
  e.dir=0;
  if(f[k]){ G.emote(e,'heart',1200); return; }
  f[k]=1; e.hint=false; G.emote(e,e.id==='boy'?'bang':'heart',1200);
  if(e.id==='boy'){ await G.say('c3.fb','boy'); AU.sfx('pick'); await gotNote(); await gotNote(); }
  else await G.say('c3.fg','girl');
  if(f.g_boy&&f.g_girl&&!f.friends){ f.friends=1; await G.say(['c3.f0','c3.f2','c3.f3']); await G.give('friendship'); G.objective(objText()); }
}

G.scenes.spb = {
  w:40, h:15, bg:'#27405e', base:'snowpave', music:'spb', weather:'snow',
  build(m){
    const f=F();
    m.rect(0,0,40,2,'snow'); m.rect(0,10,40,1,'granite'); m.rect(0,11,40,4,'canal');
    const cols=[['#e8b0a0','#c98f80'],['#e6d08a','#c9b26c'],['#a8c8d8','#88a8ba'],['#b8d0a8','#98b288'],['#e0c0d8','#c0a0b8'],['#f0d8b0','#d2ba92']];
    [0,3,6,17,20,23,26,29,32,35,38].forEach((x,i)=>{ const c=cols[i%cols.length]; m.obj('facade',x,6,{v:{col:c[0],col2:c[1],seed:i+2,snow:1,door:i%3===1}}); });
    m.obj('bare',9.3,6); m.obj('bare',16.2,6,{dx:-3});
    m.obj('classic',11,6,{v:{snow:1,seed:6}});
    for(let x=0;x<40;x++) m.obj('rail',x,10,{dy:-5});
    [8,18,27,36].forEach(x=>m.obj('lamp',x,9,{dy:2}));
    m.obj('bench',4.6,7,{dy:2}); m.obj('bench',24,7,{dy:2});
    m.zone(13,7,1,.5,async()=>{ await G.go('lecture',{x:8,y:9,dir:3}); });
    m.spawn(3,8,2);
  }
};

G.scenes.lecture = {
  w:16, h:11, bg:'#1d1a2b', base:'floor', music:'spb',
  build(m){
    const f=F();
    m.rect(0,0,16,2,'wallUni'); m.set(8,10,'mat');
    m.obj('win',1,1,{dx:1,dy:-3}); m.obj('win',13,1,{dx:9,dy:-3});
    m.obj('board',6,1,{ id:'board', v:f.solved?{solved:1}:null, dy:-2, hint:!!(f.told&&f.notes>=6&&!f.solved), interact:board });
    m.npc('prof','prof',11.2,2.6,{ dir:1, hint:!f.told, interact: async e=>{ const f=F();
      if(!f.told) await lesson(e); else if(!f.solved) G.emote(e,'dots'); else await G.say('c3.s2','prof'); } });
    [[2,5],[5.5,5],[9,5],[12.5,5],[2,7.5],[5.5,7.5],[9,7.5],[12.5,7.5]].forEach((p,i)=>m.obj('desk',p[0],p[1],{v:{paper:i%2}}));
    m.npc('m1','mate1',2.2,5.75,{dir:3,solid:false}); m.npc('m2','mate2',9.2,5.75,{dir:3,solid:false}); m.npc('m3','mate3',12.7,8.25,{dir:3,solid:false}); m.npc('m4','worker1',5.7,5.75,{dir:3,solid:false});
    m.npc('boy','boy',5.7,8.25,{ dir:f.g_boy?0:3, solid:false, hint:!!(f.told&&!f.g_boy), interact:friend });
    m.npc('girl','girl',9.2,8.25,{ dir:f.g_girl?0:3, solid:false, hint:!!(f.told&&!f.g_girl), interact:friend });
    note(m,0,7.6,6.4); note(m,1,2.4,9.2); note(m,2,14,3); note(m,3,13.8,9.4);
    m.zone(8,10,1,1,async()=>{ await G.go('spb',{x:13,y:7.7,dir:0}); G.objective(objText()); });
  }
};
async function lesson(prof){
  const f=F(), p=G.player;
  await G.say('c3.p0'); await G.say('c3.p1','prof');
  await G.walk(p,8*16,2*16+10,50); p.dir=3;
  await G.wait(900); G.emote(p,'dots',1500); await G.wait(1300);
  await G.say('c3.p2'); p.dir=2;
  await G.say('c3.p3','prof'); G.shake(250); await G.wait(700);
  await G.say('c3.p4');
  f.told=1; prof.hint=false; G.load('lecture',{x:8,y:2.7,dir:0}); G.objective(objText());
}
async function board(e){
  const f=F(), p=G.player;
  if(f.solved) return;
  if(!f.told){ await G.say('c3.b0'); return; }
  if((f.notes||0)<6){ await G.say('c3.b1'); return; }
  p.dir=3;
  for(let i=0;i<3;i++){ AU.sfx('chalk'); await G.wait(550); }
  e.v={solved:1}; e.hint=false; f.solved=1;
  await G.say('c3.s1'); const prof=G.ent('prof'); G.emote(prof,'dots',1500); await G.wait(1200); await G.say('c3.s2','prof');
  const rows=[1,2,3,4,5].map(i=>'<tr><td>'+G.T('c3.sub'+i)+'</td><td>'+G.T('c3.grade')+'</td></tr>').join('');
  const pn=G.panel('<div class="sheet"><h2>'+G.T('c3.gb')+'</h2><table class="gb">'+rows+'</table><div class="tap">'+G.T('ui.tap')+'</div></div>');
  for(const tr of pn.querySelectorAll('tr')){ await G.wait(420); tr.classList.add('on'); AU.sfx('pick'); }
  await G.waitAct(); G.panelClose();
  await G.say('c3.gb2');
  await G.give('craft'); await G.say('c3.craft');
  G.objective(null);
  const boy=G.ent('boy'), girl=G.ent('girl');
  if(boy){ boy.dir=0; G.emote(boy,'bang',1400); } await G.say('c3.f1','boy');
  if(girl){ girl.dir=0; G.emote(girl,'heart',1400); } await G.say('c3.f1b','girl');
  if(!f.friends){ f.friends=1; if(!f.g_girl){ f.g_girl=1; if(girl) girl.hint=false; await G.say('c3.fg','girl'); } await G.say(['c3.f0','c3.f2','c3.f3']); await G.give('friendship'); }
  await G.say('c3.e1'); await G.fade(1,900); await G.nextChapter();
}

G.chapters[2] = { async start(){
  await G.card('c3.card','c3.sub',()=>{ G.load('spb'); });
  await G.say(['c3.i1','c3.i2','c3.i3']);
  G.objective(objText());
} };
})();
