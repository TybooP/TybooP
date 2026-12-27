// Plays every route with a simple bot to prove each one can be finished. Run: node playtest.cjs
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:780}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/index.html');let bad=0;
for(const pace of[.45,.9])for(let i=0;i<6;i++){const o=await p.evaluate(([i,pace])=>{window.TEST=1;start(i);const M=G.W.mains;let n=2,wait=0,peak=0,why='',log=[],stat=0;
  for(let f=0;f<60*400&&!G.win;f++){update(1/60);peak=Math.max(peak,G.pump);if(G.falls){why='fell '+$('hint').textContent;break}
    wait-=1/60;if(G.dyno){if(ringAt(G.dyno.t)<.12)release();continue}if(wait>0||G.moves.length)continue;
    if(G.pump>30&&G.dry<=0)useChalk();if(G.pump>25&&G.d<-1)continue;
    const T=M[n],k=pick(T);if(!k){why='stuck at '+n+' '+T.k;break}if(T.jump&&!k.jump)stat++;tapHold(T);if(k.jump)log.push(n);n++;wait=pace}
  const r={route:ROUTES[i].id,pace,win:!!G.win,t:+G.t.toFixed(1),par:ROUTES[i].par,peak:+peak.toFixed(0),holds:M.length,jumps:log.length,easyJumps:stat,why};window.TEST=0;return r},[i,pace]);console.log(JSON.stringify(o));if(!o.win)bad++}
console.log('page errors:',errs);await b.close();process.exit(bad||errs.length?1:0)})();
