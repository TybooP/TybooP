// Bots play every route. human (normal pace, shaky aim) must finish within 25 falls. badFeet stands off to the side.
// justUp only reaches upward, and must never finish.
// Run: node playtest.cjs
const {chromium}=require('playwright');
const errs=[];let bad=0;
// each bot gets its own browser so they run side by side
const run=async bot=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:780}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/index.html');
for(let i=0;i<6;i++){const o=await p.evaluate(([i,bot,process_dbg])=>{window.TEST=1;save.tut=1;const _f=window.__f||(window.__f=fall);window.TR=[];fall=w=>{const H=k=>G.hand[k].h?M0().indexOf(G.hand[k].h)+G.hand[k].h.k:'-';TR.push([w.slice(0,18),'t'+G.t.toFixed(0),'why'+$('hint').textContent.slice(0,14),'c-T'+Math.round(G.c.x-(M0()[lastI+1]||G.c).x)+','+Math.round(G.c.y-(M0()[lastI+1]||G.c).y),'F'+G.F.toFixed(2),'st'+steep(),'top'+lastI,'load',G.load.L.toFixed(0),G.load.R.toFixed(0),'feet',HANDS.map(k=>G.foot[k].on?(G.foot[k].h?'h':'s'):'-').join('')].join(' '));_f(w)};const M0=()=>G.W.mains;let lastI=0;start(i);const M=G.W.mains,tick=n=>{for(let f=0;f<n&&!G.win&&!G.fall;f++)update(1/60)};let why='',low=100,best=1,lim=0,again=0,was=-1,jumps=0;
  const slow=bot==='human'||bot==='badFeet',think=slow?26:8,R=rng(99+i),J=n=>slow?(R()-.5)*2*n:0;
  const drag=(id,x,y,miss=0)=>{if(G.win||G.fall)return;grab(id);if(!G.drag)return;const sx=G.drag.tx,sy=G.drag.ty;for(let f=1;f<=26&&G.drag;f++){const q=Math.min(1,f/18);G.drag.tx=sx+(x+miss-sx)*q;G.drag.ty=sy+(y-sy)*q;update(1/60);low=Math.min(low,G.grip.L,G.grip.R)}drop();tick(think)};
  const foot=(k,tx,ty)=>{let b=null,bs=26;for(const h of G.W.H){if(h.gone||h===G.foot[k==='L'?'R':'L'].h||h.y<G.c.y+28||Math.hypot(h.x-G.c.x-sgn(k)*9,h.y-G.c.y-22)>LEG-3)continue;const q=Math.hypot(h.x-tx,(h.y-ty)*.8);if(q<bs){bs=q;b=h}}const c=b||{x:tx,y:ty};if(!G.foot[k].on||Math.hypot(c.x-G.foot[k].x,c.y-G.foot[k].y)>12)drag('f'+k,c.x,c.y)};
  const idx=()=>Math.max(M.indexOf(G.hand.L.h),M.indexOf(G.hand.R.h));
  let guard=0;while(!G.win&&guard++<(1500)){
    if(G.fall){for(let f=0;f<400&&G.fall;f++)update(1/60);if(G.falls>25){why='25 falls';break}continue}
    const at=lastI=idx(),T=M[at+1];if(!T)break;best=Math.max(best,at);again=at===was?again+1:0;was=at;const up=bot==='badFeet'?0:(again%4)*12;
    const hi=G.hand.L.h===M[at]?'L':'R',lo=other(hi),O=M[at];
    if(bot!=='justUp'){if(Math.min(G.grip.L,G.grip.R)<45&&!G.dry)useChalk();
      if(!G.hand[lo].h){const B=[...G.W.H].filter(h=>canHold(h,O)&&h.y>=O.y-4&&!h.loose&&solve([...discs(),armDisc(lo,h)],G.c).bad<2&&Math.hypot(h.x-G.c.x-sgn(lo)*SH,h.y-G.c.y+20)<ARM-2).sort((a,b)=>HARD[a.k]-HARD[b.k])[0];if(B)drag('h'+lo,B.x,B.y)}
      const w0=bot==='badFeet'?55:0;foot(lo,G.c.x+sgn(lo)*20+w0,O.y+100-up);foot(hi,G.c.x+sgn(hi)*20+w0,O.y+100-up);
      const held=()=>Math.min(...HANDS.filter(k=>G.hand[k].h).map(k=>G.grip[k]));let w=0;while(!G.win&&!G.fall&&w++<14&&held()<60){const a=held();tick(15);if(held()<=a)break}}
    if(G.fall)continue;
    if(T.jump&&bot!=='justUp'){jumps++;const c0=G.c,dx=T.x-c0.x,q=solve(discs(),{x:c0.x-dx*.4,y:c0.y+60});
      // aim: search pull vectors for one whose flight passes the hold
      let a=null,as=1e9;for(let vx=-100;vx<=100;vx+=8)for(let vy=10;vy<=90;vy+=8){const d={ox:vx,oy:vy};if(Math.hypot(vx,vy)<24)continue;const v=shot(d);for(let t=.05;t<.8;t+=.03){const e=Math.hypot(q.x+v.vx*t-T.x,q.y+v.vy*t+350*t*t-T.y-60);if(e<as){as=e;a=d}}}
      grab('b');if(!G.drag)continue;G.drag.tx=q.x+a.ox;G.drag.ty=q.y+a.oy;tick(24);if(!G.drag)continue;a.ox+=J(7);a.oy+=J(7);G.drag.tx=G.c.x+a.ox;G.drag.ty=G.c.y+a.oy;update(1/60);drop();for(let f=0;f<200&&G.fly;f++){update(1/60);if(G.fly&&Math.min(...HANDS.map(j=>Math.hypot(T.x-G.c.x-sgn(j)*SH,T.y-G.c.y+20)))<ARM+4)catchAt(T)}
      tick(think);continue}
    const k=canHold(T,G.hand[hi].h)&&G.hand[hi].h?lo:hi;drag('h'+k,T.x,T.y+J(9),slow?J(9):5);
    if(idx()<=at&&++lim>40){why='stuck at '+(at+1)+' '+T.k+(T.jump?' jump':'')+' falls '+G.falls;break}}
  const o={bot,route:ROUTES[i].id,win:!!G.win,falls:G.falls,reached:(G.win?M.length:best+1)+'/'+M.length,t:Math.round(G.t),par:ROUTES[i].par,lowGrip:Math.round(low),jumps,why,tr:process_dbg?TR.slice(0,6):undefined};window.TEST=0;return o},[i,bot,!!process.env.DEBUG]);console.log(JSON.stringify(o));if((bot==='human'||bot==='fast')&&!o.win||bot==='justUp'&&o.win)bad++}
await b.close()};
Promise.all((process.env.BOTS||'fast,human,badFeet,justUp').split(',').map(run)).then(()=>{console.log('page errors:',errs);process.exit(bad||errs.length?1:0)});
