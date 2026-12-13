/* Chapter 6 · Opposite Ends of the World, and the birthday ending */
(function(){
'use strict';
const G = window.G, AU = window.AU, A = window.Art;

// The birthday message. English in both languages, as written.
const LETTER = "One year older and one year wiser.\n\nYou are an amazing person who life has burdened so much on you, and yet you persisted through it all. You are wonderful, you are beautiful, and you have an incredibly warm soul.\n\nI wish you a very happy 30th birthday, wishing you to be forever young and beautiful, and wishing that life gets easier and easier as time progresses.\n\nBe well!";
const LOVE_LINE = 'Forever Yours';
const SIGNATURE = ['Steven', 'Steven'];

G.addText({
  'c6.card': ['Chapter 6 · Opposite Ends of the World', 'Глава 6 · Два конца света'],
  'c6.sub':  ['Last year, until today.', 'С прошлого года и до сегодня.'],
  'c6.s0':   ['Last year. An ordinary evening at home.', 'Прошлый год. Обычный вечер дома.'],
  'c6.s0b':  ['Just you, Varezhka and the couch.', 'Только ты, Варежка и диван.'],
  'c6.o.sofa': ['Sit down on the couch', 'Присядь на диван'],
  'c6.s2':   ['Your phone buzzes.', 'Жужжит телефон.'],
  'c6.i1':   ['Then you found a new job, at a startup called Lookstream.', 'Потом ты нашла новую работу в стартапе Lookstream.'],
  'c6.i2':   ['Fully remote. Long hours. A lot is asked of you.', 'Полностью удалённо. Долгие часы. С тебя много спрашивают.'],
  'c6.i3':   ['Your only office mate: Varezhka.', 'В офисе с тобой только Варежка.'],
  'c6.o.work': ['Get to work', 'За работу'],
  'c6.books':  ['Still surrounded by books.', 'Вокруг по-прежнему книги.'],
  'c6.sofa':   ["Varezhka's favourite spot.", 'Любимое место Варежки.'],
  'c6.w1':   ['You work. And work. And work.', 'Ты работаешь. И работаешь. И работаешь.'],
  'c6.w2':   ['It is late. Your phone buzzes again.', 'Уже поздно. Телефон снова жужжит.'],
  'c6.w3':   ['We were still talking.', 'Мы всё так же разговаривали.'],
  'c6.h1':   ['(This is the part where I come in.)', '(Тут в истории появляюсь я.)'],
  'c6.h2':   ['A language app. A stranger on the other side of the planet.', 'Приложение для изучения языков. Незнакомец с другого конца планеты.'],
  'c6.spb':  ['St Petersburg', 'Санкт-Петербург'],
  'c6.syd':  ['Sydney', 'Сидней'],
  'c6.km':   ['about 15,000 km', 'около 15 000 км'],
  'c6.h3':   ['Two people at opposite ends of the world started talking.', 'Два человека на противоположных концах света начали разговаривать.'],
  'c6.h4':   ["And didn't stop.", 'И уже не останавливались.'],
  'c6.h5':   ['Somewhere along the way, it became a connection that grew stronger and stronger.', 'И где-то по пути между нами возникла связь, которая становилась всё крепче.'],
  'c6.h6':   ['You call me Himbo. Affectionately. I think.', 'Ты зовёшь меня Химбо. Ласково. Кажется.'],
  'c6.h7':   ['And all that time you kept doing both: the demanding job, and us.', 'И всё это время ты успевала и то и другое: непростую работу и нас.'],
  'c6.cn':    ['China', 'Китай'],
  'c6.cnsub': ['Last month.', 'В прошлом месяце.'],
  'c6.c1':   ['Then, last month, we finally met. In China.', 'А в прошлом месяце мы наконец встретились. В Китае.'],
  'c6.c2':   ['That is me. Hi.', 'Это я. Привет.'],
  'c6.o.cn':   ['Together in China', 'Вместе в Китае'],
  'c6.o.bj':   ['Beijing', 'Пекин'],
  'c6.o.dd':   ['Dadong', '«Дадун»'],
  'c6.o.sh':   ['Shanghai', 'Шанхай'],
  'c6.o.ch':   ['Chips', 'Чипсы'],
  'c6.hp':   ['Universal Studios, Beijing. The Harry Potter ride.', 'Universal Studios в Пекине. Аттракцион по «Гарри Поттеру».'],
  'c6.hp2':  ['I think it was your favourite.', 'Кажется, он понравился тебе больше всех.'],
  'c6.duck': ['Dadong. Peking duck.', '«Дадун». Утка по-пекински.'],
  'c6.duck2':['You loved the food in China. This most of all.', 'Тебе очень понравилась китайская еда. А это больше всего.'],
  'c6.dis':  ['Shanghai. Disneyland, and the castle.', 'Шанхай. Диснейленд и тот самый замок.'],
  'c6.ph1':  ["I took your photo in front of the castle. It wasn't a particularly good one. Still working on it.", 'Я сфотографировал тебя на фоне замка. Вышло не особенно удачно. Всё ещё работаю над этим.'],
  'c6.ph2':  ['You chided me gently. I deserved it, ha.', 'Ты мягко меня пожурила. Заслужил, ха.'],
  'c6.chips1':['You love chips. So I brought you five bags.', 'Ты любишь чипсы. И я привёз тебе пять пачек.'],
  'c6.case0':['Your suitcase. Already full.', 'Твой чемодан. Уже полный.'],
  'c6.case1':['Five bags of chips, one full suitcase. Push!', 'Пять пачек чипсов, один полный чемодан. Дави!'],
  'c6.push': ['Press to push', 'Жми, чтобы утрамбовать'],
  'c6.case2':['Everything fit. Then we put it on the scale.', 'Влезло всё. А потом мы поставили чемодан на весы.'],
  'c6.case2b':['Overweight.', 'Перевес.'],
  'c6.case3':['So we moved the extra kilos into a carry-on, laughing.', 'И мы, смеясь, переложили лишние килограммы в ручную кладь.'],
  'c6.n1':   ['Not everything on that trip went to plan. Nothing in life does.', 'Не всё в этой поездке пошло по плану. В жизни вообще так не бывает.'],
  'c6.n2':   ['But there were so many good moments. I am keeping all of them.', 'Но было столько хороших моментов. Я храню их все.'],
  'c6.today':    ['Today', 'Сегодня'],
  'c6.todaysub': ['13 December', '13 декабря'],
  'c6.b1':   ['Which brings us to today.', 'И вот мы добрались до сегодня.'],
  'c6.o.cake': ['The cake', 'Торт'],
  'c6.b2':   ['Make a wish.', 'Загадай желание.'],
  'c6.hb':   ['Happy birthday, Lizzie!', 'С днём рождения, Лиззи!'],
  'c6.again':['Play again', 'Сыграть ещё раз']
});

const F = () => G.flags;
const HB = { notes:[-5,-5,-3,-5,0,-1, -5,-5,-3,-5,2,0, -5,-5,7,4,0,-1,-3, 5,5,4,0,2,0],
             durs: [.75,.25,1,1,1,2, .75,.25,1,1,1,2, .75,.25,1,1,1,1,2, .75,.25,1,1,1,3] };

/* ---------- home ---------- */
G.scenes.home = {
  w:14, h:9, bg:'#1d1a2b', base:'floor', music:()=>F().party?null:'home',
  build(m){
    const f=F();
    m.rect(0,0,14,2,'wallHome'); m.rect(4,5,4,2,'rug');
    m.obj('win',6,1,{v:{night:!!f.night},dx:6,dy:-3}); m.obj('win',8,1,{v:{night:!!f.night},dx:6,dy:-3});
    m.obj('bookcase',0.5,2,{ interact: async()=>{ await G.say('c6.books'); } });
    m.obj('plant',4.6,2);
    m.obj('sofa',0.4,7,{ hint:!f.met&&!f.party, interact: async e=>{ if(F().met||F().party) await G.say('c6.sofa'); else await meet(e); } });
    m.obj('hdesk',10.8,3,{ id:'laptop', dy:-2, hint:!!f.met&&!f.worked, interact:(f.met&&!f.worked)?work:null });
    if(f.party){
      m.obj('table',5.1,5,{v:{cloth:1},dy:2});
      m.obj('cake',5,5,{ id:'cake', v:{lit:1}, dy:-8, z:12, hint:true, light:46, lightY:14, interact:wish });
      // her two friends from university are here too
      const cheer=async e=>{ G.emote(e,'heart',1400); };
      m.npc('boy','boy',3.7,5.6,{ dir:2, interact:cheer }); m.npc('girl','girl',8.4,5.6,{ dir:1, interact:cheer });
      [['#e43b44',1,4],['#feae34',12.2,5],['#3f6fd8',9,2.4],['#63c74d',12.6,2.6],['#b55088',3.4,4.2]].forEach(b=>m.obj('balloon',b[1],b[2],{v:{col:b[0]},bob:true}));
      G.dark={a:.5,r:38};
    } else if(f.night){ G.tint='rgba(30,30,90,.2)'; }
    m.spawn(6,6,0);
  }
};
const squig = (w,rows) => { let s=''; for(let r=0;r<(rows||1);r++){ const ww=r===(rows||1)-1?w:w+30; let d='M3 6'; for(let x=0;x<ww-10;x+=10) d+=' q 2.5 -7 5 0 t 5 0';
  s+='<svg width="'+ww+'" height="12" viewBox="0 0 '+ww+' 12"><path d="'+d+'" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'; } return s; };
const WORLD = [
 '........................................',
 '....###.......#..######################.',
 '...#####....###.#######################.',
 '...######...##.########################.',
 '....#####.....#######################...',
 '.....###......####.##############.#.....',
 '.....##.......#####.############........',
 '......##.....#######..########..........',
 '.......###...#######...###.##...........',
 '.......####...######....#...#...........',
 '.......#####...####..........##.........',
 '........####...####...........#..#......',
 '........###....###.............####.....',
 '........##.....##.............######....',
 '........##......#.............######....',
 '........#......................##.#.....',
 '........................................'];
function drawWorld(c,t){
  const g=c.getContext('2d'); g.imageSmoothingEnabled=false; g.fillStyle='#124e89'; g.fillRect(0,0,160,68);
  for(let y=0;y<WORLD.length;y++) for(let x=0;x<40;x++) if(WORLD[y][x]==='#'){ g.fillStyle=(x+y)%5?'#3e8948':'#63c74d'; g.fillRect(x*4,y*4,4,4); }
  const a=[78,10], b=[136,56];
  for(let i=0;i<=40;i++){ const k=i/40; if(k>t) break; if(i%2) continue; const x=a[0]+(b[0]-a[0])*k, y=a[1]+(b[1]-a[1])*k-Math.sin(k*Math.PI)*16; g.fillStyle='#fee761'; g.fillRect(x|0,y|0,2,2); }
  g.fillStyle='#fff'; g.fillRect(a[0]-2,a[1]-2,5,5); g.fillStyle='#e43b44'; g.fillRect(a[0]-1,a[1]-1,3,3);
  if(t>=1){ g.fillStyle='#fff'; g.fillRect(b[0]-2,b[1]-2,5,5); g.fillStyle='#e43b44'; g.fillRect(b[0]-1,b[1]-1,3,3); }
}
/* we met first: an evening on the couch */
async function meet(e){
  const f=F(), p=G.player; if(f.met) return; e.hint=false; G.objective(null);
  await G.walk(p,e.x+19,e.y-4,50); p.dir=0; p.sit=true; e.z=-30;
  await G.wait(900);
  AU.sfx('buzz'); G.emote(p,'bang',900); await G.wait(800);
  await G.say(['c6.s2','c6.h1']);
  // the chat
  const pn=G.panel('<div class="phone"><div class="bar"><i></i><b>HelloTalk</b></div><div class="chat">'+
    '<div class="bub them">'+squig(120)+'</div><div class="bub me">'+squig(80)+'</div><div class="bub them">'+squig(130,2)+'</div>'+
    '<div class="bub me">'+squig(110)+'</div><div class="bub them">'+squig(60)+'</div><div class="bub me">'+squig(90,2)+'</div></div>'+
    '<div class="tap" style="color:#8b9bb4">'+G.T('ui.tap')+'</div></div>');
  for(const b of pn.querySelectorAll('.bub')){ await G.wait(650); b.classList.add('on'); AU.sfx('msg'); }
  await G.waitAct(); G.panelClose();
  await G.say('c6.h2');
  // the map
  const pm=G.panel('<div class="sheet"><div class="map"><canvas class="px" width="160" height="68"></canvas></div>'+
    '<div class="map-cap"><span>'+G.T('c6.spb')+'</span><span>'+G.T('c6.km')+'</span><span>'+G.T('c6.syd')+'</span></div><div class="tap">'+G.T('ui.tap')+'</div></div>');
  const cv=pm.querySelector('canvas');
  for(let i=0;i<=30;i++){ drawWorld(cv,i/30); if(!G.fast) await G.wait(55); } AU.sfx('msg');
  await G.waitAct(); G.panelClose();
  await G.say(['c6.h3','c6.h4']);
  // then the job
  await G.fade(1,700); p.sit=false; f.met=1; f.night=0; G.load('home',{x:6,y:6,dir:0}); await G.wait(300); await G.fade(0,700);
  await G.say(['c6.i1','c6.i2','c6.i3']);
  G.objective(G.T('c6.o.work'));
}
async function work(e){
  const f=F(), p=G.player; if(f.worked||!f.met) return; e.hint=false; G.objective(null);
  await G.walk(p,e.x+14,e.y+8,50); p.dir=3;
  for(let i=0;i<3;i++){ AU.sfx('chalk'); await G.wait(520); }
  await G.say('c6.w1');
  await G.fade(1,700); f.night=1; f.worked=1; G.load('home',{x:11.25,y:3.6,dir:3}); await G.wait(400); await G.fade(0,700);
  AU.sfx('buzz'); G.emote(p,'bang',900); await G.wait(800);
  await G.say(['c6.w2','c6.w3']); G.emote(p,'heart',1500);
  await G.say(['c6.h5','c6.h6','c6.h7']);
  // China
  await G.fade(1,800); G.followers=[]; p.look=A.looks.liza; f.cn=1;
  await G.card('c6.cn','c6.cnsub',()=>{ G.load('china'); });
  await G.say('c6.c1');
  const him=G.ent('him'); G.emote(him,'heart',1500); await G.say('c6.c2','him'); G.follow(him);
  G.objective(cnObj());
}

/* ---------- China ---------- */
function cnObj(){ const f=F(), b=v=>v?'☑ ':'☐ ';
  return G.T('c6.o.cn')+'\n'+b(f.hp)+G.T('c6.o.bj')+'  '+b(f.duck)+G.T('c6.o.dd')+'  '+b(f.dis)+G.T('c6.o.sh')+'  '+b(f.case)+G.T('c6.o.ch')+(f.case?'':' '+(f.chips||0)+'/5'); }
/* the recurring bad photo: one flash, two lines */
async function photo(){
  const p=G.player, him=G.ent('him'), t=G.tint;
  AU.sfx('tick'); G.tint='rgba(255,255,255,.85)'; await G.wait(130); G.tint=t;
  await G.say('c6.ph1');
  G.emote(p,'bang',1400); if(him) G.emote(him,'dots',1400);
  await G.say('c6.ph2'); G.emote(p,'heart',1400);
}
async function cnCheck(){
  const f=F(); G.objective(cnObj());
  if(f.hp&&f.duck&&f.dis&&f.case){ await G.wait(400); await G.say(['c6.n1','c6.n2']); await ending(); }
}
G.scenes.china = {
  w:48, h:12, bg:'#8a2a2a', base:'cpave', music:'china',
  build(m){
    const f=F();
    m.rect(0,7,48,2,'redpave');
    m.obj('wizard',2,6,{ hint:!f.hp, interact: async e=>{ if(F().hp) return; F().hp=1; e.hint=false; await G.say(['c6.hp','c6.hp2']); await photo(); await cnCheck(); } });
    m.obj('shop',13,6);
    m.obj('ducktable',14.2,7,{ dy:8, hint:!f.duck, interact: async e=>{ if(F().duck) return; F().duck=1; e.hint=false; G.emote(G.player,'heart',1500); await G.say(['c6.duck','c6.duck2']); await cnCheck(); } });
    m.obj('fairy',24,6,{ hint:!f.dis, interact: async e=>{ if(F().dis) return; F().dis=1; e.hint=false; await G.say('c6.dis'); await cnCheck(); } });
    [0.6,8.4,11.6,18.2,22.4,30.4,34,45].forEach(x=>m.obj('lantern',x,6,{dy:4}));
    [[9.6,5],[19.6,5],[32,5],[36,4.6],[41,5],[44.5,4.8],[7,11.3],[21,11.3],[33,11.5],[46,11.2]].forEach(p=>m.obj('ginkgo',p[0],p[1]));
    m.obj('bench',39.5,6,{dy:2});
    m.obj('scale',39.7,8,{ id:'scale', v:f.case?{over:1}:null });
    m.obj('suitcase',41,8,{ id:'case', hint:!f.case, interact:suitcase });
    if(f.case) m.obj('carryon',42.4,8);
    if(!f.case){ f.cp=f.cp||{};
      [[36,9.4],[38,7.4],[43.5,9.8],[45,7.6],[40,10.4]].forEach((p,i)=>{ if(f.cp[i]) return;
        m.obj('chips',p[0],p[1],{ bob:true, pickup: async()=>{ const f=F(); f.cp[i]=1; f.chips=(f.chips||0)+1; G.objective(cnObj()); if(f.chips===1) await G.say('c6.chips1'); } }); });
    }
    m.npc('him','steven',5.4,8,{ dir:1, solid:false });
    m.spawn(3,8,2);
  }
};
function pushGame(){ return new Promise(res=>{ if(G.fast){ res(); return; } let n=0;
  G.mini={ update(){}, draw(){}, onAct(){ n++; AU.sfx('hit'); G.shake(140); G.objective(G.T('c6.push')+' '+n+'/5'); if(n>=5){ G.mini=null; res(); } } }; }); }
async function suitcase(e){
  const f=F(); if(f.case) return;
  if((f.chips||0)<5){ await G.say('c6.case0'); return; }
  await G.say('c6.case1');
  // he comes to stand right beside her while she packs
  const p=G.player, hm=G.ent('him');
  if(hm){ G.unfollow(hm); const side=hm.x<p.x?-1:1; await G.walk(hm,p.x+side*13,p.y,70); hm.moving=false; hm.dir=p.dir; }
  G.objective(G.T('c6.push')+' 0/5');
  await pushGame();
  AU.sfx('pick'); e.hint=false; f.case=1; await G.wait(500);
  await G.say('c6.case2');
  const sc=G.ent('scale'); if(sc) sc.v={over:1}; AU.sfx('buzz'); G.shake(200); await G.wait(700);
  await G.say('c6.case2b');
  G.ents.push({type:'carryon',kind:'obj',def:A.obj.carryon,x:42.4*16,y:9*16}); AU.sfx('pick');
  G.emote(p,'heart',1600); if(hm) G.emote(hm,'heart',1600);
  await G.say('c6.case3');
  if(hm) G.follow(hm);
  await cnCheck();
}

/* ---------- birthday ---------- */
async function ending(){
  const f=F(), p=G.player;
  await G.fade(1,900); G.objective(null);
  G.followers=[G.newVarezhka({hat:true})]; p.look=A.looks.lizaHome; f.party=1; f.night=1;
  await G.card('c6.today','c6.todaysub',()=>{ G.load('home',{x:6,y:7.2,dir:3}); });
  await G.say('c6.b1'); G.objective(G.T('c6.o.cake'));
}
async function wish(e){
  const p=G.player; e.hint=false; e.interact=null; G.objective(null);
  await G.say('c6.b2'); await G.wait(700);
  AU.sfx('blow'); await G.wait(500); e.v=null; e.light=0; G.dark.a=.62; await G.wait(1100);
  G.dark=null; G.tint='rgba(255,200,120,.08)'; G.confetti=true; AU.sfx('trait');
  const v=G.followers[0]; if(v){ AU.sfx('bark'); G.emote(v,'heart',4000); } G.emote(p,'heart',4000);
  ['boy','girl'].forEach(id=>{ const fr=G.ent(id); if(fr) G.emote(fr,'heart',4000); });
  const dur=AU.tune(HB.notes,HB.durs,112); await G.wait(Math.max(2500,dur*1000-1500));
  try{ localStorage.removeItem('lizaveta-save-v1'); }catch(err){}
  const pn=G.panel('<div class="sheet"><div class="hb">'+G.T('c6.hb')+'</div><div class="letter">'+LETTER.replace(/</g,'&lt;')+
    (LOVE_LINE?'\n\n'+LOVE_LINE:'')+'<div class="sig">— '+G.T('c6.sig')+'</div></div>'+
    '<div style="text-align:center;margin-top:16px"><button class="btn alt" id="again">'+G.T('c6.again')+'</button></div></div>');
  pn.querySelector('#again').addEventListener('click',()=>{ G.confetti=false; G.toTitle(); });
}
G.addText({ 'c6.sig': SIGNATURE });

G.chapters[5] = { async start(){
  await G.card('c6.card','c6.sub',()=>{ G.flags.night=1; G.load('home'); });
  await G.say(['c6.s0','c6.s0b']);
  G.objective(G.T('c6.o.sofa'));
} };
})();
