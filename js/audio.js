/* Tiny WebAudio synth: sound effects, an accordion voice, and looping chapter music. */
(function(){
'use strict';
const AU = window.AU = { ctx:null, muted:false, master:null, musicGain:null };
const f = n => 261.63*Math.pow(2,n/12);

AU.init = function(){
  if(AU.ctx) { if(AU.ctx.state==='suspended') AU.ctx.resume(); return; }
  try{
    const C = window.AudioContext||window.webkitAudioContext; AU.ctx = new C();
    AU.master = AU.ctx.createGain(); AU.master.gain.value = AU.muted?0:1; AU.master.connect(AU.ctx.destination);
    AU.musicGain = AU.ctx.createGain(); AU.musicGain.gain.value = .5; AU.musicGain.connect(AU.master);
  }catch(e){ AU.ctx=null; }
};
AU.setMuted = function(m){ AU.muted=m; if(AU.master) AU.master.gain.value = m?0:1; };

function tone(freq,dur,type,vol,when,slide,dest){
  if(!AU.ctx) return; const c=AU.ctx, t=c.currentTime+(when||0);
  const o=c.createOscillator(), g=c.createGain(); o.type=type||'square'; o.frequency.setValueAtTime(freq,t);
  if(slide) o.frequency.exponentialRampToValueAtTime(slide,t+dur);
  g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol||.08,t+.012); g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  o.connect(g); g.connect(dest||AU.master); o.start(t); o.stop(t+dur+.03);
}
function noise(dur,vol,when,freq,q,dest){
  if(!AU.ctx) return; const c=AU.ctx, t=c.currentTime+(when||0), n=Math.floor(c.sampleRate*dur);
  const b=c.createBuffer(1,n,c.sampleRate), d=b.getChannelData(0); for(let i=0;i<n;i++) d[i]=Math.random()*2-1;
  const s=c.createBufferSource(); s.buffer=b; const fl=c.createBiquadFilter(); fl.type='bandpass'; fl.frequency.value=freq||1800; fl.Q.value=q||.8;
  const g=c.createGain(); g.gain.setValueAtTime(vol||.08,t); g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  s.connect(fl); fl.connect(g); g.connect(dest||AU.master); s.start(t);
}

const SFX = {
  type(){ tone(620+Math.random()*120,.03,'square',.018); },
  next(){ tone(520,.06,'triangle',.06); },
  pick(){ tone(f(12),.07,'square',.05); tone(f(19),.1,'square',.05,.07); },
  trait(){ [0,4,7,12,16].forEach((n,i)=>tone(f(n),.22,'triangle',.11,i*.09)); },
  tick(){ tone(1500,.03,'square',.05); },
  tock(){ tone(1000,.03,'square',.035); },
  miss(){ tone(150,.12,'sawtooth',.05,0,110); },
  hit(){ tone(110,.2,'square',.1,0,50); noise(.15,.12,0,300,.5); },
  door(){ tone(180,.08,'square',.05); tone(140,.1,'square',.05,.08); },
  meow(){ tone(700,.18,'sine',.08,0,950); tone(950,.2,'sine',.07,.16,620); },
  bark(){ tone(420,.07,'square',.08,0,300); tone(480,.08,'square',.08,.12,320); },
  buzz(){ for(let i=0;i<2;i++) tone(95,.22,'square',.07,i*.32); },
  msg(){ tone(f(16),.08,'sine',.09); tone(f(21),.14,'sine',.09,.09); },
  chalk(){ for(let i=0;i<5;i++) noise(.05,.05,i*.09,3200,3); },
  blow(){ noise(.6,.12,0,700,.4); },
  fire(){ noise(.4,.08,0,500,.6); tone(200,.3,'triangle',.05,0,320); },
  cry(){ tone(520,.25,'sine',.05,0,400); tone(470,.3,'sine',.05,.3,350); },
  applause(){ for(let i=0;i<40;i++) noise(.05+Math.random()*.05,.05,i*.06+Math.random()*.04,1500+Math.random()*1500,1.2); },
  pop(){ tone(300,.1,'square',.1,0,900); noise(.12,.1,0,2000,1); },
  step(){ noise(.03,.015,0,900,1); }
};
AU.sfx = function(n){ if(AU.ctx&&SFX[n]) SFX[n](); };

// accordion-ish voice
AU.note = function(n,dur,when,vol){
  if(!AU.ctx) return; const c=AU.ctx, t=c.currentTime+(when||0); dur=dur||.38;
  const g=c.createGain(), lp=c.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=2100;
  g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol||.07,t+.03); g.gain.setValueAtTime(vol||.07,t+dur*.7); g.gain.linearRampToValueAtTime(0,t+dur);
  [[1,'sawtooth',0],[1,'square',7],[2,'sawtooth',-5],[.5,'square',0]].forEach(p=>{ const o=c.createOscillator(); o.type=p[1]; o.frequency.value=f(n)*p[0]; o.detune.value=p[2]; o.connect(lp); o.start(t); o.stop(t+dur+.05); });
  lp.connect(g); g.connect(AU.master);
};
AU.tune = function(notes,durs,bpm){ let t=0; const spb=60/bpm; notes.forEach((n,i)=>{ const d=durs[i]*spb; if(n!=null) AU.note(n,d*.95,t,.085); t+=d; }); return t; };

/* ---------- music ---------- */
const _ = null;
const SONGS = {
  village:{bpm:96, wave:'triangle', vol:.05, lead:[0,4,7,4, 9,7,4,7, 5,9,12,9, 7,4,2,4, 0,4,7,12, 11,7,4,7, 5,4,2,0, 2,_,_,_], bass:[-12,-12,-7,-7,-12,-8,-7,-5]},
  town:   {bpm:78, wave:'triangle', vol:.045, lead:[-3,0,4,0, 2,0,-1,-3, -5,-1,2,-1, 0,_,-3,_, -3,0,4,7, 5,4,2,0, -1,2,-1,-5, -3,_,_,_], bass:[-15,-15,-17,-15,-15,-10,-17,-15]},
  spb:    {bpm:100,wave:'triangle', vol:.045, lead:[2,5,9,5, 7,5,4,2, 0,4,7,4, 5,2,_,2, 9,_,7,5, 4,5,7,4, 2,4,5,1, 2,_,_,_], bass:[-10,-10,-12,-10,-7,-12,-10,-10]},
  office: {bpm:124,wave:'square',   vol:.022, lead:[-12,_,-12,_, -11,_,-12,_, -12,_,-12,_, -14,_,-12,_], bass:[-24,-24]},
  storm:  {bpm:58, wave:'sine',     vol:.07, lead:[-3,_,_,_, 0,_,_,-1, _,_,-5,_, _,_,_,_, -3,_,_,_, 4,_,_,2, _,_,0,_, _,_,_,_], bass:[-15,-15,-17,-17,-15,-15,-20,-20]},
  dawn:   {bpm:70, wave:'triangle', vol:.05, lead:[0,_,4,_, 7,_,12,_, 9,_,7,_, 4,_,_,_, 5,_,9,_, 12,_,16,_, 14,_,12,_, 7,_,_,_], bass:[-12,-12,-7,-7,-7,-7,-12,-12]},
  home:   {bpm:86, wave:'triangle', vol:.045, lead:[5,9,12,16, 12,9,5,9, 2,5,9,12, 9,5,2,5, -2,2,5,9, 5,2,-2,2, 0,4,7,10, 7,4,0,4], bass:[-7,-7,-10,-10,-14,-14,-12,-12]},
  china:  {bpm:98, wave:'triangle', vol:.045, lead:[0,2,4,7, 9,7,4,7, 12,9,7,4, 2,4,_,_, 9,12,9,7, 4,7,4,2, 0,2,4,2, 0,_,_,_], bass:[-12,-12,-5,-5,-8,-8,-12,-12]},
  stage:  {bpm:60, wave:'sine',     vol:.0, lead:[_], bass:[_]}
};
let cur=null, timer=null, step=0, nextT=0;
AU.music = function(name){
  if(name===cur) return; cur=name; step=0;
  if(timer){ clearInterval(timer); timer=null; }
  const s=SONGS[name]; if(!s||!AU.ctx) return;
  nextT=AU.ctx.currentTime+.1;
  timer=setInterval(()=>{
    if(!AU.ctx) return; const dt=60/s.bpm/2;
    if(nextT < AU.ctx.currentTime-.5) nextT = AU.ctx.currentTime+.05; // tab was asleep
    while(nextT < AU.ctx.currentTime+.25){
      const when=nextT-AU.ctx.currentTime, n=s.lead[step%s.lead.length];
      if(n!=null) tone(f(n),dt*1.7,s.wave,s.vol,when,0,AU.musicGain);
      if(step%4===0){ const b=s.bass[(step/4|0)%s.bass.length]; if(b!=null) tone(f(b),dt*3.6,'triangle',s.vol*1.2,when,0,AU.musicGain); }
      step++; nextT+=dt;
    }
  },60);
};
AU.current = ()=>cur;
// music is started lazily: remember what should be playing if audio wasn't ready yet
AU.resume = function(){ const n=cur; cur=null; if(n) AU.music(n); };

/* rain ambience */
let rain=null;
AU.rain = function(on){
  if(!AU.ctx) return;
  if(on&&!rain){ const c=AU.ctx, n=c.sampleRate*2, b=c.createBuffer(1,n,c.sampleRate), d=b.getChannelData(0); for(let i=0;i<n;i++) d[i]=Math.random()*2-1;
    const s=c.createBufferSource(); s.buffer=b; s.loop=true; const fl=c.createBiquadFilter(); fl.type='highpass'; fl.frequency.value=1800; const g=c.createGain(); g.gain.value=.035;
    s.connect(fl); fl.connect(g); g.connect(AU.master); s.start(); rain={s,g}; }
  else if(!on&&rain){ try{ rain.g.gain.linearRampToValueAtTime(0,AU.ctx.currentTime+1.5); rain.s.stop(AU.ctx.currentTime+1.6); }catch(e){} rain=null; }
};
})();
