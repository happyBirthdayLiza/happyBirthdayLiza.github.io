/* Boot, title screen, chapter flow. Shared text lives here; each chapter file holds its own lines. */
(function(){
'use strict';
const G = window.G, A = window.Art, AU = window.AU, $ = id => document.getElementById(id);

// Every line is [English, Russian].
G.addText({
  'ui.title':   ['LIZAVETA', 'ЛИЗАВЕТА'],
  'ui.sub':     ['Thirty Years, Seen through My Eyes', 'Тридцать лет моими глазами'],
  'ui.start':   ['Start', 'Начать'],
  'ui.cont':    ['Continue', 'Продолжить'],
  'ui.hintK':   ['Move: arrows or WASD · Act: Space', 'Движение: стрелки или WASD · Действие: пробел'],
  'ui.hintT':   ['Drag anywhere to move · tap the button to act', 'Веди пальцем, чтобы идти · кнопка для действия'],
  'ui.gained':  ['With you now', 'Теперь с тобой'],
  'ui.tap':     ['tap or press space', 'нажми или пробел'],
  'n.mum':  ['Mum', 'Мама'], 'n.dad': ['Dad', 'Папа'], 'n.bro': ['Brother', 'Брат'],
  'n.prof': ['Professor', 'Профессор'], 'n.boss': ['Boss', 'Начальник'],
  'n.boy':  ['Friend', 'Друг'], 'n.girl': ['Friend', 'Подруга'], 'n.him': ['Himbo', 'Химбо'],
  't.kindness':    ['Kindness', 'Доброта'],
  't.nature':      ['Love of nature', 'Любовь к природе'],
  't.resilience':  ['Resilience', 'Стойкость'],
  't.craft':       ['Craft', 'Мастерство'],
  't.friendship':  ['Friendship', 'Дружба'],
  't.persistence': ['Persistence', 'Упорство']
});

const SAVE = 'lizaveta-save-v1';
const TRAITS_BY = [['kindness','nature'],['resilience'],['craft','friendship'],['persistence'],[],[]];
const LOOK_BY = ['lizaKid','lizaTeen','liza','liza','liza','lizaHome'];
G.newVarezhka = o => Object.assign({id:'varezhka',kind:'dog',x:0,y:0,solid:false},o||{});

G.startChapter = async function(i){
  if(i>=G.chapters.length||!G.chapters[i]) i=0;
  G.chapterIndex=i;
  try{ localStorage.setItem(SAVE,JSON.stringify({ch:i,lang:G.lang})); }catch(e){}
  G.traits=[]; for(let k=0;k<i;k++) TRAITS_BY[k].forEach(t=>G.traits.push(t));
  G.flags={}; G.followers=[]; G.confetti=false; G.hudGlow=null; G.objective(null); G.panelClose();
  G.player.look=A.looks[LOOK_BY[i]]; G.player.carry=null; G.player.sit=false;
  if(i>=5) G.followers.push(G.newVarezhka());
  await G.chapters[i].start();
};
G.nextChapter = () => G.startChapter(G.chapterIndex+1);

function paintTitle(){
  $('title-h').textContent=G.T('ui.title'); $('title-p').textContent=G.T('ui.sub');
  $('btn-start').textContent=G.T('ui.start'); $('btn-cont').textContent=G.T('ui.cont');
  $('hint').textContent=G.T(document.body.classList.contains('touch')?'ui.hintT':'ui.hintK');
  document.querySelectorAll('#lang button').forEach(b=>b.classList.toggle('sel',b.dataset.l===G.lang));
  document.documentElement.lang=G.lang; document.title=G.T('ui.title')[0]+G.T('ui.title').slice(1).toLowerCase();
}
function titleArt(){
  const c=$('title-art'), g=c.getContext('2d'); g.imageSmoothingEnabled=false; g.clearRect(0,0,96,40);
  g.drawImage(A.objSprite('birch',null,0),4,-10); g.drawImage(A.objSprite('pine',null,0),72,-12);
  g.drawImage(A.person(A.looks.liza,0,0),34,14); g.drawImage(A.dog({frame:0,flip:false}),50,23);
  g.drawImage(A.objSprite('cornflower',null,0),22,26); g.drawImage(A.objSprite('cornflower',null,0),66,27);
}

addEventListener('DOMContentLoaded',()=>{
  const q=new URLSearchParams(location.search);
  let save=null; try{ save=JSON.parse(localStorage.getItem(SAVE)||'null'); }catch(e){}
  if(save&&save.lang) G.lang=save.lang;
  if(q.get('lang')) G.lang=q.get('lang');
  if(q.get('fast')) G.fast=true;
  G.boot(); titleArt(); paintTitle();
  document.querySelectorAll('#lang button').forEach(b=>b.addEventListener('click',()=>{ G.lang=b.dataset.l; paintTitle(); }));
  const begin=i=>{ AU.init(); $('title').classList.add('off'); G.running=true; G.run(()=>G.startChapter(i)); };
  $('btn-start').addEventListener('click',()=>begin(0));
  if(save&&save.ch>0&&save.ch<G.chapters.length){ const b=$('btn-cont'); b.style.display=''; b.addEventListener('click',()=>begin(save.ch)); }
  if(q.get('ch')) begin(Math.max(0,parseInt(q.get('ch'),10)-1));
});
G.toTitle = function(){ G.running=false; G.objective(null); G.panelClose(); AU.music(null); AU.rain(false); $('fade').style.opacity=0; $('title').classList.remove('off'); paintTitle(); };
})();
