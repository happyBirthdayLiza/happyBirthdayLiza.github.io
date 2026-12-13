/* Chapter 1 · The Village */
(function(){
'use strict';
const G = window.G, AU = window.AU, R = window.Art.R;

G.addText({
  'n.gran':  ['Grandma', 'Бабушка'],
  'c1.card': ['Chapter 1 · The Village', 'Глава 1 · Деревня'],
  'c1.sub':  ['Belarus. Summer.', 'Беларусь. Лето.'],
  'c1.i1':   ['You were born in a village in Belarus. A few houses. A few people.', 'Ты родилась в деревне в Беларуси. Несколько домов. Несколько человек.'],
  'c1.i2':   ['The summers were long, and there was nothing to do.', 'Лето было длинным, а делать было нечего.'],
  'c1.i3':   ['Well. Almost nothing.', 'Ну… почти нечего.'],
  'c1.obj':  ['A summer day', 'Летний день'],
  'c1.o.lib':  ['Library', 'Библиотека'],
  'c1.o.gran': ['Strays', 'Найдёныши'],
  'c1.o.for':  ['Forest', 'Лес'],
  'c1.o.home': ['Go home', 'Иди домой'],
  'c1.mum0': ["Bored? So am I. Come, let's read.", 'Скучно? Мне тоже. Давай почитаем.'],
  'c1.mumS': ['You run along. I want to finish this chapter.', 'Беги, гуляй. А я дочитаю главу.'],
  'c1.mumL': ['Shh. This is the good part.', 'Тсс. Тут самое интересное.'],
  'c1.dad1': ["Shashlik tonight. Don't go far.", 'Вечером шашлык. Далеко не уходи.'],
  'c1.bro1': ['Hey.', 'Привет.'],
  'c1.bro2': ['Your older brother. As children, the two of you were not especially close.', 'Твой старший брат. В детстве вы не были особенно близки.'],
  'c1.gr1':  ["Don't you worry about me. I can manage on my own.", 'Не беспокойся обо мне. Я сама справлюсь.'],
  'c1.gr2':  ['Grandma always insisted on doing everything herself.', 'Бабушка всегда всё делала сама и помощи не просила.'],
  'c1.gr6':  ['Tomorrow I am off to the forest. Mushrooms and berries will not pick themselves.', 'Завтра пойду в лес. Грибы да ягоды сами себя не соберут.'],
  'c1.st0':  ['A stray, thin and hungry. You could not just walk past.', 'Бездомыш, худой и голодный. Пройти мимо ты не могла.'],
  'c1.st1':  ['Mum and Dad would never allow it. So: the old bathhouse behind the house.', 'Мама с папой ни за что не разрешат. Значит, в старую баньку за домом.'],
  'c1.ban0': ['The old bathhouse. Nobody ever looks in here.', 'Старая банька. Сюда никто не заглядывает.'],
  'c1.ban9': ['Quiet rustling inside. Everyone is fed.', 'Внутри тихо шуршат. Все накормлены.'],
  'c1.an0':  ['In you go. Quiet now.', 'Заходи. Только тихо.'],
  'c1.an1':  ['You fed them and patched them up in secret.', 'Ты тайком их кормила и лечила.'],
  'c1.an2':  ['Somehow they never wanted to leave. Mum and Dad could not work out why.', 'И почему-то уходить они не хотели. Мама с папой никак не могли понять почему.'],
  'c1.an3':  ['One of your rescues even had her puppies at your place. That time you got a proper telling-off. Every puppy found a home.', 'Одна из твоих спасённых даже ощенилась у вас дома. Тогда тебе крепко влетело. А всех щенков пристроили.'],
  'c1.kind': ['It started here: you could never walk past someone who needed help.', 'Всё началось здесь: ты не умела пройти мимо того, кому нужна помощь.'],
  'c1.stork':['Storks. Every spring they come back to the same nest.', 'Аисты. Каждую весну они возвращаются в то же гнездо.'],
  'c1.stork2':['There were more storks in the village than people.', 'Аистов в деревне было больше, чем людей.'],
  'c1.bale': ['Fresh hay. The whole field smells of summer.', 'Свежее сено. Всё поле пахнет летом.'],
  'c1.well': ['The well. The water is cold even in July.', 'Колодец. Вода холодная даже в июле.'],
  'c1.for0': ['The forest behind the house. Grandma knows every mushroom spot in it.', 'Лес за домом. Бабушка знает в нём все грибные места.'],
  'c1.fl5':  ['Three mushrooms and two handfuls of blueberries. Not bad at all.', 'Три гриба и две горсти черники. Совсем неплохо.'],
  'c1.nat':  ['Field, forest, sky. You learned to love everything that grows.', 'Поле, лес, небо. Ты научилась любить всё, что растёт.'],
  'c1.lib0': ['The village library. Cool, quiet, and almost always empty.', 'Сельская библиотека. Прохладно, тихо и почти всегда пусто.'],
  'c1.b1':   ['One book.', 'Одна книга.'],
  'c1.b2':   ['Then another.', 'Потом ещё одна.'],
  'c1.b3':   ['Then the whole shelf.', 'Потом вся полка.'],
  'c1.bx':   ['You have read this one already. Twice.', 'Эту ты уже читала. Дважды.'],
  'c1.lib1': ['There was simply nothing else to do. Mum was bored too. So the two of you spent your summers here, reading.', 'Больше заняться было просто нечем. Маме тоже было скучно. И вы вдвоём проводили лето здесь, за книгами.'],
  'c1.lib2': ['And the world grew much bigger than the village.', 'И мир стал гораздо больше деревни.'],
  'c1.eve':  ['The sun is going down, and the air smells of smoke. Time to go home.', 'Солнце садится, и пахнет дымком. Пора домой.'],
  'c1.bbq1': ['That evening Dad lit the fire, and the whole family sat outside until dark.', 'В тот вечер папа разжёг мангал, и вся семья сидела во дворе дотемна.'],
  'c1.bbq2': ['Shashlik, smoke, everyone together. You loved those evenings.', 'Шашлык, дымок, все вместе. Ты очень любила такие вечера.'],
  'c1.p1':   ['Later that night, Mum and Dad talked for a long time.', 'А ночью мама с папой долго разговаривали.'],
  'c1.p2':   ["Dad didn't want to leave.", 'Папа не хотел уезжать.'],
  'c1.p3':   ['Mum convinced him: in a town, there would be more opportunities for you and your brother.', 'Мама его убедила: в городе у тебя и у брата будет больше возможностей.'],
  'c1.p4':   ['So you left the village. But its kindness and its fields went with you.', 'И вы уехали из деревни. Но её доброта и её поля уехали вместе с тобой.']
});

const F = () => G.flags;
function objText(){ const f=F(), b=v=>v?'☑ ':'☐ ';
  return G.T('c1.obj')+'\n'+b(f.lib)+G.T('c1.o.lib')+'   '+b(f.kind)+G.T('c1.o.gran')+(f.kind?'':' '+(f.hid||0)+'/3')+'   '+b(f.nat)+G.T('c1.o.for')+(f.nat||!f.fl?'':' '+f.fl+'/5'); }
async function check(){
  const f=F();
  if(f.eve){ G.objective(G.T('c1.o.home')); return; }
  G.objective(objText());
  if(f.lib&&f.nat&&f.kind&&G.sceneName==='village'){ f.eve=true; G.tint='rgba(255,120,40,.2)'; await G.say('c1.eve'); G.objective(G.T('c1.o.home')); }
}
/* storks on foot: step while walking, peck now and then while resting */
function storkWalk(x0,y0,x1,y1){ const w=G.wander(x0,y0,x1,y1,13);
  return (e,dt)=>{ w(e,dt); e.frame = e.moving ? (((G.t*4+e.y*.1)|0)%2) : (Math.sin(G.t*1.1+e.y)>.5?2:0); }; }
/* strays she brings home in secret */
const STRAYS = [['kitten',15.3,12.3,{col:'#e0a05a',col2:'#b8763a'},'meow'],['mutt',8.6,17.4,null,'bark'],['mutt',26.3,13.9,{col:'#e8eef4',col2:'#3e2731'},'bark']];
async function stray(e){
  const f=F(); f['s'+e.si]=1; e.hint=false; AU.sfx(e.snd); G.emote(e,'heart',1600);
  if(!f.seenSt){ f.seenSt=1; await G.say(['c1.st0','c1.st1']); }
  G.follow(e); const b=G.ent('banya'); if(b) b.hint=true;
}
async function banya(e){
  const f=F(), st=G.followers.filter(x=>x.stray);
  if(!st.length){ await G.say(f.kind?'c1.ban9':'c1.ban0'); return; }
  st.forEach(x=>{ G.unfollow(x); G.remove(x); }); e.hint=false; AU.sfx('door');
  f.hid=(f.hid||0)+st.length; G.objective(objText());
  if(f.hid<3){ await G.say('c1.an0'); return; }
  await G.say(['c1.an1','c1.an2','c1.an3']);
  f.kind=1; await G.give('kindness'); await G.say('c1.kind'); await check();
}
const storkSay = async()=>{ await G.say('c1.stork2'); };

G.scenes.village = {
  w:36, h:26, bg:'#2f6e3a', music:'village',
  build(m){
    const f=F();
    // forest along the top, with a glade behind the house
    m.rect(0,0,36,3,'thicket'); m.rect(1,1,12,2,'moss'); m.rect(0,3,14,3,'moss');
    for(let x=0;x<36;x++){
      if(x>=1&&x<=12){ m.obj('pine',x,0.5,{dx:-3+(x%3)*2,dy:(x%2)*4}); continue; }
      m.obj('pine',x,1,{dx:-3+(x%3),dy:(x%2)*5}); m.obj('pine',x,2,{dx:5-(x%2)*3,dy:6+(x%3)*2}); }
    [[1.2,2.4],[5.2,2.6],[8.6,2.2],[11.4,1.6],[3.3,4.7],[7.2,5.2],[10,4.6]].forEach(p=>m.obj('pine',p[0],p[1]));
    m.zone(0,1,14,5,async()=>{ const f=F(); if(f.seenFor||f.nat) return; f.seenFor=1; await G.say('c1.for0'); });
    if(!f.nat){ f.picked=f.picked||{};
      [['mushroom',3.9,1.9],['berry',7.6,1.6],['mushroom',10.8,2.5,{col:'#f79a2e',col2:'#ffc04a'}],['berry',2.1,4.5],['mushroom',12.2,4.6]].forEach((p,i)=>{ if(f.picked[i]) return;
        m.obj(p[0],p[1],p[2],{ v:p[3], bob:true, pickup: async()=>{ const f=F(); f.picked[i]=1; f.fl=(f.fl||0)+1; G.objective(objText());
          if(f.fl>=5){ await G.say('c1.fl5'); f.nat=1; await G.give('nature'); await G.say('c1.nat'); await check(); } } }); });
    }
    // road
    m.rect(0,13,36,2,'dirt'); m.rect(17,7,2,6,'dirt');
    m.rect(8,9,3,3,'soil');
    m.rect(2,19,5,4,'water'); m.rect(3,18,3,1,'water'); m.rect(3,23,3,1,'water');
    // library
    m.obj('library',15.5,6);
    m.zone(17,7,2,1,async()=>{ await G.go('library',{x:6,y:7,dir:3}); if(!F().seenLib){ F().seenLib=1; await G.say('c1.lib0'); const mm=G.ent('mum'); if(mm) G.emote(mm,'dots',900); await G.say('c1.mum0','mum'); } });
    // home, with Dad at the grill in the yard
    m.obj('house',4,11);
    [5,7,8,9,10].forEach(x=>m.obj('fence',x,12,{dy:-4}));
    m.obj('sunflower',7.2,11,{dy:2}); m.obj('sunflower',11.2,11); m.obj('sunflower',11.4,10,{dy:-4});
    m.obj('wood',0.3,10.3);
    m.obj('mangal',1.5,12,{ id:'mangal', dy:-1 });
    m.obj('banya',0.4,8.4,{ id:'banya', hint:G.followers.some(x=>x.stray), interact:banya });
    STRAYS.forEach((d,i)=>{ if(f['s'+i]) return; m.obj(d[0],d[1],d[2],{ v:d[3], stray:1, si:i, snd:d[4], hint:true, interact:stray }); });
    m.npc('dad','dad',2.6,12,{ dir:1, interact: async()=>{ await G.say('c1.dad1','dad'); } });
    m.npc('bro','brother',20.2,11.6,{ sit:true, solid:false, interact: async e=>{ const f=F(); await G.say('c1.bro1','bro'); if(!f.bro){ f.bro=1; await G.say('c1.bro2'); } } });
    // neighbours
    m.obj('house',24,11,{v:{wall:'#6f9fd8',wall2:'#5a86bd',crown:'#ffffff'}});
    [23,24,25,27].forEach(x=>m.obj('fence',x,12,{dy:-4,v:{col:'#e8eef4',col2:'#c0cbdc'}}));
    m.obj('mallow',22.6,11,{dy:2}); m.obj('mallow',27.3,11,{dy:3});
    m.obj('house',10,19,{v:{wall:'#7fb86a',wall2:'#68a055',crown:'#fee761'}});
    m.obj('bench',20,12,{dy:-6});
    m.obj('well',13,11,{ interact: async()=>{ await G.say('c1.well'); } });
    // the mown field, with round bales
    m.rect(28,3,8,9,'mown');
    [[28.6,4.6],[32.5,4.2],[30.6,7.2],[33.8,8.8],[29,10.4]].forEach(p=>m.obj('bale',p[0],p[1],{ interact: async()=>{ await G.say('c1.bale'); } }));
    // storks everywhere: the nest, the field, the pond, the sky
    m.obj('stork',21.5,11,{ interact: async()=>{ await G.say('c1.stork'); } });
    [[30,6],[33,6.5],[31.5,9.5]].forEach(p=>m.obj('storkw',p[0],p[1],{ update:storkWalk(452,64,556,184), interact:storkSay }));
    [[9,21],[12,21.6]].forEach(p=>m.obj('storkw',p[0],p[1],{ update:storkWalk(112,330,250,376), interact:storkSay }));
    m.obj('storkfly',30,8,{ z:4000, update(e,dt){ e.x-=24*dt; if(e.x<-60){ e.x=36*16+80+Math.random()*260; e.y=60+Math.random()*300; } } });
    // Grandma's vegetable garden
    for(let y=16;y<=22;y++) m.rect(27,y,7,1,(y%2)?'furrow':'veg');
    [27,28,29,31,32,33].forEach(x=>m.obj('fence',x,15,{dy:-2}));
    m.obj('sunflower',34.2,17); m.obj('sunflower',34.3,19); m.obj('sunflower',34.2,21);
    m.obj('bush',25.8,18); m.obj('bush',25.8,21);
    m.obj('basket',30.5,19,{ dy:-3 });
    m.npc('gran','gran',29.6,19,{ interact: async()=>{ const f=F();
      if(f.gran){ await G.say('c1.gr6','gran'); return; }
      f.gran=1; await G.say('c1.gr1','gran'); await G.say('c1.gr2'); await G.say('c1.gr6','gran'); } });
    // trees and greenery
    [[9,6],[22,6],[26.6,5],[26.8,8],[1,17],[7.5,17],[16,18],[20,20],[23,23],[17,24],[24.6,16],[35,15.5],[35,24],[25,24],[0.2,24],[14,24]].forEach((p,i)=>m.obj('birch',p[0],p[1],{dx:(i%3)*2}));
    [[19,17],[22,18],[8,24],[31,24.5]].forEach(p=>m.obj('bush',p[0],p[1]));
    [[1.4,19],[1.6,21],[7,20],[7.1,22],[2.5,23.6],[6.2,23.4]].forEach(p=>m.obj('reed',p[0],p[1]));
    [[14.6,12.2],[19.4,15.2],[22.6,15.4],[4.6,15.4],[16.2,15.6],[12.4,15.3],[23.4,16.4]].forEach(p=>m.obj('cornflower',p[0],p[1]));
    // going home
    m.zone(4,12,5,3,goHome,{ when:()=>F().eve, once:true });
    m.spawn(6,13,0);
    if(f.eve) G.tint='rgba(255,120,40,.2)';
  }
};

async function goHome(){
  const p=G.player; G.objective(null);
  await G.fade(1,600);
  let mum=G.ent('mum'); const dad=G.ent('dad'), fire=G.ent('mangal');
  if(!mum){ mum={id:'mum',kind:'person',look:window.Art.looks.mum,x:0,y:0,dir:1,solid:true}; G.ents.push(mum); }
  const put=(e,x,y,dir)=>{ if(!e) return; e.x=x; e.y=y; e.dir=dir; e.moving=false; e.path=null; if(e!==p) e.update=null; };
  if(mum) G.unfollow(mum);
  { const b=G.ent('bro'); if(b) b.sit=false; }
  put(dad,49.6,204,1); put(mum,80,209,1); put(G.ent('gran'),18,217,2); put(G.ent('bro'),38,224,3); put(p,60,226,3);
  G.trail=[];
  if(fire){ fire.light=70; fire.lightY=8; }
  G.tint='rgba(70,40,120,.2)'; G.dark={a:.5,r:0,col:'16,12,40'};
  await G.fade(0,800);
  await G.say(['c1.bbq1','c1.bbq2']);
  G.emote(p,'heart',2000); await G.wait(1500);
  if(mum) G.emote(mum,'dots',2200); await G.wait(900); if(dad) G.emote(dad,'dots',2200); await G.wait(1200);
  await G.say(['c1.p1','c1.p2']);
  if(mum) G.emote(mum,'heart',1800);
  await G.say(['c1.p3','c1.p4']);
  await G.fade(1,900);
  await G.nextChapter();
}

G.scenes.library = {
  w:12, h:9, bg:'#1d1a2b', base:'floor', music:'village',
  build(m){
    const f=F();
    m.rect(0,0,12,2,'wallLib'); m.set(6,8,'mat'); m.rect(5,5,2,1,'rug');
    m.obj('win',5,1,{v:{gold:1},dx:1,dy:-3}); m.obj('win',6,1,{v:{gold:1},dx:1,dy:-3});
    const book=(e,i)=>{ if(f['b'+i]) return; e.hint=true; e.interact=async()=>{ const f=F();
      if(f['b'+i]){ await G.say('c1.bx'); return; }
      f['b'+i]=1; e.hint=false; f.books=(f.books||0)+1; AU.sfx('pick'); await G.say('c1.b'+f.books);
      if(f.books>=3){ await G.say(['c1.lib1','c1.lib2']); f.lib=1; await G.say('c1.mumS','mum'); G.objective(objText()); } }; };
    [0,1,2,3,4,7,8,9,10,11].forEach(x=>{ const e=m.obj('shelf',x,2,{v:{seed:x+1}}); if(x===2) book(e,1); if(x===9) book(e,2); });
    [1,2].forEach(x=>m.obj('shelf',x,5,{v:{seed:x+20}}));
    [9,10].forEach(x=>{ const e=m.obj('shelf',x,5,{v:{seed:x+30}}); if(x===9) book(e,3); });
    m.obj('table',5.1,3,{v:{lamp:1},dy:4});
    // Mum was bored too: she is already here, reading
    m.npc('mum','mum',6,2.75,{ sit:true, interact: async()=>{ await G.say(F().lib?'c1.mumS':'c1.mumL','mum'); } });
    m.zone(6,8,1,1,async()=>{ await G.go('village',{x:17.5,y:8,dir:0}); await check(); });
  },
  over(g,cx,cy){ g.fillStyle='rgba(255,220,130,.13)';
    for(let i=0;i<26;i++){ g.fillRect(82-cx-i*.6,30-cy+i*3,34+i*1.2,3); } }
};

G.chapters[0] = { async start(){
  await G.card('c1.card','c1.sub',()=>{ G.load('village'); });
  await G.say(['c1.i1','c1.i2','c1.i3']);
  G.objective(objText());
} };
})();
