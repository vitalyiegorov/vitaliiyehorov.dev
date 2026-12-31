import {speaker,breath,note} from '../shared/speaker.js'
// Wind over the wings that rises with the flight, soft wing beats, a budgie's chatter and one slow warm chord far below.
export const sound=speaker((ctx,out)=>{
 const wind=breath(ctx,out,'bandpass',520,.5),low=breath(ctx,out,'lowpass',160),wing=breath(ctx,out,'bandpass',900,.8)
 const pad=ctx.createGain(),soft=ctx.createBiquadFilter();soft.type='lowpass';soft.frequency.value=780;pad.gain.value=.5;soft.connect(pad).connect(out)
 const chords=[[50,57,62,66],[47,54,59,66],[43,55,59,62],[45,52,61,64]],hz=m=>440*2**((m-69)/12)
 let next=0,step=0,chirp=0
 return {
  fly(speed,flap){
   const t=ctx.currentTime,k=Math.min(1,Math.abs(speed)*1.5)
   wind.gain.setTargetAtTime(.09+.34*k,t,.25);wind.tone.setTargetAtTime(430+560*k,t,.3);low.gain.setTargetAtTime(.10+.16*k,t,.3)
   wing.gain.setTargetAtTime(Math.max(0,flap)*.10,t,.03)
   if(next<t+.3){
    const at=Math.max(t+.05,next)
    for(const [i,m] of chords[step++%4].entries())for(const off of [-3,3]){
     const o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.value=hz(m);o.detune.value=off
     g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(i?.034:.055,at+2.4);g.gain.setTargetAtTime(0,at+5.2,1.1);o.connect(g).connect(soft);o.start(at);o.stop(at+10)
    }
    next=at+6
   }
   if(t>chirp){if(chirp)for(let i=0,n=2+Math.random()*4;i<n;i++){const f=2700+Math.random()*1300;note(ctx,out,{at:t+i*.11+Math.random()*.03,hz:f,to:f*(.72+Math.random()*.6),last:.075,loud:.030,rise:.008})}chirp=t+2.5+Math.random()*5}
  }
 }
})
