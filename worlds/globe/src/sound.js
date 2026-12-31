import{speaker,breath,note}from'../../shared/speaker.js';
// A music box inside the glass: a slow waltz of its own making, and wind that rises with the snow.
const CH=[[50,66,69,74],[47,62,66,74],[43,62,67,71],[45,61,64,69],[50,66,69,78],[42,61,66,69],[43,59,67,74],[45,64,67,73]],UP=[[81,78,81,86],[83,81,78,74],[79,83,86,83],[85,81,76,73],[86,81,78,81],[81,85,78,73],[83,79,74,79],[76,79,85,81]],hz=m=>440*2**((m-69)/12);
export const sound=speaker((ctx,out)=>{const wind=breath(ctx,out,'bandpass',420,.6),bus=ctx.createGain(),echo=ctx.createDelay(1),back=ctx.createGain();bus.connect(out);bus.connect(echo);echo.delayTime.value=.31;back.gain.value=.34;echo.connect(back);back.connect(echo);back.connect(out);
 let next=0,step=0;const pling=(m,at,l)=>{note(ctx,bus,{at,hz:hz(m),last:1.9,loud:l,rise:.003});note(ctx,bus,{at,hz:hz(m)*3.01,last:.55,loud:l*.28,rise:.002});note(ctx,bus,{at,hz:hz(m)*6.2,last:.12,loud:l*.12,rise:.001})};
 // one small sound for each thing that happens in the three worlds that move by themselves
 const CUE={set:t=>{note(ctx,bus,{at:t,hz:98,last:.35,loud:.20,rise:.004});note(ctx,bus,{at:t+.01,hz:196,last:.16,loud:.08,rise:.003});note(ctx,bus,{at:t+.16,hz:1175,last:.5,loud:.035,rise:.004})},
  puff:t=>{for(let i=0;i<5;i++)note(ctx,bus,{at:t+i*.035,hz:hz(88-i*3),last:.14,loud:.028-.004*i,rise:.006})},
  winch:t=>{for(let i=0;i<9;i++)note(ctx,bus,{at:t+i*.115,hz:i%2?1480:1318,last:.045,loud:.022,rise:.001})},
  fresh:t=>{[74,78,81].forEach((m,i)=>note(ctx,bus,{at:t+i*.09,hz:hz(m),last:.9,loud:.055,rise:.004}))},
  ice:t=>{note(ctx,bus,{at:t,hz:2093,last:1.2,loud:.030,rise:.002});note(ctx,bus,{at:t+.05,hz:3136*1.01,last:.7,loud:.014,rise:.002})},
  ice2:t=>{[86,90,93].forEach((m,i)=>note(ctx,bus,{at:t+i*.12,hz:hz(m),last:1.4,loud:.024,rise:.01}))},ice3:t=>{note(ctx,bus,{at:t,hz:1568,last:.5,loud:.030,rise:.002});note(ctx,bus,{at:t+.02,hz:392,last:.25,loud:.05,rise:.003})},
  hum:t=>{note(ctx,bus,{at:t,hz:146.8,last:1.2,loud:.075,rise:.18});note(ctx,bus,{at:t+.1,hz:220,last:1.0,loud:.045,rise:.2})},creak:t=>{for(let i=0;i<4;i++)note(ctx,bus,{at:t+i*.13+i*i*.02,hz:330-i*26,last:.07,loud:.030,rise:.004})}};
 return{cue(n){CUE[n]?.(ctx.currentTime+.01)},play(snow){const now=ctx.currentTime;wind.gain.setTargetAtTime(.016+.40*Math.min(1,snow),now,.18);wind.tone.setTargetAtTime(380+700*Math.min(1,snow),now,.25);
  if(next<now)next=now+.08;while(next<now+.3){const bar=(step/6|0)%8,i=step%6,c=CH[bar],late=Math.random()*.012;if(i===0)pling(c[0]+12,next,.13);else if(i%2===0)pling(c[i/2]+12,next+late,.06);if(i===0||i===3||i===4&&step%12>5)pling(UP[bar][i===0?0:i===3?1+step%2:3],next+late,.11);next+=.30;step++}}}});
