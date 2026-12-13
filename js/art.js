/* Pixel art, drawn in code. No image files. */
(function(){
'use strict';
const A = window.Art = {};
const cache = {};
const mk = A.mk = (w,h)=>{ const c=document.createElement('canvas'); c.width=w; c.height=h; return c; };
const R = A.R = (g,c,x,y,w,h)=>{ g.fillStyle=c; g.fillRect(Math.round(x),Math.round(y),w,h); };
const H = A.hash = (x,y,s)=>{ let n=Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul((s|0)+1,1274126177);
  n=Math.imul(n^(n>>>13),1274126177); return ((n^(n>>>16))>>>0)/4294967296; };
function S(g,rows,pal,ox,oy){ for(let y=0;y<rows.length;y++){ const r=rows[y]; for(let x=0;x<r.length;x++){ const c=pal[r[x]]; if(c){ g.fillStyle=c; g.fillRect(ox+x,oy+y,1,1); } } } }
function disc(g,c,cx,cy,r){ for(let y=-r;y<=r;y++){ const w=Math.round(Math.sqrt(r*r-y*y)); R(g,c,cx-w,cy+y,w*2+1,1); } }
function tri(g,c,cx,top,h,half){ for(let i=0;i<h;i++){ const w=Math.max(1,Math.round(half*(i+1)/h)); R(g,c,cx-w,top+i,w*2,1); } }
function line(g,c,x0,y0,x1,y1,t){ const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0)); for(let i=0;i<=n;i++){ R(g,c,x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,t||1,t||1); } }
A.sprite = function(key,w,h,fn){ let c=cache[key]; if(!c){ c=cache[key]=mk(w,h); fn(c.getContext('2d')); } return c; };

/* ---------- tiny 3x5 font (for the library sign) ---------- */
const F3 = {
  'Б':['###','#..','###','#.#','###'], 'І':['###','.#.','.#.','.#.','###'], 'Л':['.##','#.#','#.#','#.#','#.#'],
  'Я':['.##','#.#','.##','#.#','#.#'], 'Т':['###','.#.','.#.','.#.','.#.'], 'Э':['##.','..#','.##','..#','##.'],
  'К':['#.#','#.#','##.','#.#','#.#'], 'А':['.#.','#.#','###','#.#','#.#'],
  'Ш':['#.#.#','#.#.#','#.#.#','#.#.#','#####'], 'О':['###','#.#','#.#','#.#','###'], 'У':['#.#','#.#','.##','..#','##.'],
  'Ф':['.###.','#.#.#','#.#.#','.###.','..#..'], 'Е':['###','#..','##.','#..','###']
};
function text3(g,str,x,y,col){ for(const ch of str){ const f=F3[ch]; if(f){ S(g,f,{'#':col},x,y); x+=f[0].length+1; } else x+=4; } }

/* ============================================================
   TILES   draw(g, px, py, tx, ty, m)   m.get(tx,ty) -> tile name
   ============================================================ */
function nz(base,specks){ return function(g,x,y,tx,ty){ R(g,base,x,y,16,16);
  specks.forEach((s,si)=>{ for(let i=0;i<s[1];i++){ const rx=H(tx,ty,si*31+i*7)*(16-(s[2]||1))|0, ry=H(ty,tx,si*17+i*13+5)*(16-(s[3]||1))|0; R(g,s[0],x+rx,y+ry,s[2]||1,s[3]||1); } }); }; }
function planks(base,ln,alt){ return function(g,x,y,tx,ty){ R(g,base,x,y,16,16);
  for(let r=0;r<4;r++){ R(g,ln,x,y+r*4+3,16,1); const off=((r+ty*4)%2?5:12)+((tx*7)%3); R(g,ln,x+(off%16),y+r*4,1,3); if(alt&&H(tx,ty,r)>.6) R(g,alt,x+(H(tx,ty,r+9)*12|0),y+r*4+1,3,1); } }; }
function slabs(base,ln,specks){ const n=nz(base,specks||[]); return function(g,x,y,tx,ty){ n(g,x,y,tx,ty); R(g,ln,x,y+15,16,1); R(g,ln,x+((ty%2)?7:15),y,1,16); }; }
function wall(top,low,board){ return function(g,x,y,tx,ty,m){ R(g,top,x,y,16,16);
  const below=m.get(tx,ty+1); const isWall=below&&A.tiles[below]&&A.tiles[below].wall;
  if(!isWall){ if(low) R(g,low,x,y+6,16,10); R(g,board,x,y+13,16,3); R(g,'rgba(0,0,0,.18)',x,y+15,16,1); }
  else if(low&&m.get(tx,ty+2)&&!(A.tiles[m.get(tx,ty+2)]||{}).wall){ R(g,low,x,y+14,16,2); } }; }

A.tiles = {
  grass:   {draw:nz('#62b24a',[['#7cc95a',5,1,1],['#4c9a3e',4,1,2],['#58a843',2,2,1]])},
  thicket: {solid:true,draw:nz('#3f8a44',[['#357a3c',6,2,1],['#2f6e3a',4,1,2]])},
  meadow:  {draw:nz('#68b84e',[['#7cc95a',5,1,1],['#4c9a3e',3,1,2],['#ffffff',2,1,1],['#fee761',2,1,1],['#f6757a',1,1,1]])},
  moss:    {draw:nz('#4a9446',[['#3f8440',6,2,1],['#5aa650',4,1,1],['#8a6a40',2,2,1],['#2f6e3a',2,1,2]])},
  mown:    {draw(g,x,y,tx,ty){ nz('#84c455',[['#97d066',5,3,1],['#72b049',4,2,1],['#d9c46a',2,2,1]])(g,x,y,tx,ty); R(g,'#79b94d',x,y+((ty%2)?5:11),16,1); }},
  furrow:  {draw(g,x,y,tx,ty){ R(g,'#7a5236',x,y,16,16); R(g,'#63402a',x,y+15,16,1); R(g,'#8a6040',x,y,16,1); if(H(tx,ty,2)>.5) R(g,'#63402a',x+(H(tx,ty,3)*12|0),y+7,3,1); }},
  veg:     {draw(g,x,y,tx,ty){ R(g,'#7a5236',x,y,16,16); R(g,'#63402a',x,y+13,16,3); R(g,'#8a6040',x,y,16,1);
              const k=(ty>>1)%4;
              for(let i=0;i<2;i++){ const px=x+1+i*8+((tx+i)%2), py=y+3;
                if(k===0){ disc(g,'#7cc27a',px+3,py+4,3); R(g,'#b9e6a8',px+2,py+3,2,2); R(g,'#4f9a58',px+1,py+7,5,1); }
                else if(k===1){ R(g,'#3e8948',px+1,py+1,1,5); R(g,'#63c74d',px+3,py,1,6); R(g,'#3e8948',px+5,py+2,1,4); R(g,'#f77622',px+2,py+6,3,2); }
                else if(k===2){ R(g,'#3e8948',px+1,py+2,2,4); R(g,'#a22633',px+3,py+1,1,5); R(g,'#3e8948',px+4,py+2,2,4); R(g,'#8a2b4a',px+2,py+6,3,2); }
                else { disc(g,'#3e8948',px+3,py+4,3); R(g,'#63c74d',px+2,py+2,2,1); R(g,'#e43b44',px+1,py+4,2,2); R(g,'#e43b44',px+4,py+6,2,2); R(g,'#8a6240',px+3,py-2,1,4); } } }},
  dirt:    {draw:nz('#c9a26b',[['#b88d58',5,2,1],['#dbb884',4,1,1],['#a67c4c',2,1,1]])},
  soil:    {draw(g,x,y,tx,ty){ R(g,'#7a5236',x,y,16,16); for(let r=0;r<4;r++) R(g,'#63402a',x,y+r*4+3,16,1);
              for(let i=0;i<3;i++){ const px=x+2+i*5, py=y+1+((i+tx)%2)*8; R(g,'#3e8948',px,py,3,2); R(g,'#63c74d',px+1,py,1,1); } }},
  water:   {solid:true,water:true,draw:nz('#3b8fd0',[['#4fa3de',5,3,1],['#3482c2',4,2,1]])},
  floor:   {draw:planks('#b98654','#9c6c40','#c99862')},
  oldfloor:{draw:planks('#8d7257','#6f573f','#7d644b')},
  stage:   {draw:planks('#7a5038','#5e3b2a','#8a5c42')},
  rug:     {draw(g,x,y,tx,ty){ R(g,'#a22633',x,y,16,16); R(g,'#e43b44',x+2,y+2,12,12); R(g,'#feae34',x+7,y+7,2,2); R(g,'#feae34',x+3,y+3,1,1); R(g,'#feae34',x+12,y+12,1,1); R(g,'#feae34',x+12,y+3,1,1); R(g,'#feae34',x+3,y+12,1,1); }},
  mat:     {draw(g,x,y){ R(g,'#3a4466',x,y,16,16); R(g,'#5a6988',x+1,y+1,14,14); for(let i=0;i<4;i++) R(g,'#3a4466',x+1,y+3+i*3,14,1); }},
  asphalt: {draw:nz('#585d6a',[['#4d525e',6,2,1],['#666b78',5,1,1]])},
  puddle:  {draw(g,x,y,tx,ty){ nz('#585d6a',[['#4d525e',6,2,1]])(g,x,y,tx,ty); R(g,'#3a4c6e',x+2,y+5,12,6); R(g,'#3a4c6e',x+4,y+4,8,8); R(g,'#5a7aa8',x+5,y+6,4,1); }},
  pave:    {draw:slabs('#a3a7b0','#8b9099',[['#b0b4bc',3,2,1]])},
  autumn:  {draw:nz('#8a9a4a',[['#9aab55',4,1,1],['#76873e',4,1,2],['#f77622',2,2,1],['#feae34',2,1,1],['#b86f50',1,2,1]])},
  mud:     {draw:nz('#7d6a55',[['#6b5a47',6,2,1],['#8e7a63',4,1,1]])},
  snowpave:{draw:slabs('#c9d0da','#aeb7c4',[['#ffffff',7,3,1],['#e8eef4',5,2,2]])},
  snow:    {draw:nz('#eef2f7',[['#dbe4ee',6,2,1],['#ffffff',5,1,1]])},
  granite: {solid:true,draw(g,x,y,tx,ty){ slabs('#8b8f98','#6f737c',[['#9a9ea7',4,2,1]])(g,x,y,tx,ty); R(g,'#e8eef4',x,y,16,2); R(g,'#5a5e68',x,y+12,16,4); }},
  canal:   {solid:true,water:true,draw:nz('#27405e',[['#35557a',5,3,1],['#1e3350',4,2,1],['#c9d6e4',1,3,2]])},
  carpet:  {draw:nz('#5d6e8a',[['#55657f',8,1,1],['#687a97',6,1,1]])},
  lino:    {draw(g,x,y,tx,ty){ const a='#c9cdbe',b='#b9beab'; R(g,a,x,y,16,16); R(g,b,x,y,8,8); R(g,b,x+8,y+8,8,8); if(H(tx,ty,3)>.7) R(g,'#a7ad98',x+3,y+11,3,1); }},
  cpave:   {draw:slabs('#d6c9b0','#bfb197',[['#e2d7c0',3,2,1]])},
  redpave: {draw:slabs('#b55a44','#9a4636',[['#c56a52',3,2,1]])},
  wallLib: {solid:true,wall:true,draw:wall('#efe3c4','#d9c79c','#8a5c3a')},
  wallOld: {solid:true,wall:true,draw(g,x,y,tx,ty,m){ wall('#a9b0a4','#8d968a','#5e4a3a')(g,x,y,tx,ty,m); if(H(tx,ty,1)>.55) R(g,'#8f968b',x+(H(tx,ty,2)*10|0),y+(H(tx,ty,4)*8|0),4,3); if(H(tx,ty,6)>.8) R(g,'#7b8378',x+3,y+2,1,6); }},
  wallUni: {solid:true,wall:true,draw:wall('#e6dcc6','#bfae8a','#6b4a35')},
  wallOff: {solid:true,wall:true,draw:wall('#d5dbe6','#b5bfd0','#5a6988')},
  wallHosp:{solid:true,wall:true,draw:wall('#e9ece2','#9dbba3','#7f9d86')},
  wallBar: {solid:true,wall:true,draw(g,x,y,tx,ty,m){ wall('#cfdcc4','#aebfa2','#6b4a35')(g,x,y,tx,ty,m); if(y<16){ R(g,'#bccdb0',x+3,y+4,1,2); R(g,'#bccdb0',x+11,y+10,1,2); } }},
  wallHome:{solid:true,wall:true,draw:wall('#7c8757','#6b764a','#4a3526')},
  curtain: {solid:true,wall:true,draw(g,x,y,tx,ty){ R(g,'#a22633',x,y,16,16); for(let i=0;i<4;i++){ R(g,'#7a1c28',x+i*4+3,y,1,16); R(g,'#c0303c',x+i*4+1,y,1,16); } }},
  dark:    {solid:true,wall:true,draw(g,x,y){ R(g,'#1d1a2b',x,y,16,16); }},
  pit:     {solid:true,draw:nz('#221d30',[['#2a2438',4,2,1]])}
};

/* ============================================================
   PEOPLE
   ============================================================ */
const SK='#f0d2b0', SK2='#d8a888';
A.looks = {
  lizaKid:  {id:'lizaKid',  bh:5, lh:3, hair:'#6b4226', hair2:'#8a5a36', long:3, top:'#4b80ca', top2:'#3f6fb5', skirt:1, trim:'#ffffff', legs:SK, shoes:'#a22633', eye:'#2f6fb0', blush:1},
  lizaTeen: {id:'lizaTeen', bh:6, lh:4, hair:'#6b4226', hair2:'#8a5a36', long:4, top:'#b55088', top2:'#9a4274', skirt:1, legs:'#3a4466', shoes:'#262b44', eye:'#2f6fb0', blush:1},
  liza:     {id:'liza',     bh:7, lh:5, hair:'#6b4226', hair2:'#8a5a36', long:5, top:'#2f6b3a', top2:'#25562e', coat:1, legs:'#262b44', shoes:'#181425', eye:'#2f6fb0', blush:1, hoop:1},
  lizaHome: {id:'lizaHome', bh:7, lh:5, hair:'#6b4226', hair2:'#8a5a36', long:5, top:'#c0cbdc', top2:'#a5b2c6', legs:'#a22633', shoes:'#5b3a8a', eye:'#2f6fb0', blush:1, plaid:1},
  mum:      {id:'mum',      bh:7, lh:5, hair:'#8a6a4a', hair2:'#a08060', bun:1, top:'#b55088', top2:'#9a4274', skirt:1, legs:SK, shoes:'#3e2731'},
  mumOld:   {id:'mumOld',   bh:7, lh:5, hair:'#9a8a78', hair2:'#b0a090', bun:1, top:'#5a6988', top2:'#4a5878', skirt:1, legs:SK, shoes:'#3e2731'},
  gran:     {id:'gran',     bh:7, lh:4, hair:'#d4d8de', top:'#4f7a74', top2:'#3f645f', skirt:1, trim:'#4a3f5a', legs:'#4a3f5a', shoes:'#3e2731', kerchief:'#c0303c', apron:'#f1f0e4'},
  dad:      {id:'dad',      bh:7, lh:5, hair:'#2e2a2a', top:'#3a4466', top2:'#2e3855', legs:'#3e2731', shoes:'#181425', brow:1},
  dadOld:   {id:'dadOld',   bh:7, lh:5, hair:'#5a5656', top:'#4a4f5c', top2:'#3c414d', legs:'#3e2731', shoes:'#181425', brow:1},
  brother:  {id:'brother',  bh:6, lh:4, hair:'#7a5230', top:'#e43b44', top2:'#c22e38', legs:'#3a4466', shoes:'#3e2731', stripe:'#ffffff'},
  brotherT: {id:'brotherT', bh:7, lh:5, hair:'#7a5230', top:'#f77622', top2:'#d96218', legs:'#3a4466', shoes:'#3e2731'},
  prof:     {id:'prof',     bh:7, lh:5, hair:'#b9bec8', top:'#733e39', top2:'#5e302c', legs:'#3e2731', shoes:'#181425', glasses:1, bald:1, tie:'#feae34'},
  boy:      {id:'boy',      bh:7, lh:5, hair:'#2e2a2a', top:'#3a3a46', top2:'#2c2c36', legs:'#5a6988', shoes:'#262b44', brow:1},
  girl:     {id:'girl',     bh:7, lh:5, hair:'#4f3222', hair2:'#6e4a30', long:2, top:'#e43b44', top2:'#c22e38', coat:1, legs:'#262b44', shoes:'#181425', scarf:'#fee761'},
  crush:    {id:'crush',    bh:6, lh:4, hair:'#3a2a20', top:'#3f6fd8', top2:'#3058b8', legs:'#3a4466', shoes:'#181425'},
  k1:       {id:'k1',       bh:6, lh:4, hair:'#b86f50', long:2, top:'#63c74d', top2:'#3e8948', skirt:1, legs:'#3a4466', shoes:'#181425'},
  k2:       {id:'k2',       bh:6, lh:4, hair:'#2e2a2a', top:'#f77622', top2:'#d96218', legs:'#262b44', shoes:'#181425'},
  k3:       {id:'k3',       bh:6, lh:4, hair:'#733e39', long:4, top:'#5ab8c8', top2:'#4a9aa8', skirt:1, legs:'#262b44', shoes:'#181425'},
  k4:       {id:'k4',       bh:6, lh:4, hair:'#8a6a4a', top:'#c0cbdc', top2:'#a5b2c6', legs:'#3a4466', shoes:'#181425', glasses:1},
  boss:     {id:'boss',     bh:7, lh:5, hair:'#3e2731', top:'#262b44', top2:'#181425', legs:'#181425', shoes:'#000', tie:'#e43b44', brow:1},
  worker1:  {id:'worker1',  bh:7, lh:5, hair:'#b86f50', top:'#8b9bb4', top2:'#72829c', legs:'#3a4466', shoes:'#181425'},
  worker2:  {id:'worker2',  bh:7, lh:5, hair:'#2e2a2a', long:2, top:'#63c74d', top2:'#3e8948', legs:'#3a4466', shoes:'#181425'},
  mate1:    {id:'mate1',    bh:7, lh:5, hair:'#2e2a2a', top:'#5a6988', top2:'#4a5878', legs:'#262b44', shoes:'#181425', glasses:1},
  mate2:    {id:'mate2',    bh:7, lh:5, hair:'#b86f50', long:3, top:'#feae34', top2:'#d98f1e', legs:'#3a4466', shoes:'#181425'},
  mate3:    {id:'mate3',    bh:7, lh:5, hair:'#733e39', top:'#3e8948', top2:'#2f6e3a', legs:'#262b44', shoes:'#181425'},
  steven:   {id:'steven',   bh:7, lh:5, hair:'#1c1a1f', top:'#2a292f', top2:'#1c1b20', collar:'#e8eef4', legs:'#3a4466', shoes:'#ffffff', glasses:1, skin:'#e8c39a', skin2:'#c99a70'}
};

function drawPerson(g,L,dir,f){
  const bh=L.bh||7, lh=L.lh||5, top=24-(8+bh+lh), by=top+8, ly=by+bh;
  const sk=L.skin||SK, sk2=L.skin2||SK2, hair=L.hair, hair2=L.hair2||hair, tc=L.top, tc2=L.top2||tc, long=L.long||0;
  const eye=L.eye||'#262b44';
  // hair behind shoulders
  if(dir===0&&long) R(g,hair,3,top+2,10,5+long);
  // legs
  const lx=(dir===1)?[6,8]:[5,9];
  for(let i=0;i<2;i++){ const up=(f===i+1)?1:0; R(g,L.legs||'#3a4466',lx[i],ly,2,lh-1-up); R(g,L.shoes||'#3e2731',lx[i],23-up,2,1);
    if(L.plaid) R(g,'#181425',lx[i],ly+1,2,1); }
  // body
  R(g,tc,4,by,8,bh);
  if(L.skirt){ R(g,tc,3,ly-1,10,2); R(g,L.trim||tc2,3,ly+1,10,1); }
  if(L.coat){ R(g,tc,4,ly,8,2); R(g,tc2,4,ly+1,8,1); }
  if(L.stripe){ R(g,L.stripe,4,by+2,8,1); R(g,L.stripe,4,by+4,8,1); }
  if(L.apron){ if(dir===0) R(g,L.apron,5,by+2,6,bh); else if(dir!==3) R(g,L.apron,4,by+2,3,bh); }
  if(dir===0){
    if(L.coat){ R(g,tc2,7,by+1,1,bh+1); R(g,'#feae34',8,by+3,1,1); R(g,tc2,5,by,2,2); R(g,tc2,9,by,2,2); R(g,sk,7,by,2,1); }
    if(L.tie){ R(g,'#fff',7,by,2,2); R(g,L.tie,7,by+1,2,3); }
    if(L.hood){ R(g,tc2,5,by,6,1); R(g,'#fff',7,by+1,1,2); R(g,'#fff',8,by+1,1,2); }
    if(L.scarf){ R(g,L.scarf,4,by,8,2); R(g,L.scarf,9,by+2,2,3); }
    if(L.collar) R(g,L.collar,6,by,4,1);
    R(g,tc2,3,by,1,bh-2); R(g,tc2,12,by,1,bh-2); R(g,sk,3,by+bh-2,1,1); R(g,sk,12,by+bh-2,1,1);
  } else if(dir===3){
    R(g,tc2,3,by,1,bh-2); R(g,tc2,12,by,1,bh-2); R(g,sk,3,by+bh-2,1,1); R(g,sk,12,by+bh-2,1,1);
    if(L.hood) R(g,tc2,5,by,6,3);
    if(L.scarf) R(g,L.scarf,4,by,8,2);
  } else {
    R(g,tc2,7,by+1,2,bh-3); R(g,sk,7,by+bh-2,2,1);
    if(L.scarf) R(g,L.scarf,4,by,8,2);
  }
  // head
  R(g,sk,4,top+1,8,7);
  if(dir===0){
    if(!L.bald) R(g,hair,4,top,8,long?3:2); else { R(g,hair,4,top+1,1,3); R(g,hair,11,top+1,1,3); }
    R(g,hair,3,top+1,1,long?6:3); R(g,hair,12,top+1,1,long?6:3);
    if(long){ R(g,hair,3,top+6,2,2+long); R(g,hair,11,top+6,2,2+long); R(g,hair2,4,top+7,1,long); R(g,hair2,11,top+7,1,long); }
    if(L.bun) R(g,hair,6,top-2,4,2);
    R(g,hair2,5,top,3,1);
    if(L.kerchief){ const k=L.kerchief; R(g,k,4,top,8,3); R(g,k,3,top+1,2,7); R(g,k,11,top+1,2,7); R(g,hair,6,top+2,4,1); R(g,k,7,top+8,2,2);
      R(g,'#fff',5,top+1,1,1); R(g,'#fff',9,top,1,1); R(g,'#fff',12,top+4,1,1); R(g,'#fff',3,top+3,1,1); }
    R(g,eye,6,top+5,1,1); R(g,eye,9,top+5,1,1);
    if(L.brow){ R(g,hair,5,top+3,2,1); R(g,hair,9,top+3,2,1); }
    if(L.blush){ R(g,'#f0a8a0',5,top+6,1,1); R(g,'#f0a8a0',10,top+6,1,1); }
    if(L.glasses){ R(g,'#262b44',5,top+4,3,1); R(g,'#262b44',9,top+4,3,1); R(g,'#262b44',8,top+5,1,1); }
    if(L.hoop){ R(g,'#feae34',3,top+7,1,1); R(g,'#feae34',12,top+7,1,1); }
    R(g,sk2,7,top+7,2,1);
  } else if(dir===3){
    R(g,hair,4,top,8,L.bald?5:7); R(g,hair,3,top+1,1,5); R(g,hair,12,top+1,1,5);
    if(L.bald) R(g,sk,6,top,4,3);
    if(long){ R(g,hair,3,top+6,10,2+long); R(g,hair2,6,top+2,1,5+long); R(g,hair2,9,top+3,1,4+long); }
    if(L.bun) R(g,hair,6,top-2,4,3);
    if(L.kerchief){ const k=L.kerchief; R(g,k,4,top,8,8); R(g,k,3,top+1,10,6); R(g,k,5,top+8,6,1); R(g,k,6,top+9,4,1); R(g,'#fff',5,top+2,1,1); R(g,'#fff',9,top+4,1,1); R(g,'#fff',7,top+7,1,1); }
  } else { // facing left
    if(!L.bald) R(g,hair,4,top,8,long?3:2);
    R(g,hair,8,top+1,5,L.bald?4:6);
    if(long){ R(g,hair,9,top+6,4,3+long); R(g,hair2,10,top+3,1,5+long); }
    if(L.bun) R(g,hair,11,top-1,3,3);
    R(g,hair2,6,top,3,1);
    if(L.kerchief){ const k=L.kerchief; R(g,k,4,top,9,2); R(g,k,8,top+2,5,6); R(g,k,6,top+7,3,1); R(g,k,10,top+8,3,2); R(g,hair,5,top+2,3,1); R(g,'#fff',10,top+3,1,1); R(g,'#fff',6,top,1,1); }
    R(g,eye,5,top+5,1,1);
    if(L.brow) R(g,hair,4,top+3,2,1);
    if(L.blush) R(g,'#f0a8a0',6,top+6,1,1);
    if(L.glasses){ R(g,'#262b44',4,top+4,3,1); R(g,'#262b44',7,top+4,2,1); }
    R(g,sk2,4,top+7,1,1);
  }
}
A.person = function(L,dir,frame){
  return A.sprite('p|'+L.id+'|'+dir+'|'+frame,16,24,g=>{
    if(dir===2){ g.translate(16,0); g.scale(-1,1); g.drawImage(A.person(L,1,frame),0,0); return; }
    drawPerson(g,L,dir,frame);
  });
};

/* ---------- Varezhka ---------- */
const DOG = [
 '.cc...........',
 'chhcc.........',
 'chcccd.....cc.',
 'ecccdd....chc.',
 'kcpcdd.....cc.',
 '.cccdccccccc..',
 '..cchhcccccc..',
 '..cccccccccd..',
 '..ccccccccdd..',
 '..cc.cc.cc.cc.',
 '..cd.cd.cd.cd.'];
const DOG2 = DOG.slice(0,9).concat(['.cc..cc.cc..cc','.cd..cd.cd..cd']);
const DOGPAL = {c:'#c46a2e',h:'#e08a45',d:'#9a4c20',e:'#181425',k:'#181425',p:'#f6757a'};
A.dog = function(o){ // o:{frame,flip,puppy,hat}
  const key='dog|'+o.frame+'|'+(o.flip?1:0)+'|'+(o.puppy?1:0)+'|'+(o.hat?1:0);
  return A.sprite(key,16,16,g=>{
    if(o.flip){ g.translate(16,0); g.scale(-1,1); }
    const rows=o.frame?DOG2:DOG;
    if(o.puppy){ const t=mk(14,11); S(t.getContext('2d'),rows,DOGPAL,0,0); g.imageSmoothingEnabled=false; g.drawImage(t,0,0,14,11,3,8,10,8); }
    else S(g,rows,DOGPAL,1,5);
    if(o.hat){ tri(g,'#e43b44',4,0,5,3); R(g,'#fee761',3,0,2,1); R(g,'#2ce8f5',3,3,2,1); }
  });
};

/* ---------- trait icons 9x9 ---------- */
const ICONS = {
  kindness:   [['.rr...rr.','rppr.rrrr','rprrrrrrr','rrrrrrrrr','rrrrrrrrr','.rrrrrrr.','..rrrrr..','...rrr...','....r....'],{r:'#e43b44',p:'#f6a0a0'}],
  nature:     [['...b.b...','.b.bbb.b.','.bbblbbb.','bbblylbbb','.bblllbb.','.b.bgb.b.','....g....','..g.g....','...gg....'],{b:'#3f6fd8',l:'#7fa8ff',y:'#fee761',g:'#3e8948'}],
  resilience: [['sssssssss','slllllsss','sllssssss','slsssssss','sssssssss','.sssssss.','.sssssss.','..sssss..','...sss...'],{s:'#8b9bb4',l:'#ffffff'}],
  craft:      [['kkkkkkkkk','k.......k','k.g...g.k','kg..g..gk','k.g.g.g.k','k...g...k','k.......k','kkkkkkkkk','..kkkkk..'],{k:'#c0cbdc',g:'#63c74d'}],
  friendship: [['....a....','...aaa...','....a....','.b.aaa.c.','bbb.a.ccc','.b.aaa.c.','bbb...ccc','bbb...ccc','.........'],{a:'#2f6b3a',b:'#3b8fd0',c:'#e43b44'}],
  persistence:[['....o....','...oo....','...oyo...','..oyyo.o.','.ooyyooo.','.oyywyyo.','.oywwwyo.','..oywyo..','...ooo...'],{o:'#f77622',y:'#feae34',w:'#fee761'}]
};
A.icon = function(id){ return A.sprite('icon|'+id,9,9,g=>{ const d=ICONS[id]; if(d) S(g,d[0],d[1],0,0); }); };
A.iconURL = function(id){ const c=mk(36,36), g=c.getContext('2d'); g.imageSmoothingEnabled=false; g.drawImage(A.icon(id),0,0,36,36); return c.toDataURL(); };

/* ============================================================
   OBJECTS   {w,h, fh:footprint height (0 = walk-through), ix:inset, frames, fps, draw(g,v,f)}
   Sprite's bottom-left corner sits on the tile it is placed on.
   ============================================================ */
const O = A.obj = {};
function tree(g,trunk,marks,leaf,leaf2,leaf3){
  R(g,trunk,10,18,3,26); if(marks){ R(g,marks,10,22,2,1); R(g,marks,11,28,2,1); R(g,marks,10,34,1,1); R(g,marks,11,39,2,1); }
  R(g,'rgba(0,0,0,.2)',6,42,11,2);
  if(leaf){ disc(g,leaf2,6,18,5); disc(g,leaf2,16,18,5); disc(g,leaf,11,12,9); disc(g,leaf2,11,20,5); disc(g,leaf3,8,9,4); disc(g,leaf3,14,14,2); }
}
O.birch  = {w:22,h:44,fh:5,ix:7,draw(g){ tree(g,'#f2efe4','#3e2731','#4c9a3e','#3a8038','#6cc04e'); }};
O.birchA = {w:22,h:44,fh:5,ix:7,draw(g){ tree(g,'#f2efe4','#3e2731','#f0a030','#d97c1e','#fecf5a'); }};
O.birchR = {w:22,h:44,fh:5,ix:7,draw(g){ tree(g,'#f2efe4','#3e2731','#d9622e','#b84a26','#f08a4a'); }};
O.ginkgo = {w:22,h:44,fh:5,ix:7,draw(g){ tree(g,'#5a4636',null,'#f4d03a','#d9b02a','#fee761'); }};
O.bare   = {w:22,h:44,fh:5,ix:7,draw(g){ tree(g,'#4a3a3a',null,null);
  line(g,'#4a3a3a',11,20,4,8); line(g,'#4a3a3a',11,22,18,10); line(g,'#4a3a3a',11,17,11,3); line(g,'#4a3a3a',7,14,2,13); line(g,'#4a3a3a',15,15,20,16);
  R(g,'#fff',3,7,3,1); R(g,'#fff',16,9,3,1); R(g,'#fff',10,2,3,1); R(g,'#fff',1,12,3,1); R(g,'#fff',18,15,3,1); }};
O.pine   = {w:22,h:46,fh:5,ix:7,draw(g){ R(g,'#733e39',10,36,3,10); R(g,'rgba(0,0,0,.2)',6,44,11,2);
  tri(g,'#2a6a48',11,24,14,11); tri(g,'#2f7850',11,15,13,9); tri(g,'#2a6a48',11,8,11,7); tri(g,'#358a5a',11,1,9,5);
  for(let i=0;i<4;i++) R(g,'#3f9a66',7-i+ (i*2),6+i*8,2,1); }};
O.bush   = {w:16,h:12,fh:5,ix:1,draw(g){ disc(g,'#3e8948',5,7,4); disc(g,'#3e8948',10,7,4); disc(g,'#4c9a3e',8,5,4); R(g,'#63c74d',6,3,2,1); R(g,'#e43b44',4,7,1,1); R(g,'#e43b44',11,6,1,1); }};

function window1(g,x,y,trim,crown,glass){ R(g,trim,x,y,10,12); R(g,glass||'#3a5d8f',x+2,y+2,6,8); R(g,trim,x+4,y+2,2,8); R(g,trim,x+2,y+5,6,1);
  R(g,'#8fb8e0',x+2,y+2,2,1); R(g,crown,x-1,y-2,12,2); R(g,crown,x+3,y-3,4,1); R(g,trim,x-1,y+12,12,1); }
O.house = {w:48,h:54,fh:24,ix:2,draw(g,v){
  v=v||{}; const wl=v.wall||'#e6bd4c', wl2=v.wall2||'#c99f38', trim=v.trim||'#ffffff', crown=v.crown||'#3f6fd8', roof=v.roof||'#7d8590', roof2=v.roof2||'#666d78';
  R(g,'#b55a44',33,4,5,10); R(g,'#8a4232',33,4,5,1);
  for(let i=0;i<22;i++){ const hw=3+i, y=2+i; R(g,(i%5===4)?roof2:roof,24-hw,y,hw*2,1); if(i>4){ R(g,trim,24-hw+3,y,(hw-3)*2,1); R(g,(i%4===1)?wl2:wl,24-hw+4,y,(hw-4)*2,1); } }
  R(g,trim,21,13,6,7); R(g,'#3a5d8f',22,14,4,5); R(g,trim,24,14,1,5);
  R(g,roof2,0,23,48,2);
  R(g,wl,2,25,44,25); for(let y=28;y<50;y+=4) R(g,wl2,2,y,44,1); R(g,wl2,2,25,1,25); R(g,wl2,45,25,1,25);
  window1(g,6,31,trim,crown); window1(g,20,31,trim,crown);
  R(g,trim,34,31,10,19); R(g,v.door||'#7a4a2e',35,32,8,18); R(g,'#5e3822',35,40,8,1); R(g,'#feae34',41,42,1,2);
  R(g,'#8b8f98',2,50,44,4); R(g,'#6f737c',2,53,44,1); R(g,'#a8acb4',33,50,12,4);
  if(v.worn){ R(g,'#6f6a66',8,10,5,4); R(g,'#8a7f70',30,17,6,3); R(g,'#7d7466',12,36,7,5); R(g,'#857a69',28,44,5,4); R(g,'#5c5550',22,34,2,3);
    R(g,'#262b44',22,35,3,4); R(g,'#b9a27a',21,34,1,1); line(g,'#c9d6e4',7,33,10,37); R(g,'#5c5550',36,33,2,5); }
}};
O.library = {w:80,h:56,fh:24,ix:2,draw(g){
  for(let i=0;i<18;i++){ const hw=26+Math.round(i*14/17); R(g,(i%4===3)?'#8a3a30':'#a8483a',40-hw,2+i,hw*2,1); }
  R(g,'#7a3229',0,20,80,2);
  R(g,'#f1f0e4',2,22,76,30); R(g,'#d9d8c8',2,22,76,1); R(g,'#8fb0d6',2,44,76,8); R(g,'#7a9cc4',2,44,76,1);
  R(g,'#3f6fd8',17,24,46,9); R(g,'#ffffff',18,25,44,7); text3(g,'БІБЛІЯТЭКА','20'|0,26,'#124e89');
  window1(g,7,33,'#ffffff','#3f6fd8'); window1(g,63,33,'#ffffff','#3f6fd8'); window1(g,21,33,'#ffffff','#3f6fd8'); window1(g,49,33,'#ffffff','#3f6fd8');
  R(g,'#ffffff',34,34,12,18); R(g,'#3f6fd8',35,35,5,17); R(g,'#3f6fd8',41,35,4,17); R(g,'#feae34',39,43,1,2); R(g,'#feae34',41,43,1,2);
  R(g,'#8b8f98',2,52,76,4); R(g,'#a8acb4',32,52,16,4);
}};
O.fence = {w:16,h:14,fh:4,draw(g,v){ const c=(v&&v.col)||'#c9b48a', d=(v&&v.col2)||'#a38d66';
  R(g,d,0,5,16,2); R(g,d,0,10,16,2); for(let i=0;i<4;i++){ R(g,c,1+i*4,2,2,12); R(g,c,1+i*4,1,1,1); R(g,d,2+i*4,3,1,11); } }};
O.well = {w:30,h:36,fh:9,ix:1,draw(g){
  R(g,'#733e39',21,6,2,30); line(g,'#8a6240',3,3,29,13,2); R(g,'#5a6988',26,13,3,5);
  R(g,'#c9b48a',4,5,1,16); R(g,'#8b9bb4',2,20,5,5); R(g,'#5a6988',2,24,5,1);
  R(g,'#8a6240',2,26,16,10); for(let y=28;y<36;y+=3) R(g,'#6b4a30',2,y,16,1); R(g,'#a87a50',1,25,18,2); R(g,'#262b44',4,26,12,1);
}};
O.stork = {w:20,h:60,fh:4,ix:7,frames:2,fps:1.2,draw(g,v,f){
  R(g,'#8a7a66',9,18,2,42); R(g,'#6f6152',10,18,1,42); R(g,'#8a7a66',4,24,12,1);
  R(g,'#733e39',2,15,16,3); R(g,'#8a6240',3,14,14,1); R(g,'#5e3822',4,17,12,1); line(g,'#8a6240',1,16,4,13); line(g,'#8a6240',18,16,15,13);
  R(g,'#e43b44',8,11,1,3); R(g,'#e43b44',11,11,1,3);
  R(g,'#ffffff',6,6,7,5); R(g,'#181425',5,7,3,4); R(g,'#ffffff',7,5,5,1);
  if(f===0){ R(g,'#ffffff',12,2,2,5); R(g,'#ffffff',12,1,3,2); R(g,'#181425',13,1,1,1); R(g,'#e43b44',15,2,4,1); }
  else { R(g,'#ffffff',11,3,2,4); R(g,'#ffffff',9,1,3,3); R(g,'#181425',10,2,1,1); R(g,'#e43b44',10,0,1,1); R(g,'#e43b44',11,-0,3,1); }
}};
O.hay = {w:26,h:22,fh:8,ix:2,draw(g){ for(let i=0;i<18;i++){ const hw=Math.round(4+9*Math.sqrt(i/17)); R(g,(i%3===1)?'#d0a03a':'#e6bd4c',13-hw,3+i,hw*2,1); }
  R(g,'#733e39',12,0,2,5); for(let i=0;i<8;i++) R(g,'#b8882e',5+H(i,3,1)*16,7+H(i,5,2)*12,1,3); R(g,'rgba(0,0,0,.2)',2,21,22,1); }};
O.wood = {w:24,h:14,fh:8,draw(g){ for(let r=0;r<3;r++) for(let i=0;i<6-r;i++){ const x=r*2+i*4, y=10-r*4; R(g,'#c79a63',x,y,4,4); R(g,'#8a6240',x,y,4,1); R(g,'#8a6240',x,y,1,4); R(g,'#e4c08a',x+2,y+2,1,1); } }};
O.bench = {w:22,h:10,fh:5,draw(g){ R(g,'#8a6240',0,2,22,3); R(g,'#a87a50',0,2,22,1); R(g,'#5e3822',2,5,2,5); R(g,'#5e3822',18,5,2,5); }};
O.sunflower = {w:8,h:20,fh:0,draw(g){ R(g,'#3e8948',3,6,2,14); R(g,'#63c74d',1,11,2,2); R(g,'#63c74d',5,14,2,2); disc(g,'#fee761',4,4,3); R(g,'#733e39',3,3,3,3); }};
O.mallow = {w:8,h:20,fh:0,draw(g){ R(g,'#3e8948',3,3,2,17); for(let i=0;i<4;i++){ R(g,i%2?'#f6757a':'#b55088',1+(i%2)*3,2+i*4,3,3); R(g,'#fee761',2+(i%2)*3,3+i*4,1,1); } }};
O.cornflower = {w:8,h:10,fh:0,draw(g){ R(g,'#3e8948',3,5,1,5); R(g,'#3e8948',4,7,2,1); R(g,'#3f6fd8',1,1,6,4); R(g,'#3f6fd8',2,0,4,6); R(g,'#7fa8ff',3,2,2,2); R(g,'#62b24a',0,0,1,1); }};
O.reed = {w:8,h:14,fh:0,draw(g){ R(g,'#3e8948',2,3,1,11); R(g,'#3e8948',5,5,1,9); R(g,'#733e39',2,0,1,4); R(g,'#733e39',5,2,1,4); }};
/* a stork on foot: frame 0 stands, 1 steps, 2 pecks. Drawn facing left. */
O.storkw = {w:14,h:18,fh:0,flip:1,draw(g,v,f){
  R(g,'rgba(0,0,0,.18)',4,17,8,1);
  if(f===1){ R(g,'#e43b44',6,11,1,6); R(g,'#e43b44',9,11,1,3); R(g,'#e43b44',10,13,1,2); } else { R(g,'#e43b44',7,11,1,6); R(g,'#e43b44',9,11,1,6); }
  R(g,'#ffffff',5,6,7,5); R(g,'#ffffff',6,5,5,1); R(g,'#e8eef4',6,10,5,1);
  R(g,'#181425',10,7,3,3); R(g,'#181425',9,9,3,1);
  if(f===2){ R(g,'#ffffff',4,7,2,3); R(g,'#ffffff',2,9,3,3); R(g,'#181425',3,10,1,1); R(g,'#e43b44',1,12,1,4); R(g,'#e43b44',2,12,1,2); }
  else { R(g,'#ffffff',4,2,2,5); R(g,'#ffffff',3,1,3,2); R(g,'#181425',4,1,1,1); R(g,'#e43b44',0,3,3,1); R(g,'#e43b44',2,2,1,1); }
}};
O.storkfly = {w:28,h:14,fh:0,frames:2,fps:2.2,flip:1,draw(g,v,f){
  R(g,'#ffffff',8,6,12,3); R(g,'#ffffff',3,6,6,2); R(g,'#e43b44',0,6,3,1); R(g,'#e43b44',20,7,7,1);
  if(f===0){ R(g,'#ffffff',11,2,6,4); R(g,'#181425',12,0,8,2); R(g,'#181425',17,2,3,2); }
  else { R(g,'#ffffff',11,9,6,3); R(g,'#181425',12,12,8,2); R(g,'#181425',17,10,3,2); }
}};
/* round bale, as in the fields around her village */
O.bale = {w:24,h:18,fh:7,ix:1,draw(g){
  R(g,'rgba(0,0,0,.2)',1,16,23,2);
  for(let y=0;y<16;y++){ const ins=(y<1||y>14)?3:(y<3||y>12)?2:(y<5||y>10)?1:0; R(g,y<4?'#efd589':(y>11?'#c79f48':'#dcb85e'),ins,1+y,19-ins,1); }
  for(let i=0;i<5;i++) R(g,'#b8903e',3+i*3,3+(i%2),1,12);
  for(let i=0;i<7;i++) R(g,'#f6e2a0',2+H(i,2,5)*14,2+H(i,7,3)*12,2,1);
  for(let y=-8;y<=7;y++){ const w=Math.round(4*Math.sqrt(1-(y+.5)*(y+.5)/72)); R(g,'#e9cc7a',19-w,9+y,w*2,1); }
  for(let y=-5;y<=4;y++){ const w=Math.round(2.4*Math.sqrt(1-(y+.5)*(y+.5)/30)); R(g,'#c79f48',19-w,9+y,w*2,1); }
  R(g,'#e9cc7a',18,6,2,6); R(g,'#a67c34',19,8,1,2);
}};
/* the grill in the yard: coals, skewers, smoke */
O.mangal = {w:20,h:28,fh:5,ix:1,frames:4,fps:4,draw(g,v,f){
  R(g,'rgba(0,0,0,.2)',1,27,18,1);
  R(g,'#2c2c36',2,22,2,6); R(g,'#2c2c36',16,22,2,6);
  R(g,'#3a3a46',1,17,18,6); R(g,'#4d4d5c',1,17,18,1); R(g,'#262630',1,22,18,1);
  for(let i=0;i<8;i++) R(g,(i+f)%3===0?'#fee761':((i+f)%3===1?'#f77622':'#e43b44'),2+i*2,18,2,1);
  R(g,'#c0cbdc',0,15,20,1);
  for(let i=0;i<5;i++){ R(g,i%2?'#8a4232':'#a85a3c',2+i*3+(i>2?1:0),14,2,2); R(g,'#5e2c22',2+i*3+(i>2?1:0),15,2,1); }
  for(let k=0;k<3;k++){ const ph=(f*3+k*4)%12, py=11-ph, px=6+k*3+((f+k)%2); g.globalAlpha=.6-ph*.04; R(g,'#e8eef4',px,py,ph>6?3:2,ph>6?3:2); }
  g.globalAlpha=1;
}};
O.basket = {w:14,h:11,fh:0,draw(g){
  R(g,'#8a5c30',2,1,10,1); R(g,'#8a5c30',1,2,1,3); R(g,'#8a5c30',12,2,1,3);
  disc(g,'#7cc27a',4,4,2); R(g,'#b9e6a8',3,3,2,1); R(g,'#f77622',7,3,2,2); R(g,'#3e8948',8,1,1,2); R(g,'#a22633',10,3,2,2); R(g,'#e43b44',6,4,1,1);
  R(g,'#c9964a',1,5,12,6); R(g,'#a87a36',1,5,12,1); R(g,'#a87a36',2,10,10,1); R(g,'#b8843e',0,5,1,2); R(g,'#b8843e',13,5,1,2);
  for(let i=0;i<4;i++){ R(g,'#a87a36',2+i*3,6+(i%2)*2,2,1); R(g,'#a87a36',3+i*3,8-(i%2)*2+1,2,1); }
}};
O.mushroom = {w:8,h:8,fh:0,draw(g,v){ const c=(v&&v.col)||'#8a5a36', c2=(v&&v.col2)||'#b07a4a';
  R(g,'#f1e6d0',3,4,2,4); R(g,'#d9c7a8',3,7,2,1); R(g,c,1,2,6,3); R(g,c,2,1,4,1); R(g,c2,2,2,2,1); }};
O.berry = {w:10,h:8,fh:0,draw(g){ R(g,'#2f6e3a',1,3,8,5); R(g,'#3e8948',2,2,6,2); R(g,'#4c9a3e',3,2,2,1);
  [[2,4],[5,3],[7,5],[4,6],[8,3]].forEach(p=>{ R(g,'#3a45b0',p[0],p[1],2,2); R(g,'#8f9cf0',p[0],p[1],1,1); }); }};

/* interiors */
O.shelf = {w:16,h:30,fh:9,draw(g,v){ const s=(v&&v.seed)||0, cols=['#e43b44','#3f6fd8','#3e8948','#feae34','#b55088','#733e39','#5a6988','#f77622','#2ce8f5'];
  R(g,'#7a4a2e',0,0,16,30); R(g,'#5e3822',0,0,16,1); R(g,'#5e3822',0,29,16,1);
  for(let r=0;r<3;r++){ const y=2+r*9; R(g,'#3e2731',1,y,14,7); let x=1; let i=0; while(x<14){ const w=1+(H(s,r,i)*2|0), hh=5+(H(s,r,i+20)*2|0); R(g,cols[(H(s,r,i+40)*cols.length)|0],x,y+7-hh,w,hh); x+=w+((H(s,r,i+60)>.8)?1:0); i++; } }
}};
O.table = {w:30,h:18,fh:10,draw(g,v){ R(g,'#5e3822',2,8,3,10); R(g,'#5e3822',25,8,3,10); R(g,'#a8743f',0,2,30,8); R(g,'#c48a50',0,2,30,2); R(g,'#8a5c30',0,9,30,1);
  if(v&&v.lamp){ R(g,'#3e8948',12,-0,6,3); R(g,'#feae34',13,3,4,1); R(g,'#262b44',14,3,2,3); R(g,'#fff',20,4,6,3); R(g,'#c0cbdc',20,5,6,1); }
  if(v&&v.cloth){ R(g,'#fff',0,2,30,6); R(g,'#e43b44',0,7,30,1); R(g,'#e43b44',2,3,1,1); R(g,'#e43b44',27,3,1,1); }
  if(v&&v.metro){ R(g,'#733e39',21,-3,6,8); R(g,'#feae34',23,-2,2,5); } }};
O.stove = {w:28,h:40,fh:12,frames:2,fps:5,draw(g,v,f){ R(g,'#eef0e6',0,6,28,34); R(g,'#d6d8cc',0,6,28,1); R(g,'#eef0e6',6,0,14,7); R(g,'#d6d8cc',6,0,14,1);
  R(g,'#3f6fd8',0,18,28,1); R(g,'#3f6fd8',0,38,28,2); R(g,'#c9cbbf',27,6,1,34);
  R(g,'#262b44',8,24,12,12); R(g,'#262b44',10,22,8,2);
  if(v&&v.lit){ R(g,'#f77622',9,29,10,7); R(g,'#feae34',10+(f?1:0),30,6,6); R(g,'#fee761',12-(f?1:0),32,3,4); R(g,'#e43b44',9,35,10,1); }
  else { R(g,'#3e2731',10,33,8,3); } }};
O.bed = {w:20,h:32,fh:27,draw(g){ R(g,'#7a4a2e',0,0,20,32); R(g,'#fff',2,3,16,7); R(g,'#c0cbdc',2,9,16,1);
  for(let y=0;y<5;y++)for(let x=0;x<4;x++) R(g,['#e43b44','#3f6fd8','#feae34','#3e8948'][(x+y*3)%4],2+x*4,11+y*4,4,4); R(g,'#5e3822',0,30,20,2); }};
O.bucket = {w:8,h:9,fh:0,draw(g){ R(g,'#8b9bb4',1,2,6,7); R(g,'#c0cbdc',0,2,8,1); R(g,'#5a6988',1,8,6,1); R(g,'#5a6988',1,0,6,1); R(g,'#5a6988',0,0,1,3); R(g,'#5a6988',7,0,1,3); }};
O.drip = {w:12,h:46,fh:0,frames:6,fps:6,draw(g,v,f){ R(g,'#3a4c6e',5,2+f*7,2,3); R(g,'#5a7aa8',5,2+f*7,1,1);
  if(v&&v.bucket){ R(g,'#8b9bb4',2,38,8,7); R(g,'#c0cbdc',1,38,10,1); R(g,'#5a7aa8',3,39,6,1); }
  else { R(g,'#3a4c6e',1,42,10,3); R(g,'#5a7aa8',3,43,4,1); if(f===5) R(g,'#5a7aa8',0,41,12,1); } }};
O.bayan = {w:16,h:14,fh:0,draw(g){ R(g,'#181425',0,1,5,12); R(g,'#181425',11,1,5,12); for(let i=0;i<3;i++){ R(g,'#a22633',5+i*2,2,1,10); R(g,'#3e2731',6+i*2,2,1,10); }
  for(let y=0;y<5;y++){ R(g,'#fff',1,2+y*2,1,1); R(g,'#fff',3,3+y*2,1,1); R(g,'#fff',12,2+y*2,1,1); R(g,'#fff',14,3+y*2,1,1); }
  R(g,'#feae34',0,0,5,1); R(g,'#feae34',11,0,5,1); R(g,'#feae34',0,13,5,1); R(g,'#feae34',11,13,5,1); }};
O.stool = {w:12,h:10,fh:5,draw(g){ R(g,'#a8743f',0,0,12,4); R(g,'#8a5c30',0,3,12,1); R(g,'#5e3822',1,4,2,6); R(g,'#5e3822',9,4,2,6); }};
O.win = {w:14,h:14,fh:0,frames:2,fps:6,draw(g,v,f){ v=v||{}; R(g,'#fff',0,0,14,14); R(g,v.night?'#1e2a48':(v.gold?'#fecf5a':'#8fd0f0'),2,2,10,10); R(g,'#fff',6,2,2,10); R(g,'#fff',2,6,10,1);
  if(v.night){ for(let i=0;i<5;i++) R(g,'#7f97c0',2+((i*3+f*2)%10),2+((i*4+f*3)%8),1,2); } else if(!v.gold) { R(g,'#fff',3,3,2,1); R(g,'#63c74d',2,10,4,2); R(g,'#63c74d',8,11,4,1); }
  R(g,'#c0cbdc',0,13,14,1); }};
O.board = {w:64,h:26,fh:0,draw(g,v){ R(g,'#7a4a2e',0,0,64,26); R(g,'#2f5a45',2,2,60,21); R(g,'#3a6a52',2,2,60,1); R(g,'#c0cbdc',6,23,10,1); R(g,'#fff',20,23,4,1);
  const ch='#e8eef4'; // chalk
  S(g,['.##.','#...','#...','.#..','..#.','...#','...#','.##.'],{'#':ch},6,6); R(g,ch,12,8,6,1); R(g,ch,12,12,6,1); R(g,ch,14,6,1,9); R(g,ch,20,9,4,1); R(g,ch,20,12,4,1);
  R(g,ch,27,7,1,7); R(g,ch,27,7,4,1); R(g,ch,27,10,3,1); R(g,ch,33,9,5,1); R(g,ch,35,7,1,5); line(g,ch,41,6,45,14); line(g,ch,45,6,41,14);
  if(v&&v.solved){ R(g,ch,6,17,22,1); R(g,ch,30,16,3,1); R(g,ch,30,18,3,1); R(g,ch,36,15,1,5); R(g,ch,36,15,4,1); R(g,ch,36,19,4,1); R(g,ch,39,15,1,5);
    line(g,'#fee761',48,14,51,18,2); line(g,'#fee761',51,18,58,7,2); }
  else { R(g,ch,48,8,5,1); R(g,ch,52,8,1,4); R(g,ch,50,11,3,1); R(g,ch,50,11,1,2); R(g,ch,50,15,1,1); } }};
O.desk = {w:22,h:14,fh:8,draw(g,v){ R(g,'#a8743f',0,2,22,6); R(g,'#c48a50',0,2,22,1); R(g,'#8a5c30',0,8,22,1); R(g,'#5e3822',1,9,2,5); R(g,'#5e3822',19,9,2,5);
  if(v&&v.paper){ R(g,'#fff',8,3,6,4); R(g,'#8b9bb4',9,4,4,1); } }};
O.note = {w:8,h:9,fh:0,draw(g){ R(g,'#fff',1,0,6,9); R(g,'#c0cbdc',6,0,1,9); R(g,'#3f6fd8',2,2,4,1); R(g,'#3f6fd8',2,4,3,1); R(g,'#3f6fd8',2,6,4,1); }};
O.odesk = {w:26,h:22,fh:10,frames:2,fps:2,draw(g,v,f){ v=v||{}; R(g,'#c0cbdc',0,10,26,8); R(g,'#e8eef4',0,10,26,1); R(g,'#8b9bb4',0,17,26,1); R(g,'#5a6988',1,18,2,4); R(g,'#5a6988',23,18,2,4);
  R(g,'#262b44',7,0,12,9); R(g,v.off?'#181425':(f?'#2ce8f5':'#5fd8f0'),8,1,10,7); if(!v.off){ R(g,'#fff',9,2,5,1); R(g,'#fff',9,4,7,1); R(g,'#fff',9,6,3+f*2,1); }
  R(g,'#262b44',12,9,2,2); R(g,'#3a4466',8,13,10,2); if(v.mug){ R(g,'#e43b44',21,11,3,3); } if(v.papers){ R(g,'#fff',1,11,5,4); R(g,'#fff',2,12,5,4); } }};
O.bossdesk = {w:34,h:22,fh:10,draw(g){ R(g,'#733e39',0,8,34,10); R(g,'#8a4c44',0,8,34,2); R(g,'#5e302c',0,17,34,1); R(g,'#3e2731',1,18,3,4); R(g,'#3e2731',30,18,3,4);
  R(g,'#262b44',20,0,10,8); R(g,'#5a6988',21,1,8,6); R(g,'#feae34',4,10,6,2); R(g,'#fff',12,11,6,4); R(g,'#e43b44',13,12,4,1); }};
O.plant = {w:14,h:24,fh:5,ix:3,draw(g){ R(g,'#c9a26b',4,17,6,7); R(g,'#b88d58',4,17,6,1); R(g,'#a67c4c',5,23,4,1);
  line(g,'#2f6e3a',7,17,7,3,1); line(g,'#2f6e3a',7,16,2,5); line(g,'#2f6e3a',7,16,12,6); line(g,'#2f6e3a',7,17,4,10); line(g,'#2f6e3a',7,17,10,10);
  for(const p of [[7,3],[6,6],[8,8],[2,5],[3,8],[12,6],[11,9],[4,11],[10,11],[5,13],[9,14]]) R(g,'#3e8948',p[0]-1,p[1],3,2);
  for(const p of [[7,3],[2,5],[12,6],[4,11]]) R(g,'#63c74d',p[0],p[1],1,1); }};
O.hbench = {w:34,h:14,fh:6,draw(g){ R(g,'#5a6988',1,4,1,10); R(g,'#5a6988',32,4,1,10); R(g,'#5a6988',16,8,2,6);
  for(let i=0;i<3;i++){ R(g,'#8a5c3a',2+i*10,0,10,5); R(g,'#a06a44',2+i*10,0,10,1); R(g,'#8a5c3a',2+i*10,6,10,4); R(g,'#6b4428',2+i*10,9,10,1); R(g,'#5e3822',11+i*10,0,1,10); } }};
O.hdoor = {w:18,h:30,fh:0,frames:2,fps:3,draw(g,v,f){ v=v||{};
  if(v.open){ R(g,'#fff',0,0,18,30); R(g,'#fff7d6',2,2,14,28); R(g,'#fee761',3,3,12,27); R(g,'#fff',5,5,8,25); }
  else { R(g,'#8fa893',0,0,18,30); R(g,'#f3f4ec',2,2,14,28); R(g,'#dfe2d4',4,5,10,9); R(g,'#dfe2d4',4,17,10,9); R(g,'#8b9bb4',13,15,2,2);
    R(g,f?'#fee761':'#feda4a',2,29,14,1); R(g,'rgba(254,231,97,.35)',1,28,16,1); } }};
O.sign = {w:10,h:10,fh:0,draw(g,v){ R(g,'#fff',0,0,10,10); R(g,'#e43b44',4,1,2,8); R(g,'#e43b44',1,4,8,2); }};

/* town */
function winGrid(g,x0,y0,cols,rows,dx,dy,w,h,seed,night,frame){ for(let r=0;r<rows;r++) for(let c=0;c<cols;c++){ const lit=H(seed,r,c)>(night?.7:.82);
  R(g,frame||'#e8eef4',x0+c*dx-1,y0+r*dy-1,w+2,h+2); R(g,lit?'#fecf5a':(night?'#1a2038':'#3a5d8f'),x0+c*dx,y0+r*dy,w,h); if(!lit&&!night) R(g,'#6f95c4',x0+c*dx,y0+r*dy,2,1); if(lit) R(g,'#fff3c0',x0+c*dx,y0+r*dy,w,1); } }
O.school = {w:80,h:58,fh:24,ix:2,draw(g){
  R(g,'#8b8f98',0,2,80,3); R(g,'#6f737c',0,4,80,1);
  R(g,'#e6d5a6',2,5,76,47); for(let y=9;y<52;y+=4) R(g,'#d8c794',2,y,76,1); R(g,'#c9b680',2,29,76,2); R(g,'#c9b680',2,5,1,47); R(g,'#c9b680',77,5,1,47);
  const win=(x,y)=>{ R(g,'#ffffff',x,y,8,10); R(g,'#3a5d8f',x+1,y+1,6,8); R(g,'#ffffff',x+3,y+1,1,8); R(g,'#ffffff',x+1,y+4,6,1); R(g,'#8fb8e0',x+1,y+1,2,1); };
  for(let i=0;i<6;i++){ const x=6+i*12; if(i!==2&&i!==3){ win(x,10); win(x,35); } }
  win(30,9); win(42,9);
  R(g,'#3f6fd8',26,21,28,9); R(g,'#ffffff',27,22,26,7); text3(g,'ШКОЛА',30,23,'#124e89');
  R(g,'#ffffff',32,33,16,19); R(g,'#7a4a2e',33,34,7,18); R(g,'#7a4a2e',41,34,6,18); R(g,'#feae34',39,43,1,2); R(g,'#feae34',41,43,1,2);
  R(g,'#8b8f98',2,52,76,6); R(g,'#6f737c',2,57,76,1); R(g,'#a8acb4',29,52,22,6);
}};
O.buffet = {w:48,h:38,fh:11,draw(g){
  R(g,'#3f6fd8',8,0,32,9); R(g,'#ffffff',9,1,30,7); text3(g,'БУФЕТ',13,2,'#124e89');
  R(g,'#c0e4ff',3,13,26,8); R(g,'#e8f4ff',3,13,26,1); R(g,'#8fb8e0',3,13,1,8); R(g,'#8fb8e0',28,13,1,8);
  for(let i=0;i<5;i++){ R(g,'#d99a4e',5+i*5,17,4,3); R(g,'#f0c070',6+i*5,17,2,1); }
  R(g,'#5a6988',34,14,9,7); R(g,'#8b9bb4',35,15,7,2); R(g,'#fee761',36,18,2,1);
  R(g,'#8a5c30',0,22,48,16); R(g,'#a8743f',0,20,48,3); R(g,'#c48a50',0,20,48,1); R(g,'#6b4526',0,37,48,1);
  for(let i=0;i<4;i++) R(g,'#7a4f2a',2+i*12,25,9,10);
}};
O.piano = {w:34,h:26,fh:10,draw(g){
  R(g,'#4a2e24',0,2,34,22); R(g,'#5e3a2c',0,0,34,3); R(g,'#6e4636',0,0,34,1);
  R(g,'#ffffff',12,4,10,7); R(g,'#8b9bb4',13,6,8,1); R(g,'#8b9bb4',13,8,8,1);
  R(g,'#2a1a16',0,12,34,2); R(g,'#f4f1e6',2,14,30,3); for(let i=0;i<10;i++) if(i%7!==2&&i%7!==6) R(g,'#181425',4+i*3,14,1,2);
  R(g,'#3e2731',2,18,30,6); R(g,'#feae34',14,24,2,1); R(g,'#feae34',18,24,2,1); R(g,'#2a1a16',0,24,3,2); R(g,'#2a1a16',31,24,3,2);
}};
O.kennel = {w:24,h:22,fh:8,ix:1,draw(g){
  R(g,'rgba(0,0,0,.2)',1,21,22,1);
  R(g,'#c79a63',2,9,20,12); for(let y=12;y<21;y+=3) R(g,'#a87a50',2,y,20,1); R(g,'#8a6240',2,9,1,12); R(g,'#8a6240',21,9,1,12);
  for(let i=0;i<9;i++){ const hw=Math.floor(3+i*1.2); R(g,i%3===2?'#8a2f36':'#b0404a',12-hw,1+i,hw*2,1); }
  R(g,'#3e2731',8,13,8,8); R(g,'#3e2731',9,12,6,1); R(g,'#e8eef4',9,19,6,2); R(g,'#c0cbdc',9,20,6,1);
  R(g,'#feae34',11,10,2,1);
}};
O.scale = {w:16,h:14,fh:4,frames:2,fps:3,draw(g,v,f){
  R(g,'rgba(0,0,0,.2)',0,13,16,1); R(g,'#8b9bb4',0,10,13,3); R(g,'#c0cbdc',0,10,13,1); R(g,'#5a6988',0,12,13,1);
  R(g,'#5a6988',13,3,2,10); R(g,'#262b44',8,0,8,6);
  if(v&&v.over){ if(f===0){ R(g,'#e43b44',9,1,2,4); R(g,'#e43b44',12,1,1,4); R(g,'#e43b44',14,1,1,3); R(g,'#e43b44',14,4,1,1); } }
  else { R(g,'#63c74d',9,3,2,1); R(g,'#63c74d',12,3,2,1); }
}};
/* strays (drawn facing left) and the old bathhouse she hid them in */
O.kitten = {w:12,h:9,fh:0,frames:2,fps:2,flip:1,draw(g,v,f){ const c=(v&&v.col)||'#8b9bb4', d=(v&&v.col2)||'#5a6988';
  R(g,c,2,3,7,5); R(g,c,1,1,5,4); R(g,c,1,0,1,1); R(g,c,5,0,1,1); R(g,d,3,4,1,3); R(g,d,6,4,1,3); R(g,'#181425',2,2,1,1); R(g,'#181425',4,2,1,1); R(g,'#f6757a',3,3,1,1);
  R(g,'#fff',2,7,2,1); R(g,'#fff',6,7,2,1); if(f){ R(g,c,9,3,2,1); R(g,c,10,1,1,2); } else { R(g,c,9,5,2,1); R(g,c,10,3,1,2); } }};
O.mutt = {w:15,h:11,fh:0,frames:2,fps:3,flip:1,draw(g,v,f){ const c=(v&&v.col)||'#8a5a34', d=(v&&v.col2)||'#5a3820';
  R(g,'rgba(0,0,0,.18)',2,10,11,1);
  R(g,c,4,4,9,5); R(g,c,1,2,5,5); R(g,c,0,4,2,2); R(g,d,4,1,2,4); R(g,d,8,4,3,2);
  R(g,'#181425',2,3,1,1); R(g,'#181425',0,4,1,1);
  R(g,c,5,9,1,1+(f?0:1)); R(g,c,7,9,1,1+(f?1:0)); R(g,c,10,9,1,1+(f?0:1)); R(g,c,12,9,1,1+(f?1:0));
  R(g,d,13,3-(f?1:0),1,2); R(g,d,14,2-(f?1:0),1,1); }};
O.banya = {w:40,h:40,fh:16,ix:1,draw(g){
  R(g,'#8b8f98',27,0,3,7); R(g,'#6f737c',27,0,3,1);
  for(let i=0;i<12;i++){ const hw=8+i; R(g,(i%4===3)?'#5c4a3e':'#6f5a4a',20-hw,2+i,hw*2,1); }
  R(g,'#4a3a30',0,14,40,2);
  R(g,'#8a6240',2,16,36,22); for(let y=18;y<38;y+=3) R(g,'#6b4a30',2,y,36,1);
  for(let y=16;y<38;y+=3){ R(g,'#a87a50',1,y,2,2); R(g,'#a87a50',37,y,2,2); }
  R(g,'#3e2731',16,22,9,16); R(g,'#5e3822',17,23,7,15); R(g,'#3e2731',17,30,7,1); R(g,'#feae34',22,32,1,2);
  R(g,'#c9b48a',6,23,6,6); R(g,'#3a5d8f',7,24,4,4); R(g,'#c9b48a',9,24,1,4);
  R(g,'#6f737c',2,38,36,2);
}};
O.plaque = {w:8,h:10,fh:0,draw(g){ R(g,'#262b44',0,0,8,10); R(g,'#feae34',1,1,6,8); R(g,'#262b44',4,2,1,5); R(g,'#262b44',5,2,1,2); R(g,'#262b44',2,6,3,2); }};
O.panel = {w:64,h:80,fh:30,draw(g,v){ v=v||{}; const c=v.col||'#b3b8bf', d=v.col2||'#989da6';
  R(g,c,0,4,64,76); R(g,d,0,4,64,2); R(g,'#6f737c',0,2,64,2);
  for(let y=20;y<80;y+=16) R(g,d,0,y,64,1); for(let x=16;x<64;x+=16) R(g,d,x,6,1,74);
  winGrid(g,4,9,4,4,16,16,8,7,v.seed||1,v.night);
  R(g,'#5a5e68',26,64,12,16); R(g,v.night&&v.lit?'#fecf5a':'#3e2731',28,66,8,14); R(g,'#8b8f98',22,62,20,2);
  if(v.cross){ R(g,'#fff',27,52,10,9); R(g,'#e43b44',31,53,2,7); R(g,'#e43b44',28,56,8,2); }
  if(v.lamp){ R(g,'#fecf5a',30,60,4,2); } }};
O.classic = {w:80,h:72,fh:28,draw(g,v){ v=v||{}; const c=v.col||'#e6c15a', d=v.col2||'#c9a444', t='#f4f1e6';
  tri(g,t,40,2,14,34); tri(g,c,40,6,10,24); R(g,t,38,9,4,4); R(g,'#3a5d8f',39,10,2,2);
  R(g,t,4,16,72,3); R(g,d,4,19,72,1);
  R(g,c,6,20,68,46); winGrid(g,10,24,2,3,9,13,5,8,v.seed||3,v.night,t); winGrid(g,57,24,2,3,9,13,5,8,(v.seed||3)+9,v.night,t);
  for(let i=0;i<4;i++){ const x=26+i*9; R(g,t,x,20,4,46); R(g,'#d9d5c6',x+3,20,1,46); R(g,t,x-1,20,6,2); R(g,t,x-1,64,6,2); }
  R(g,'#5e3822',37,46,6,20); R(g,'#3e2731',40,46,1,20); R(g,t,36,44,8,2);
  R(g,'#a8acb4',4,66,72,3); R(g,'#8b8f98',2,69,76,3);
  if(v.snow){ R(g,'#fff',4,15,72,2); tri(g,'#fff',40,1,3,8); R(g,'#fff',2,68,76,1); } }};
O.facade = {w:48,h:72,fh:28,draw(g,v){ v=v||{}; const c=v.col||'#e8b0a0', d=v.col2||'#c98f80', t='#f4f1e6';
  R(g,'#5a5e68',0,4,48,4); R(g,t,0,8,48,3); R(g,c,0,11,48,61); R(g,d,0,52,48,20); for(let y=56;y<72;y+=4) R(g,c,0,y,48,1);
  R(g,t,0,50,48,2); winGrid(g,5,15,3,3,15,12,7,8,v.seed||5,v.night,t); winGrid(g,5,56,3,1,15,12,7,10,(v.seed||5)+3,v.night,t);
  if(v.door){ R(g,'#5e3822',20,56,8,16); R(g,t,19,54,10,2); }
  if(v.snow){ R(g,'#fff',0,3,48,2); R(g,'#fff',0,49,48,1); for(let i=0;i<3;i++) R(g,'#fff',4+i*15,24,9,1); } }};
O.lamp = {w:10,h:36,fh:3,ix:3,draw(g,v){ R(g,'#262b44',4,8,2,28); R(g,'#262b44',3,34,4,2); R(g,'#262b44',2,6,6,2); R(g,'#fecf5a',2,1,6,5); R(g,'#fff3c0',3,2,3,2); R(g,'#262b44',1,0,8,1); R(g,'#262b44',4,-0,2,1); }};
O.rail = {w:16,h:12,fh:4,draw(g){ R(g,'#8b8f98',0,2,3,10); R(g,'#a8acb4',0,2,3,1); R(g,'#e8eef4',0,1,3,1); R(g,'#262b44',3,4,13,1); R(g,'#262b44',3,9,13,1); for(let i=0;i<4;i++) R(g,'#262b44',5+i*3,4,1,6); }};
O.audience = {w:16,h:14,fh:6,draw(g,v){ const s=(v&&v.seed)||0; for(let i=0;i<2;i++){ const x=1+i*8, c=['#262b44','#3a4466','#3e2731'][(H(s,i,1)*3)|0]; R(g,c,x,7,6,7); R(g,'#1d1a2b',x+1,2,4,5); R(g,c,x+1,1,4,2); } }};
O.chair = {w:10,h:14,fh:0,draw(g){ R(g,'#3e2731',1,0,8,7); R(g,'#733e39',2,1,6,5); R(g,'#3e2731',0,7,10,3); R(g,'#3e2731',1,10,2,4); R(g,'#3e2731',7,10,2,4); }};

/* home */
O.bookcase = {w:60,h:46,fh:12,draw(g){ R(g,'#5a3a26',0,0,60,46); R(g,'#6f4a30',0,0,60,2); R(g,'#3e2731',0,44,60,2);
  const cols=['#3f6fd8','#733e39','#e8eef4','#5a6988','#a22633','#3e8948','#feae34','#262b44','#8b9bb4'];
  for(let r=0;r<2;r++) for(let b=0;b<3;b++){ const x=2+b*19, y=4+r*21; R(g,'#2a1d1f',x,y,18,17); let px=x+1,i=0; while(px<x+17){ const w=1+(H(b,r,i)*2|0), hh=10+(H(b,r,i+9)*5|0); R(g,cols[(H(b,r,i+30)*cols.length)|0],px,y+17-hh,w,hh); px+=w; i++; }
    R(g,'rgba(200,225,255,.16)',x,y,18,17); R(g,'rgba(255,255,255,.3)',x+2,y+1,1,15); R(g,'#6f4a30',x+9,y,1,17); }
  R(g,'#fee761',40,7,2,2); R(g,'#fff',42,29,5,6); R(g,'#3f6fd8',49,30,5,5); R(g,'#fff',50,27,1,4); }};
O.sofa = {w:38,h:22,fh:12,draw(g){ R(g,'#8b9bb4',0,0,38,10); R(g,'#a0aec4',0,0,38,2); R(g,'#72829c',0,9,38,1); R(g,'#8b9bb4',0,8,5,12); R(g,'#8b9bb4',33,8,5,12); R(g,'#a0aec4',4,10,30,9); R(g,'#72829c',4,18,30,2); R(g,'#72829c',19,10,1,8);
  R(g,'#262b44',5,10,13,9); R(g,'#3a4466',6,11,5,3); R(g,'#5a6988',2,20,2,2); R(g,'#5a6988',34,20,2,2); }};
O.hdesk = {w:28,h:22,fh:10,frames:2,fps:2,draw(g,v,f){ R(g,'#a8743f',0,10,28,7); R(g,'#c48a50',0,10,28,1); R(g,'#8a5c30',0,17,28,1); R(g,'#5e3822',1,18,2,4); R(g,'#5e3822',25,18,2,4);
  R(g,'#8b9bb4',7,2,13,9); R(g,f?'#2ce8f5':'#5fd8f0',8,3,11,7); R(g,'#fff',9,4,6,1); R(g,'#fff',9,6,8,1); R(g,'#fff',9,8,4+f*2,1); R(g,'#c0cbdc',6,11,15,3); R(g,'#8b9bb4',7,12,13,1);
  R(g,'#fff',23,9,3,4); R(g,'#733e39',23,9,3,1); R(g,'#fee761',1,8,4,3); }};
O.cake = {w:34,h:30,fh:8,frames:2,fps:6,draw(g,v,f){ v=v||{};
  R(g,'#c0cbdc',0,26,34,3); R(g,'#fff',1,25,32,2);
  R(g,'#f6a0b8',2,14,30,12); R(g,'#e87a9a',2,24,30,2); for(let i=0;i<8;i++) R(g,'#fff',3+i*4,14,2,3+(i%2)*2);
  R(g,'#fff',2,6,30,9); R(g,'#fff',3,5,28,1); R(g,'#fff',3,15,28,1); R(g,'#fdeef2',4,7,26,7);
  const cc=['#e43b44','#3f6fd8','#feae34','#3e8948','#b55088'];
  for(let i=0;i<5;i++){ const x=5+i*6; R(g,cc[i],x,2,2,4); R(g,'#fff',x,3,2,1);
    if(v.lit){ R(g,((i+f)%2)?'#fee761':'#feae34',x,0,2,2); R(g,'#fff',x+((i+f)%2),1,1,1); } else R(g,'#3e2731',x,1,1,1); }
  for(let i=0;i<6;i++) R(g,'#e43b44',5+i*5,9,2,2); }};

/* china */
O.wizard = {w:84,h:92,fh:22,ix:4,draw(g){
  for(let i=0;i<30;i++){ const hw=14+Math.round(i*26/29)+((i%7===3)?2:0); R(g,(i%6===2)?'#5f6672':'#737a86',42-hw,62+i,hw*2,1); }
  R(g,'#8b9099',20,70,6,2); R(g,'#8b9099',50,78,9,2); R(g,'#5a606b',30,84,12,2);
  const st='#a8a294', st2='#8c8678', rf='#3a4466', rf2='#262b44';
  const tower=(x,y,w,h,rh)=>{ R(g,st,x,y,w,h); R(g,st2,x+w-2,y,2,h); tri(g,rf,x+w/2,y-rh,rh,w/2+1); R(g,rf2,x+w/2,y-rh,1,rh); for(let yy=y+3;yy<y+h-3;yy+=7) R(g,'#fecf5a',x+w/2-1,yy,2,3); };
  R(g,st,22,44,40,20); R(g,st2,22,62,40,2); for(let i=0;i<7;i++) R(g,st,22+i*6,41,3,3);
  tower(16,34,10,30,12); tower(58,30,10,34,14); tower(36,14,12,50,18); tower(28,30,7,20,9); tower(50,36,6,16,8);
  R(g,'#3e2731',38,54,8,10); R(g,'#fecf5a',26,50,2,3); R(g,'#fecf5a',52,50,2,3); R(g,'#fecf5a',31,56,2,3); R(g,'#fecf5a',46,56,2,3);
}};
O.fairy = {w:84,h:96,fh:22,ix:4,draw(g){
  const wl='#f4e3e6', wl2='#dcc4cc', rf='#3f6fd8', rf2='#2f58b0', gd='#feae34';
  const spire=(x,y,w,h,rh)=>{ R(g,wl,x,y,w,h); R(g,wl2,x+w-2,y,2,h); tri(g,rf,x+w/2,y-rh,rh,w/2+1); R(g,rf2,x+w/2,y-rh,1,rh); R(g,gd,x+w/2-0.5,y-rh-3,1,3); for(let yy=y+4;yy<y+h-4;yy+=8) R(g,'#7f97c0',x+w/2-1,yy,2,4); };
  R(g,'#f6c7d0',6,60,72,34); R(g,wl2,6,92,72,2); for(let i=0;i<12;i++) R(g,'#f6c7d0',6+i*6,57,3,3);
  spire(8,46,10,48,14); spire(66,46,10,48,14); spire(20,36,10,58,16); spire(54,36,10,58,16); spire(34,20,16,74,24);
  spire(28,50,6,20,9); spire(50,50,6,20,9);
  R(g,'#b55088',36,74,12,20); R(g,'#3e2731',38,78,8,16); R(g,'#3e2731',39,77,6,1); R(g,gd,36,72,12,2);
  R(g,'#fff',40,40,4,6); R(g,gd,41,34,2,2);
}};
O.lantern = {w:10,h:28,fh:3,ix:3,draw(g){ R(g,'#5e3822',4,4,2,24); R(g,'#5e3822',1,3,8,1); R(g,'#feae34',1,5,3,1); R(g,'#e43b44',0,6,5,6); R(g,'#a22633',0,6,1,6); R(g,'#feae34',1,12,3,1); R(g,'#feae34',2,13,1,3); R(g,'#fee761',2,8,1,2); }};
O.ducktable = {w:32,h:22,fh:10,draw(g){ R(g,'#5e3822',14,14,4,8); R(g,'#fff',0,4,32,11); R(g,'#fff',2,2,28,2); R(g,'#e8eef4',0,13,32,2); R(g,'#c0cbdc',2,15,28,1);
  R(g,'#fff',9,4,14,7); R(g,'#c0cbdc',9,10,14,1); R(g,'#a2462a',11,5,10,4); R(g,'#c9642e',11,5,10,1); for(let i=0;i<5;i++) R(g,'#6e2c1a',12+i*2,5,1,4); R(g,'#f0d2b0',11,8,10,1);
  R(g,'#c9a26b',2,6,5,4); R(g,'#e4c08a',2,6,5,1); R(g,'#3e8948',25,6,4,3); R(g,'#733e39',24,11,6,1); R(g,'#733e39',24,12,6,1); }};
O.shop = {w:64,h:60,fh:26,draw(g,v){ v=v||{}; R(g,'#3a4466',0,2,64,4); R(g,'#d6c9b0',0,6,64,54); R(g,'#a22633',0,14,64,10); R(g,'#feae34',0,13,64,1); R(g,'#feae34',0,24,64,1);
  for(let i=0;i<5;i++){ R(g,'#fee761',10+i*10,17,5,1); R(g,'#fee761',12+i*10,16,1,5); R(g,'#fee761',10+i*10,20,5,1); }
  R(g,'#fecf5a',4,30,20,22); R(g,'#fff3c0',4,30,20,2); R(g,'#5e3822',13,30,2,22); R(g,'#fecf5a',40,30,20,22); R(g,'#fff3c0',40,30,20,2); R(g,'#5e3822',49,30,2,22);
  R(g,'#5e3822',27,30,10,30); R(g,'#733e39',28,31,8,29); R(g,'#feae34',31,44,2,2); R(g,'#8b8f98',0,57,64,3); }};
O.suitcase = {w:18,h:16,fh:8,draw(g,v){ v=v||{}; R(g,'#b55088',1,4,16,12); R(g,'#9a4274',1,4,16,1); R(g,'#9a4274',1,15,16,1); R(g,'#262b44',6,1,6,3); R(g,'#b55088',7,2,4,2); R(g,'#e8a0c8',3,6,1,8); R(g,'#e8a0c8',14,6,1,8);
  if(v.burst){ R(g,'#fee761',2,0,5,5); R(g,'#e43b44',2,2,5,1); R(g,'#fee761',11,-0,5,5); R(g,'#e43b44',11,2,5,1); R(g,'#262b44',1,7,16,1); }
  else R(g,'#feae34',8,9,2,2); }};
O.carryon = {w:14,h:12,fh:6,draw(g){ R(g,'#3a4466',0,3,14,9); R(g,'#262b44',0,11,14,1); R(g,'#262b44',4,0,6,3); R(g,'#3a4466',5,1,4,2); R(g,'#fee761',2,1,3,3); R(g,'#e43b44',2,2,3,1); R(g,'#5a6988',2,6,10,1); }};
O.chips = {w:9,h:11,fh:0,draw(g){ R(g,'#fee761',1,1,7,10); R(g,'#feae34',1,1,7,1); R(g,'#feae34',1,10,7,1); R(g,'#e43b44',1,4,7,3); R(g,'#fff',3,5,3,1); R(g,'#feae34',0,0,1,1); R(g,'#feae34',8,0,1,1); }};
O.word = {w:26,h:14,fh:0,draw(g,v){ const k=(v&&v.k)||0; R(g,'#3a4466',1,0,24,12); R(g,'#3a4466',0,1,26,10); R(g,'#8b9bb4',1,1,24,10); R(g,'#a5b2c6',1,1,24,1);
  R(g,'#3a4466',20,12,4,1); R(g,'#3a4466',21,13,2,1); const d='#262b44';
  if(k===0){ line(g,d,5,3,10,8); line(g,d,10,3,5,8); line(g,d,15,3,20,8); line(g,d,20,3,15,8); }
  else if(k===1){ for(let i=0;i<3;i++){ R(g,d,7+i*5,2,2,5); R(g,d,7+i*5,8,2,2); } }
  else { R(g,d,4,3,18,1); R(g,d,4,6,12,1); R(g,d,4,9,15,1); } }};
O.jobdoor = {w:14,h:20,fh:0,frames:2,fps:2,draw(g,v,f){ v=v||{}; R(g,'#262b44',0,0,14,20);
  if(v.off){ R(g,'#1a2038',2,2,10,18); } else { R(g,'#fecf5a',2,2,10,18); R(g,'#fff3c0',2,2,10,2); R(g,'#733e39',3,13,8,2); R(g,'#262b44',5,7,5,5); R(g,f?'#2ce8f5':'#5fd8f0',6,8,3,3); R(g,'#5e3822',4,15,1,5); R(g,'#5e3822',9,15,1,5); } }};
O.balloon = {w:8,h:18,fh:0,draw(g,v){ const c=(v&&v.col)||'#e43b44'; disc(g,c,4,4,3); R(g,'#fff',2,2,1,2); R(g,'#c0cbdc',4,8,1,10); }};

A.objSprite = function(type,v,f){ const d=O[type]; const key='o|'+type+'|'+(v?JSON.stringify(v):'')+'|'+(f||0);
  return A.sprite(key,d.w,d.h+4,g=>{ g.translate(0,4); d.draw(g,v,f||0); }); };
A.OBJ_PAD = 4; // sprites have 4px of headroom above their declared height
})();
