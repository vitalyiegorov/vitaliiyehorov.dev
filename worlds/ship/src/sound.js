// Original harbour effects, synthesised here: surf, gulls now and then, and one sound of its own for every stop. Off until a tap.
function harbourSound(button,port,unavailable){
 let last=-10
 const voice=speaker((ctx,out)=>{
  const surf=breath(ctx,out,'lowpass',620),spray=breath(ctx,out,'bandpass',2300,.5)
  const lfo=ctx.createOscillator(),tide=ctx.createGain(),mist=ctx.createGain()
  surf.gain.value=.20;spray.gain.value=.018;lfo.frequency.value=.149;tide.gain.value=.11;mist.gain.value=.012
  lfo.connect(tide).connect(surf.gain);lfo.connect(mist).connect(spray.gain);lfo.start()
  const sound=(hz,to,span,volume,delay=0,attack=.012,wave='sine')=>note(ctx,out,{at:ctx.currentTime+delay,wave,hz,to,rise:attack,last:span,loud:volume})
  const gull=()=>{for(let k=0,n=2+Math.random()*3;k<n;k++)sound(1500+Math.random()*250,980,.26,.020,k*.31,.05,'triangle')}
  last=-10
  return {sound,gull,get now(){return ctx.currentTime}}
 })
 function cue(i){
  const kit=voice.kit
  if(!kit||kit.now-last<.18)return
  last=kit.now
  const sound=kit.sound
  switch(i){
   case 0: for(const k of [1,2.014,3.012,4.05])sound(116*k,111*k,2.03,.22/k,0,.29);break
   case 1: sound(68,176,.68,.069,0,.28,'triangle');sound(292,166,.31,.16,.51);sound(1268,1244,.52,.057,.52);break
   case 2: sound(2710,4140,.145,.041);sound(3910,2220,.23,.033,.113);break
   case 3: for(let k=0;k<3;k++)sound(695,285,.121,.07,.092*k,.003);break
   case 4: for(const t of [0,.101,.347,.458])sound(204,88,.146,.14,t,.005,'triangle');break
   case 5: for(const k of [1,2.74,4.31])sound(616*k,612*k,2.05/k,.097/k);break
   case 6: sound(187,46,1.58,.096,0,.36,'triangle');break
   case 7: for(const t of [0,.36])sound(329,321,.5,.122,t,.072,'triangle');break
  }
 }
 const quiet=value=>voice.hold(!!value||unavailable())
 button.hidden=!voice.able
 let gulls
 button.onclick=()=>{
  gulls||=setInterval(()=>{if(Math.random()<.16)voice.kit?.gull()},2600)
  voice.set(!voice.on);button.setAttribute('aria-pressed',String(voice.on));quiet()
  voice.soon(()=>cue(port()))
 }
 return {cue,quiet,off(){if(voice.on)button.onclick()}}
}
