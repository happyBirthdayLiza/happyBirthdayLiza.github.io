/* Engine: input, scenes, entities, dialogue, effects. */
(function(){
'use strict';
const A = window.Art, AU = window.AU, R = A.R, H = A.hash;
const $ = id => document.getElementById(id);
const G = window.G = {
  lang:'en', text:{}, scenes:{}, chapters:[], traits:[], flags:{},
  ents:[], zones:[], followers:[], trail:[], busy:0, modal:0, t:0, mini:null,
  speedMul:1, dark:null, tint:null, weather:null, confetti:false, hudGlow:null, fast:false,
  vw:320, vh:180, scale:3, camX:0, camY:0, shakeT:0, target:null, running:false
};
G.player = { kind:'person', isPlayer:true, look:A.looks.lizaKid, x:0, y:0, dir:0, moving:false };
let canvas, g, ground=null, dk=null, dg=null, waterTiles=[];
const keys = {}, stick = {x:0,y:0,id:null,ox:0,oy:0};

/* ---------- text ---------- */
G.addText = o => Object.assign(G.text,o);
G.T = k => { const v=G.text[k]; if(!v) return k; return (G.lang==='ru'&&v[1]!=null)?v[1]:v[0]; };

/* ---------- timing ---------- */
G.wait = ms => new Promise(r=>setTimeout(r,G.fast?Math.min(ms,10):ms));
G.run = async function(fn){ G.busy++; try{ await fn(); }catch(e){ console.error(e); } finally{ G.busy--; G.actPressed=false; } };

/* ---------- input ---------- */
const actWaiters = [];
function fireAct(){
  AU.init();
  if(actWaiters.length){ actWaiters.shift()(); return; }
  if(G.mini&&G.mini.onAct){ G.mini.onAct(); return; }
  G.actPressed = true;
}
G.fireAct = fireAct;
G.waitAct = () => G.fast ? Promise.resolve() : new Promise(r=>actWaiters.push(r));
addEventListener('keydown',e=>{
  keys[e.code]=true;
  if(e.repeat) return;
  if(['Space','Enter','KeyE','KeyZ'].includes(e.code)){ if(G.running){ e.preventDefault(); fireAct(); } }
  if(e.code.startsWith('Arrow')) e.preventDefault();
});
addEventListener('keyup',e=>{ keys[e.code]=false; });
addEventListener('blur',()=>{ for(const k in keys) keys[k]=false; stick.x=stick.y=0; });

function setupPointer(){
  const st=$('stage'), sk=$('stick'), kn=$('knob');
  if(matchMedia('(pointer:coarse)').matches) document.body.classList.add('touch');
  st.addEventListener('pointerdown',e=>{
    if(!G.running) return;
    if(e.target.closest('button')) return;
    if(e.pointerType!=='mouse') document.body.classList.add('touch');
    if(G.modal){ e.preventDefault(); fireAct(); return; }
    if(e.pointerType==='mouse'){ fireAct(); return; }
    e.preventDefault();
    stick.id=e.pointerId; stick.ox=e.clientX; stick.oy=e.clientY; stick.x=stick.y=0;
    sk.style.display='block'; sk.style.left=e.clientX+'px'; sk.style.top=e.clientY+'px'; kn.style.transform='';
  });
  st.addEventListener('pointermove',e=>{
    if(e.pointerId!==stick.id) return;
    let dx=e.clientX-stick.ox, dy=e.clientY-stick.oy; const d=Math.hypot(dx,dy), max=42;
    if(d>max){ dx*=max/d; dy*=max/d; }
    kn.style.transform='translate('+dx+'px,'+dy+'px)';
    if(d<9){ stick.x=stick.y=0; } else { stick.x=dx/max; stick.y=dy/max; }
  });
  const end=e=>{ if(e.pointerId!==stick.id) return; stick.id=null; stick.x=stick.y=0; sk.style.display='none'; };
  st.addEventListener('pointerup',end); st.addEventListener('pointercancel',end);
  $('act').addEventListener('pointerdown',e=>{ e.preventDefault(); e.stopPropagation(); fireAct(); });
  $('mute').addEventListener('click',()=>{ AU.init(); AU.setMuted(!AU.muted); $('mute').classList.toggle('off',AU.muted); $('mute').blur(); });
}
function setModal(d){ G.modal+=d; document.body.classList.toggle('modal',G.modal>0); }

/* ---------- dialogue / UI ---------- */
G.say = async function(list,who){
  if(!Array.isArray(list)) list=[list];
  const dlg=$('dlg'), nm=$('dlg-name'), tx=$('dlg-text');
  setModal(1); dlg.classList.add('on');
  for(const k of list){
    const full=G.T(k);
    nm.textContent = who?G.T('n.'+who):''; nm.style.display = who?'':'none';
    dlg.classList.toggle('narr',!who);
    let i=0, done=false; tx.textContent='';
    const timer=setInterval(()=>{ i+=2; tx.textContent=full.slice(0,i); if(i%8===0) AU.sfx('type'); if(i>=full.length){ clearInterval(timer); done=true; } },26);
    await G.waitAct();
    if(!done){ clearInterval(timer); tx.textContent=full; done=true; await G.waitAct(); }
    clearInterval(timer); AU.sfx('next');
  }
  dlg.classList.remove('on'); setModal(-1);
};
G.give = async function(id){
  if(!G.traits.includes(id)) G.traits.push(id);
  AU.sfx('trait');
  const t=$('toast');
  t.innerHTML='<img class="px" src="'+A.iconURL(id)+'"><div><small>'+G.T('ui.gained')+'</small><b>'+G.T('t.'+id)+'</b></div>';
  t.classList.add('on'); await G.wait(2300); t.classList.remove('on'); await G.wait(300);
};
G.objective = function(s){ const o=$('obj'); if(!s){ o.classList.remove('on'); return; } o.textContent=s; o.classList.add('on'); };
G.fade = async function(on,ms){ const f=$('fade'); ms=G.fast?1:(ms||500); f.style.transitionDuration=ms+'ms'; f.style.opacity=on?1:0; await G.wait(ms+30); };
G.card = async function(t,s,during){
  const c=$('card'); $('card-t').textContent=G.T(t); $('card-s').textContent=s?G.T(s):'';
  c.classList.add('on'); await G.wait(650);
  if(during) await during();
  $('fade').style.transitionDuration='1ms'; $('fade').style.opacity=0;
  await G.wait(2300); c.classList.remove('on'); await G.wait(650);
};
G.panel = function(html){ const p=$('panel'); p.innerHTML=html; p.classList.add('on'); setModal(1); return p; };
G.panelClose = function(){ const p=$('panel'); if(p.classList.contains('on')){ p.classList.remove('on'); p.innerHTML=''; setModal(-1); } };
G.shake = ms => { G.shakeT = (ms||300)/1000; };
G.emote = function(e,kind,ms){ e.emote={kind,until:G.t+(ms||1400)/1000}; };
G.sfx = n => AU.sfx(n);

/* ---------- scene building ---------- */
function builder(sc){
  const tiles=new Array(sc.w*sc.h).fill(sc.base||'grass');
  const m={
    w:sc.w, h:sc.h, tiles,
    get(x,y){ return (x<0||y<0||x>=sc.w||y>=sc.h)?null:tiles[y*sc.w+x]; },
    set(x,y,t){ if(x>=0&&y>=0&&x<sc.w&&y<sc.h) tiles[y*sc.w+x]=t; },
    fill(t){ tiles.fill(t); },
    rect(x,y,w,h,t){ for(let j=y;j<y+h;j++) for(let i=x;i<x+w;i++) m.set(i,j,t); },
    obj(type,tx,ty,o){ const d=A.obj[type]; const e=Object.assign({type,kind:'obj',def:d,x:tx*16,y:(ty+1)*16},o||{}); if(e.dx){ e.x+=e.dx; } if(e.dy){ e.y+=e.dy; } if(!d){ console.error('missing art for object: '+type); return e; } G.ents.push(e); return e; },
    npc(id,look,tx,ty,o){ const e=Object.assign({id,kind:'person',look:A.looks[look],x:tx*16+8,y:ty*16+12,dir:0,solid:true},o||{}); G.ents.push(e); return e; },
    dog(id,tx,ty,o){ const e=Object.assign({id,kind:'dog',x:tx*16+8,y:ty*16+12},o||{}); G.ents.push(e); return e; },
    zone(tx,ty,tw,th,fn,o){ const z=Object.assign({x0:tx*16,y0:ty*16,x1:(tx+tw)*16,y1:(ty+th)*16,fn},o||{}); G.zones.push(z); return z; },
    spawn(x,y,dir){ m.spawnPt={x,y,dir}; },
    scatter(type,n,x,y,w,h,seed,on,o){ let placed=0; const used={};
      for(let i=0;i<n*8&&placed<n;i++){ const tx=x+(H(seed,i,1)*w|0), ty=y+(H(seed,i,2)*h|0), k=tx+','+ty;
        if(used[k]||(on&&m.get(tx,ty)!==on)) continue; used[k]=1; placed++;
        m.obj(type,tx,ty,Object.assign({dx:(H(seed,i,3)*5|0)-2,dy:(H(seed,i,4)*5|0)-2},o||{})); } }
  };
  return m;
}
G.load = function(name,spawn){
  const sc=G.scenes[name]; G.scene=sc; G.sceneName=name;
  G.ents=[]; G.zones=[]; G.dark=null; G.tint=null; G.weather=sc.weather||null; G.speedMul=1; G.target=null;
  const m=builder(sc); sc.build(m); sc._tiles=m.tiles;
  ground=A.mk(sc.w*16,sc.h*16); const gg=ground.getContext('2d'); waterTiles=[];
  for(let y=0;y<sc.h;y++) for(let x=0;x<sc.w;x++){ const n=m.tiles[y*sc.w+x], t=A.tiles[n]; if(!t){ console.warn('no tile',n); continue; } t.draw(gg,x*16,y*16,x,y,m); if(t.water) waterTiles.push([x,y]); }
  const p=G.player, sp=spawn||m.spawnPt||{x:1,y:1};
  p.x=sp.x*16+8; p.y=sp.y*16+12; if(sp.dir!=null) p.dir=sp.dir; p.moving=false; p.path=null; p.hidden=false;
  G.ents.push(p); G.trail=[];
  G.followers.forEach(f=>{ f.x=p.x; f.y=p.y; f.path=null; G.ents.push(f); });
  AU.music(typeof sc.music==='function'?sc.music():(sc.music||null));
  AU.rain(G.weather==='rain');
};
G.go = async function(name,spawn){ AU.sfx('door'); await G.fade(1,350); G.load(name,spawn); await G.fade(0,350); };
G.ent = id => G.ents.find(e=>e.id===id);
G.remove = e => { const i=G.ents.indexOf(e); if(i>=0) G.ents.splice(i,1); };
G.follow = e => { if(!G.followers.includes(e)) G.followers.push(e); e.solid=false; e.interact=null; if(!G.ents.includes(e)) G.ents.push(e); };
G.unfollow = e => { const i=G.followers.indexOf(e); if(i>=0) G.followers.splice(i,1); };
G.walk = function(e,x,y,sp){ if(G.fast){ e.x=x; e.y=y; return Promise.resolve(); } return new Promise(res=>{ e.path={x,y,sp:sp||60,res}; }); };
G.wander = function(x0,y0,x1,y1,sp){ let tx=null,ty=null,rest=0; return function(e,dt){
  if(rest>0){ rest-=dt; e.moving=false; return; }
  if(tx==null){ tx=x0+Math.random()*(x1-x0); ty=y0+Math.random()*(y1-y0); }
  const dx=tx-e.x, dy=ty-e.y, d=Math.hypot(dx,dy);
  if(d<2){ tx=null; rest=.5+Math.random()*2; return; }
  e.x+=dx/d*sp*dt; e.y+=dy/d*sp*dt; e.moving=true; e.flip=dx>0; if(e.kind==='person') e.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?1:2):(dy<0?3:0); }; };

/* ---------- collision ---------- */
function boxOf(e){
  if(e.solid===false) return null;
  if(e.kind==='person') return e.solid?[e.x-5,e.y-5,e.x+5,e.y]:null;
  if(e.kind!=='obj'||!e.def.fh) return null;
  const ix=e.def.ix||0; return [e.x+ix,e.y-e.def.fh,e.x+e.def.w-ix,e.y];
}
function ibox(e){ return boxOf(e) || (e.kind==='obj' ? [e.x,e.y-Math.min(e.def.h,14),e.x+e.def.w,e.y] : [e.x-5,e.y-5,e.x+5,e.y]); }
function tileSolid(tx,ty){ const sc=G.scene; if(tx<0||ty<0||tx>=sc.w||ty>=sc.h) return true; const t=A.tiles[sc._tiles[ty*sc.w+tx]]; return !!(t&&t.solid); }
function hitTiles(x,y){ const x0=Math.floor((x-4)/16), x1=Math.floor((x+3.99)/16), y0=Math.floor((y-5)/16), y1=Math.floor((y-.01)/16);
  for(let ty=y0;ty<=y1;ty++) for(let tx=x0;tx<=x1;tx++) if(tileSolid(tx,ty)) return true; return false; }
function hitEnts(x,y){ for(const e of G.ents){ if(e.isPlayer||e.hidden) continue; const b=boxOf(e); if(b&&x+4>b[0]&&x-4<b[2]&&y>b[1]&&y-5<b[3]) return true; } return false; }
function move(p,dx,dy){
  const stuck=hitEnts(p.x,p.y);
  const ok=(x,y)=>!hitTiles(x,y)&&(stuck||!hitEnts(x,y));
  if(dx&&ok(p.x+dx,p.y)) p.x+=dx;
  if(dy&&ok(p.x,p.y+dy)) p.y+=dy;
}
function findTarget(){
  const p=G.player; let best=null, bd=13;
  for(const e of G.ents){ if(!e.interact||e.hidden) continue; const b=ibox(e);
    const dx=Math.max(b[0]-p.x,0,p.x-b[2]), dy=Math.max(b[1]-(p.y-3),0,(p.y-3)-b[3]), d=Math.hypot(dx,dy);
    if(d<bd){ bd=d; best=e; } }
  return best;
}

/* ---------- update ---------- */
function update(dt){
  G.t+=dt; const p=G.player;
  if(G.shakeT>0) G.shakeT-=dt;
  if(G.mini) G.mini.update(dt);
  let dx=0, dy=0;
  if(!G.busy&&!G.mini&&!G.modal){
    if(keys.ArrowLeft||keys.KeyA) dx-=1; if(keys.ArrowRight||keys.KeyD) dx+=1;
    if(keys.ArrowUp||keys.KeyW) dy-=1; if(keys.ArrowDown||keys.KeyS) dy+=1;
    dx+=stick.x; dy+=stick.y;
    const len=Math.hypot(dx,dy); if(len>1){ dx/=len; dy/=len; }
  }
  if(!p.path) p.moving=false;
  if(dx||dy){
    const sp=(G.scene.speed||74)*G.speedMul*dt;
    move(p,dx*sp,dy*sp);
    p.dir = Math.abs(dx)>Math.abs(dy) ? (dx<0?1:2) : (dy<0?3:0);
    p.moving=true;
  }
  // scripted walking
  for(const e of G.ents){ if(!e.path) continue; const q=e.path, ddx=q.x-e.x, ddy=q.y-e.y, d=Math.hypot(ddx,ddy), st=q.sp*dt;
    if(d<=st){ e.x=q.x; e.y=q.y; e.moving=false; e.path=null; q.res(); }
    else { e.x+=ddx/d*st; e.y+=ddy/d*st; e.moving=true; e.flip=ddx>0; if(e.kind==='person') e.dir=Math.abs(ddx)>Math.abs(ddy)?(ddx<0?1:2):(ddy<0?3:0); } }
  // trail + followers
  const last=G.trail[G.trail.length-1];
  if(!last||Math.hypot(last.x-p.x,last.y-p.y)>=2){ G.trail.push({x:p.x,y:p.y}); if(G.trail.length>300) G.trail.shift(); }
  G.followers.forEach((f,i)=>{ if(f.path) return; const idx=G.trail.length-1-(i+1)*8, tg=G.trail[Math.max(0,idx)]; if(!tg) return;
    const ddx=tg.x-f.x, ddy=tg.y-f.y, d=Math.hypot(ddx,ddy); f.moving=false;
    if(d>1.5){ const st=Math.min(d,Math.max(70,d*5)*dt); f.x+=ddx/d*st; f.y+=ddy/d*st; f.moving=true; if(Math.abs(ddx)>.3) f.flip=ddx>0;
      if(f.kind==='person') f.dir=Math.abs(ddx)>Math.abs(ddy)?(ddx<0?1:2):(ddy<0?3:0); } });
  for(const e of G.ents) if(e.update) e.update(e,dt);
  if(G.scene.update) G.scene.update(dt);
  if(G.busy||G.mini||G.modal){ G.target=null; $('act').classList.remove('hot'); return; }
  // pickups
  for(const e of G.ents.slice()){ if(!e.pickup||e.hidden) continue; const cx=e.kind==='obj'?e.x+e.def.w/2:e.x, cy=e.y-3;
    if(Math.hypot(cx-p.x,cy-(p.y-3))<11){ G.remove(e); AU.sfx('pick'); const fn=e.pickup; G.run(()=>Promise.resolve(fn(e))); return; } }
  // zones
  for(const z of G.zones){ const inside=p.x>=z.x0&&p.x<z.x1&&p.y>=z.y0&&p.y<z.y1+4;
    if(inside&&!z.was&&!z.done&&(!z.when||z.when())){ z.was=true; if(z.once) z.done=true; G.run(z.fn); return; }
    z.was=inside; }
  // interact
  G.target=findTarget(); $('act').classList.toggle('hot',!!G.target);
  if(G.actPressed){ G.actPressed=false; const tg=G.target; if(tg){ const dxx=(tg.kind==='obj'?tg.x+tg.def.w/2:tg.x)-p.x, dyy=(tg.y-4)-p.y;
      p.dir=Math.abs(dxx)>Math.abs(dyy)?(dxx<0?1:2):(dyy<0?3:0); G.run(()=>Promise.resolve(tg.interact(tg))); } }
}

/* ---------- draw ---------- */
const EMO = {
  heart:[['.r.r.','rrrrr','rrrrr','.rrr.','..r..'],{r:'#e43b44'}],
  bang: [['.y.','.y.','.y.','...','.y.'],{y:'#feae34'}],
  tear: [['..b..','.bbb.','bbwbb','bbbbb','.bbb.'],{b:'#3b8fd0',w:'#c0e4ff'}],
  note: [['..nnn','..n.n','..n..','nnn..','nnn..'],{n:'#262b44'}],
  dots: [['.....','.....','w.w.w','.....','.....'],{w:'#ffffff'}],
  zzz:  [['www..','..w..','.w...','www..','.....'],{w:'#ffffff'}]
};
function emo(kind,x,y){ const d=EMO[kind]; if(!d) return; R(g,'rgba(24,20,37,.75)',x-1,y-1,d[0][0].length+2,7);
  for(let j=0;j<5;j++) for(let i=0;i<d[0][j].length;i++){ const c=d[1][d[0][j][i]]; if(c) R(g,c,x+i,y+j,1,1); } }
function topOf(e){ return e.kind==='obj' ? e.y-e.def.h : (e.kind==='dog' ? e.y-12 : e.y-(8+(e.look.bh||7)+(e.look.lh||5))-1); }
function midX(e){ return e.kind==='obj' ? e.x+e.def.w/2 : e.x; }
function drawEnt(e,cx,cy){
  if(e.hidden) return;
  if(e.kind==='person'){
    R(g,'rgba(0,0,0,.22)',e.x-5-cx,e.y-2-cy,10,3);
    const fr=e.moving?1+((G.t*7|0)%2):0, s=A.person(e.look,e.dir,fr), oy=e.sit?3:0;
    g.drawImage(s,Math.round(e.x-8-cx),Math.round(e.y-23-cy+oy));
    if(e.carry){ const c=A.objSprite(e.carry,null,0); g.drawImage(c,Math.round(e.x-A.obj[e.carry].w/2-cx),Math.round(e.y-6-A.obj[e.carry].h/2-4-cy+oy)); }
  } else if(e.kind==='dog'){
    R(g,'rgba(0,0,0,.22)',e.x-5-cx,e.y-1-cy,10,2);
    g.drawImage(A.dog({frame:e.moving?((G.t*8|0)%2):0,flip:!!e.flip,puppy:!!e.puppy,hat:!!e.hat}),Math.round(e.x-8-cx),Math.round(e.y-15-cy));
  } else {
    const d=e.def, f=d.frames?((G.t*(d.fps||3))|0)%d.frames:0;
    const spr=A.objSprite(e.type,e.v,e.frame!=null?e.frame:f), ox=Math.round(e.x-cx), oy=Math.round(e.y-d.h-4-cy+(e.bob?Math.sin(G.t*3+e.x)*1.5:0));
    if(e.flip&&d.flip){ g.save(); g.translate(ox+d.w,oy); g.scale(-1,1); g.drawImage(spr,0,0); g.restore(); } else g.drawImage(spr,ox,oy);
  }
  if(e.draw) e.draw(g,cx,cy,e);
  const tx=Math.round(midX(e)-cx), ty=Math.round(topOf(e)-cy);
  if(e.emote){ if(G.t>e.emote.until) e.emote=null; else emo(e.emote.kind,tx-2,ty-9); }
  else if(G.target===e){ const b=Math.round(Math.sin(G.t*8)*1.5); R(g,'#181425',tx-3,ty-9+b,7,4); R(g,'#181425',tx-2,ty-5+b,5,1); R(g,'#181425',tx-1,ty-4+b,3,1);
    R(g,'#feae34',tx-2,ty-8+b,5,2); R(g,'#feae34',tx-1,ty-6+b,3,1); R(g,'#feae34',tx,ty-5+b,1,1); }
  else if(e.hint&&e.interact){ const ph=(G.t*3+e.x*.1)%2; if(ph<1.2){ const s=ph<.6?1:2; R(g,'#fff7c0',tx,ty-6-s,1,1+s*2); R(g,'#fff7c0',tx-s,ty-6,1+s*2,1); } }
}
function draw(){
  const sc=G.scene; if(!sc) return; const p=G.player, mw=sc.w*16, mh=sc.h*16, vw=G.vw, vh=G.vh;
  let cx = mw<=vw ? -((vw-mw)>>1) : Math.max(0,Math.min(mw-vw,Math.round(p.x-vw/2)));
  let cy = mh<=vh ? -((vh-mh)>>1) : Math.max(0,Math.min(mh-vh,Math.round(p.y-12-vh/2)));
  if(G.shakeT>0){ cx+=Math.round((Math.random()-.5)*5); cy+=Math.round((Math.random()-.5)*5); }
  G.camX=cx; G.camY=cy;
  g.fillStyle=sc.bg||'#181425'; g.fillRect(0,0,vw,vh);
  g.drawImage(ground,-cx,-cy);
  const ph=(G.t*1.5)|0;
  for(const w of waterTiles){ const x=w[0]*16-cx, y=w[1]*16-cy; if(x<-16||y<-16||x>vw||y>vh) continue;
    const k=(w[0]*7+w[1]*13+ph)%6; if(k<2) R(g,'rgba(255,255,255,.28)',x+2+k*5,y+4+((w[0]+ph)%3)*4,4,1); }
  if(sc.under) sc.under(g,cx,cy);
  const list=G.ents.slice().sort((a,b)=>(a.y+(a.z||0))-(b.y+(b.z||0)));
  for(const e of list){ if(e.x-cx>vw+100||e.x-cx<-140||e.y-cy<-20||e.y-cy>vh+120) continue; drawEnt(e,cx,cy); }
  if(sc.over) sc.over(g,cx,cy);
  if(G.tint){ g.fillStyle=G.tint; g.fillRect(0,0,vw,vh); }
  if(G.dark&&G.dark.a>0.01){
    if(!dk||dk.width!==vw||dk.height!==vh){ dk=A.mk(vw,vh); dg=dk.getContext('2d'); }
    dg.globalCompositeOperation='source-over'; dg.clearRect(0,0,vw,vh); dg.fillStyle='rgba('+(G.dark.col||'10,12,32')+','+G.dark.a+')'; dg.fillRect(0,0,vw,vh);
    dg.globalCompositeOperation='destination-out';
    const light=(x,y,r)=>{ if(r<=1) return; const gr=dg.createRadialGradient(x,y,r*.25,x,y,r); gr.addColorStop(0,'rgba(0,0,0,1)'); gr.addColorStop(1,'rgba(0,0,0,0)'); dg.fillStyle=gr; dg.fillRect(x-r,y-r,r*2,r*2); };
    for(const e of G.ents) if(e.light&&!e.hidden) light(midX(e)-cx,e.y-(e.lightY||0)-cy,e.light);
    if(G.dark.r) light(p.x-cx,p.y-10-cy,G.dark.r);
    g.drawImage(dk,0,0);
  }
  if(G.weather==='rain'){ g.fillStyle='rgba(170,195,235,.5)'; const n=(vw*vh/700)|0;
    for(let i=0;i<n;i++){ const x=((H(i,1,7)*vw-G.t*50*(1+H(i,2,3)))%vw+vw)%vw, y=(H(i,3,9)*vh+G.t*280*(.8+H(i,4,1)*.4))%vh; g.fillRect(x|0,y|0,1,4); } }
  if(G.weather==='snow'){ g.fillStyle='#fff'; const n=(vw*vh/900)|0;
    for(let i=0;i<n;i++){ const x=((H(i,1,7)*vw+Math.sin(G.t*.8+i)*8+G.t*6)%vw+vw)%vw, y=(H(i,3,9)*vh+G.t*(16+H(i,4,1)*14))%vh; g.fillRect(x|0,y|0,1+(i%3===0),1+(i%3===0)); } }
  if(G.confetti){ const cc=['#e43b44','#feae34','#fee761','#63c74d','#2ce8f5','#b55088','#fff']; const n=(vw*vh/500)|0;
    for(let i=0;i<n;i++){ const x=((H(i,5,7)*vw+Math.sin(G.t*2+i)*10)%vw+vw)%vw, y=(H(i,6,9)*vh+G.t*(30+H(i,7,1)*30))%vh; g.fillStyle=cc[i%cc.length]; g.fillRect(x|0,y|0,2,((G.t*6+i)|0)%2?2:1); } }
  if(G.mini&&G.mini.draw) G.mini.draw(g);
  // traits
  if(G.traits.length){ R(g,'rgba(24,20,37,.6)',3,3,G.traits.length*11+3,13);
    G.traits.forEach((id,i)=>{ const x=5+i*11; if(G.hudGlow===id){ R(g,'#fee761',x-1,4,11,11); } g.drawImage(A.icon(id),x,5); }); }
}

/* ---------- rhythm mini-game ---------- */
G.rhythm = function(o){
  return new Promise(res=>{
    const spb=60/o.bpm, lead=o.lead==null?4:o.lead; let t=-lead*spb, tick=-lead, fx=0, good=0;
    const st=new Array(o.beats.length).fill(0), end=o.beats[o.beats.length-1]+1.5;
    if(G.fast){ res({hits:o.beats.length,total:o.beats.length}); return; }
    G.mini={
      update(dt){ t+=dt; fx-=dt; const b=t/spb;
        while(b>=tick){ if(tick<0||o.click) AU.sfx(tick%4===0?'tick':'tock'); tick++; }
        o.beats.forEach((bt,i)=>{ if(!st[i]&&b>bt+.42){ st[i]=-1; if(o.auto) AU.note(o.notes[i%o.notes.length],spb*.9,0,.03); } });
        if(b>end){ G.mini=null; res({hits:good,total:st.length}); } },
      onAct(){ const b=t/spb; let bi=-1, bd=.42; o.beats.forEach((bt,i)=>{ const d=Math.abs(bt-b); if(!st[i]&&d<bd){ bd=d; bi=i; } });
        if(bi>=0){ st[bi]=1; good++; fx=.18; const dur=(o.durs?o.durs[bi]:1)*spb; AU.note(o.notes[bi%o.notes.length],Math.max(.25,dur*.95)); }
        else AU.sfx('miss'); },
      draw(g){ const vw=G.vw, y=Math.max(54,Math.round(G.vh*.17)), x0=Math.round(vw*.24), ppb=30, b=t/spb;
        R(g,'rgba(24,20,37,.82)',0,y-14,vw,28); R(g,'#3a4466',0,y-14,vw,1); R(g,'#3a4466',0,y+13,vw,1);
        for(let k=Math.ceil(b-4);k<b+12;k++){ const x=x0+(k-b)*ppb; if(x>0&&x<vw) R(g,'rgba(255,255,255,.12)',x,y-8,1,16); }
        R(g,fx>0?'#fee761':'#feae34',x0-8,y-9,17,1); R(g,fx>0?'#fee761':'#feae34',x0-8,y+8,17,1); R(g,fx>0?'#fee761':'#feae34',x0-9,y-8,1,16); R(g,fx>0?'#fee761':'#feae34',x0+8,y-8,1,16);
        if(fx>0) R(g,'rgba(254,231,97,.35)',x0-8,y-8,16,16);
        o.beats.forEach((bt,i)=>{ if(st[i]===1) return; const x=Math.round(x0+(bt-b)*ppb); if(x<-8||x>vw+8) return;
          const c=st[i]===-1?'#5a6988':'#ffffff', c2=st[i]===-1?'#3a4466':'#c0cbdc'; R(g,c2,x-4,y-3,9,7); R(g,c2,x-3,y-4,7,9); R(g,c,x-3,y-3,7,6); R(g,c,x-2,y-4,5,1); });
        // metronome
        const a=Math.sin(b*Math.PI)*.6, mx=x0, my=y+30; R(g,'#733e39',mx-4,my-2,9,6); for(let i=0;i<12;i++) R(g,'#feae34',mx+Math.sin(a)*i,my-2-i,1,1); R(g,'#fee761',mx+Math.sin(a)*8-1,my-11,3,2);
      }
    };
  });
};

/* ---------- boot ---------- */
function resize(){
  const W=innerWidth, H2=innerHeight;
  G.scale=Math.max(1,Math.floor(Math.min(W,H2)/168)); if(Math.max(W,H2)/G.scale>520) G.scale++;
  G.vw=Math.ceil(W/G.scale); G.vh=Math.ceil(H2/G.scale);
  canvas.width=G.vw; canvas.height=G.vh; canvas.style.width=(G.vw*G.scale)+'px'; canvas.style.height=(G.vh*G.scale)+'px';
  g.imageSmoothingEnabled=false;
}
let lastT=0;
function frame(ts){
  const dt=Math.min(.05,(ts-lastT)/1000||0); lastT=ts;
  if(G.running&&G.scene){ update(dt); draw(); }
  requestAnimationFrame(frame);
}
G.boot = function(){
  canvas=$('game'); g=canvas.getContext('2d'); resize(); addEventListener('resize',resize);
  setupPointer(); requestAnimationFrame(frame);
};
// test hook: advance the simulation without waiting for real time
G.step = function(sec){ for(let i=0;i<sec*30;i++) update(1/30); draw(); };
})();
