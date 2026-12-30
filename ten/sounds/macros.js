/* THREE DIALS THAT MEAN THE SAME ON EVERY SOUND (Gad, 2026-12-26): Energy, Length, Space.
   Energy and Length go -1..1, and 0 is the sound as it was made. Energy is dark and calm to bright and hard: Tone was a dial
   of its own for a day and the two were too alike. Space is an AMOUNT, 0..1: it starts where the sound already stands
   (`home`), at the bottom when the sound is dry. `shape(base, v)` works them out from the patch by rules, so shelf, dice and
   anything made by hand has them. `turn` writes the result into the patch's REAL dials, and p.mx remembers where each stood:
     v    the three dials
     h    where Space was as made
     b    'rack|slot|key' -> [as made, as last written]. A dial moved by hand since keeps the hand's move, scaled back.
     add  effects a macro had to bring along (a sound with no room has no room to turn up). Gone again when it is home. */
(function(){
const N=['energy','length','space'];
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)), copy=o=>JSON.parse(JSON.stringify(o));
const on=(a,f)=>(a||[]).map((s,i)=>({s,i})).filter(o=>o.s&&!o.s.off&&f(o.s));
const T={dly:1,phase:2,fla:3,pha:4,verb:8,comp:9,sat:21,filt:23,plate:25};
const FX=()=>({typ:0,p1:.3,p2:.3,p3:.5,p4:.3,p5:0,p6:.5,p7:.7,p8:.45,mix:.3,rv:0});
const DRUM=/^(kik|snr|hh|cymb|perc|tom|wood|zap)$/, LOW=/^(bass|kik)$/;
const FREED=['typ','p1','p2','p3','p4','p5','p6','p7','p8','mix','rv'];

/* how much room and effect a sound has as it was made */
function home(fx){
  const h=1-on(fx,x=>x.mix>0&&x.mix<1).reduce((a,{s:x})=>a*(1-.6*Math.min(1,
    x.typ===T.verb||x.typ===T.plate?x.mix/.5:x.typ===T.dly&&x.p1>=.03?x.mix/.45:[T.phase,T.fla,T.pha].includes(x.typ)?x.mix*.4:0)),1);
  return h<.04?0:+Math.min(.75,h).toFixed(2);
}
/* v here: [colour, drive, length, space], each -1..1 round the sound as made */
function shape(base,v,add,cat){
  const p=copy(base), [t,e,l,s]=v, drum=DRUM.test(cat), low=LOW.test(cat);
  let lvl=0, shelf=0;                                         // dB: what the level slot gives back, what the colour slot adds
  const slot=(name,o)=>{ const i=add[name]; if(i!=null)Object.assign(p.fx[i],FX(),o); return i!=null; };

  /* LENGTH: every envelope that shapes loudness or colour. A click stays a click */
  if(l){
    const k=Math.pow(2,l*(drum?1.5:1.9));
    for(const {s:m} of on(p.mod,m=>m.src===1)){
      const R=(m.routes||[]).map(r=>r.addr).filter(Boolean); if(!R.length)continue;
      const loud=R.some(a=>a.rack==='voice'&&a.key==='amp'), part=R.some(a=>a.rack==='osc'&&a.key==='amt'), col=R.some(a=>a.rack==='flt');
      if(!loud&&!part&&!col)continue;
      if(!loud&&m.d<.03&&m.s<.05)continue;
      const kk=loud?k:Math.pow(k,.7);
      if(m.a>.03)m.a=cl(m.a*Math.pow(kk,.6),.002,8);
      m.d=cl(m.d*kk,.012,12); m.r=cl(m.r*(l>0?Math.pow(k,1.25):k),.02,12);
      /* held sounds have no end to bring nearer: they are let fall instead */
      if(l<0&&m.s>.05){ const u=-l; m.s=m.s*Math.pow(1-u,.8); if(loud||part)m.d=m.d+(cl(.9*Math.pow(.2,u),.12,3)-m.d)*Math.min(1,u*1.5); }
      if(l>0&&!drum&&loud&&m.s<.6)m.s=m.s+(.6-m.s)*l*.35;
    }
  }

  if(l&&!drum)lvl-=l*(l<0?3.5:2);                             // a short note carries less

  /* TONE: the filters that decide the colour, and a shelf for the sounds that have none */
  if(t){
    const F=on(p.flt,f=>f.typ&&f.typ!==4), solo=F.length===1;
    for(const {s:f} of F){
      if(f.typ===2)continue;                                  // a highpass is what keeps the bottom clean
      if(f.typ===1&&f.frq<160&&!solo)continue;                // the sub's own lowpass
      const oct=f.typ===1?(t>0?1.7*t:2.2*t):(t>0?.8*t:.9*t);
      f.frq=cl(f.frq*Math.pow(2,oct),low?90:140,17000);
    }
    for(const {s:x} of on(p.fx,x=>x.typ===T.sat))x.p2=cl(x.p2+(t>0?.2*t:.3*t),.12,1);
    /* and the partials: the high layers and whatever bends another operator are the colour of a sound with no filter */
    const amt=(i,k)=>{ const o=p.osc[i]; o.amt=cl(o.amt*k,0,Math.max(1.5,o.amt));
      for(const {s:m} of on(p.mod,m=>m.src===3))for(const q of m.routes||[])if(q.addr&&q.addr.rack==='osc'&&q.addr.key==='amt'&&q.addr.slot===i)q.amt=cl(q.amt*k,-150,150); };
    const O=on(p.osc,o=>o.amt>.001&&o.typ!==0), root=Math.min(...O.filter(o=>!o.s.mode).map(o=>o.s.rat||1));
    for(const {s:o,i} of O){ if(o.mode)amt(i,1+(low?.3:.5)*t); else if(!drum&&(o.rat||1)>=root*1.9)amt(i,t>0?1+.9*t:1+.6*t); }
    shelf+=t>0?t*(drum?5:7):t*12; lvl-=3*t;           // brighter is louder to the ear, darker is quieter
  }
  const dull=t<0&&!on(p.flt,f=>f.typ===1||f.typ===3).length;  // nothing to close: a lowpass comes along

  /* ENERGY: harder and more alive, or softer and calmer. Never a volume knob: what drive adds, its own output takes back */
  if(e){
    const D=on(p.fx,x=>x.typ===T.sat);
    for(const {s:x} of D.slice(0,2)){ const n=Math.min(2,D.length), g=(e>0?(drum?12:9):7)*e/n;       // dB into the curve
      x.p5=cl(x.p5+g/24.08,0,1.2); x.p7=x.p7-g*(drum?(e>0?.5:.5):.85)/24.08; }
    slot('drive',{typ:T.sat,p1:.16,p2:.8,p3:3,p5:.5,p7:.3,mix:e*.6});
    for(const {s:x} of on(p.fx,x=>x.typ===T.comp))x.mix=cl(x.mix*(1+e*.8),0,.6);
    for(const {s:m} of on(p.mod,m=>m.src===2)){ if((m.routes||[]).some(r=>r.addr&&r.addr.rack==='fx'))continue;
      for(const r of m.routes||[])r.amt=cl(r.amt*(e>0?1+.35*e:1+.6*e),-100,100); }
    for(const {s:m} of on(p.mod,m=>m.src===1))for(const r of m.routes||[]){ const a=r.addr; if(!a||a.rack!=='flt')continue;
      r.amt=cl(r.amt*(1+.3*e),-100,100); }
    for(const {s:o,i} of on(p.osc,o=>o.mode>0))o.amt=o.amt*(e>0?1+.45*e:1+.55*e);           // an operator bending another one
    const am=on(p.mod,m=>m.src===1&&(m.routes||[]).some(r=>r.addr&&r.addr.rack==='voice'&&r.addr.key==='amp'));
    for(const {s:m} of am){ if(e<0)m.a=Math.max(m.a,m.a+(drum?.004:.03)*-e); else m.a=Math.max(Math.min(.001,m.a),m.a*Math.pow(.35,e)); }
    shelf+=e>0?3*e:5*e; if(low&&e>0&&cat==='bass')lvl-=3*e;
  }
  if(dull)slot('tone',{typ:T.filt,p1:0,p3:0,p2:.03,mix:1,_f:17000*Math.pow(2,3.3*t)});
  else slot('tone',{typ:T.filt,p1:0,p3:6,p2:.05,p4:cl(.5+shelf/36,0,1),mix:1,_f:t<0?1700:3200});

  /* SPACE: the room, the echoes and the width it has. If it has no room, one is built */
  if(s){
    const wet=on(p.fx,x=>[T.dly,T.phase,T.fla,T.pha,T.verb,T.plate].includes(x.typ)&&x.mix>0&&x.mix<1);
    const dry=()=>wet.reduce((a,{s:x})=>a+20*Math.log10(1-Math.min(.95,x.mix)),0), was=dry();
    /* the plates (rv) get louder as they grow: less growth, and the level pays it back */
    for(const {s:x} of wet){ const room=x.typ===T.verb||x.typ===T.plate, chor=x.typ===T.dly&&x.p1<.03;
      if(s<0){ x.mix=x.mix*(chor?1+.7*s:1+s); continue; }
      const top=room?(low?.3:.52):chor?x.mix*1.4:x.typ===T.dly?(low?.3:.42):.6;
      x.mix=x.mix+Math.max(0,top-x.mix)*s*(room?.8:.7);
      if(room){ const alg=x.rv>0; x.p1=cl(x.p1+(alg?.14:.22)*s,0,1); if(alg)lvl-=1.2*s; } else if(x.typ===T.dly&&!chor)x.p2=cl(x.p2+.14*s,0,Math.max(x.p2,.7)); }
    slot('room',{typ:T.verb,p1:drum?.38+.2*s:.5+.2*s,p2:.55,p3:.9,p5:.12,mix:Math.max(0,s)*(low?.2:drum?.3:.38)});
    lvl+=(was-dry())*(s<0?.78:.3);                            // the dry sound comes up as the room goes: one level, not two
  }
  slot('level',{typ:T.filt,p1:1,p3:5,p2:.05,p4:cl(.5+lvl/36,0,1),mix:1});      // a low shelf from 20kHz down is a plain gain
  return p;
}
/* what a macro has to bring along on this sound, and where there is room for it */
function need(base,v,add){
  if(!(base.fx||[]).length)return {};                         // a pad: the kit's effects belong to the kit
  const fx=base.fx||[], has=t=>on(fx,x=>x.typ===t&&x.mix>0).length, out={...add};
  const want={tone:!!(v[0]||v[1]),drive:v[1]>0&&!has(T.sat),level:!!(v[0]||v[2]||v[3]),room:v[3]>0&&!has(T.verb)&&!has(T.plate)};
  for(const k in out)if(!want[k])delete out[k];
  for(const k in want){ if(!want[k]||out[k]!=null)continue;
    let last=-1; fx.forEach((x,i)=>{if(x&&x.typ)last=i;}); for(const q in out)last=Math.max(last,out[q]);
    let i=last+1; if(i>9)i=fx.findIndex((x,j)=>x&&!x.typ&&!Object.values(out).includes(j));
    if(i>=0&&i<=9)out[k]=i; }
  return out;
}
const near=(a,b)=>a===b||(typeof a==='number'&&typeof b==='number'&&Math.abs(a-b)<=1e-6*Math.max(1,Math.abs(a)));
/* every number a macro can move, by address */
function walk(p,f){
  for(const r of ['osc','flt','mod','fx'])(p[r]||[]).forEach((s,i)=>{ if(!s)return;
    for(const k in s)if(typeof s[k]==='number')f(r+'|'+i+'|'+k,s,k);
    if(r==='mod')(s.routes||[]).forEach((q,j)=>f('mod|'+i+'|routes.'+j,q,'amt')); });
}
function asMade(p){                                          // the patch with every macro at home
  const b=copy({osc:p.osc||[],flt:p.flt||[],mod:p.mod||[],fx:p.fx||[]}), M=p.mx; if(!M)return b;
  for(const k in M.add){ const s=b.fx[M.add[k]]; if(s)Object.assign(s,FX()); }
  const lone=new Set(Object.values(M.add).map(i=>'fx|'+i+'|'));
  walk(b,(a,o,k)=>{ const w=M.b[a]; if(!w||lone.has(a.slice(0,a.lastIndexOf('|')+1)))return;
    if(near(o[k],w[1]))o[k]=w[0];
    else if(w[0]>0&&w[1]>0)o[k]=o[k]*w[0]/w[1]; });
  return b;
}
/* turn(p, [energy, length, space]) -> what moved: [{rack,slot,key,typ}], typ when a slot came or went */
function turn(p,v,xinv){
  const base=asMade(p), h=home(base.fx), [e,l]=v.map(x=>Math.abs(x)<.005?0:cl(x,-1,1)), x=v[2]==null?h:cl(v[2],0,1);
  const s=Math.abs(x-h)<.005?0:x<h?(x-h)/h:(x-h)/(1-h); v=[.85*e,e,l,s];
  const add=need(base,v,(p.mx||{}).add||{}), want=shape(base,v,add,p.cat), moved=[], b={}, was={}, now={};
  for(const s of want.fx)if(s&&s._f){ s.p1=xinv(s._f); delete s._f; }
  walk(base,(a,o,k)=>was[a]=o[k]); walk(want,(a,o,k)=>now[a]=o[k]);
  walk(p,(a,o,k)=>{ if(!(a in now))return; const n=near(now[a],was[a])?was[a]:+(+now[a]).toFixed(5);
    if(n!==was[a])b[a]=[was[a],n];
    if(o[k]!==n){ o[k]=n; const q=a.split('|'); moved.push({rack:q[0],slot:+q[1],key:q[2],typ:q[2]==='typ'}); } });
  if(v.some(x=>x))p.mx={v:[e,l,s?x:h],h,b,add}; else delete p.mx;
  return moved;
}
window.TENMACRO={names:N,turn,asMade,home:p=>p?p.mx?p.mx.h??home(asMade(p).fx):home(p.fx):0,
  of:p=>p&&p.mx&&p.mx.v.length===3?p.mx.v:[0,0,window.TENMACRO.home(p)]};
})();
