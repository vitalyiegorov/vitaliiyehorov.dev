import {speaker,breath,note,noise} from '../../shared/speaker.js'
// The train's own sounds: exhaust beats in time with the drivers, wheels over the rail joints, the bell, a whistle and the flaps of the board.
export const sound=speaker((ctx,out)=>{
  const roll=breath(ctx,out,'lowpass',190),hiss=breath(ctx,out,'bandpass',3100,.5),air=noise(ctx)
  hiss.gain.value=.008
  const puff=(loud,tone,last,at=ctx.currentTime)=>{
    const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain()
    s.buffer=air;f.type='bandpass';f.frequency.setValueAtTime(tone,at);f.frequency.exponentialRampToValueAtTime(tone*.45,at+last);f.Q.value=.8
    g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(loud,at+.012);g.gain.exponentialRampToValueAtTime(.0001,at+last)
    s.connect(f).connect(g).connect(out);s.start(at,Math.random());s.stop(at+last+.02)
  }
  let beat=0,joint=0,last=0,lastFlap=0
  return {
    // metres along the line and metres a second
    ride(way,speed){
      const now=ctx.currentTime,k=Math.min(1,speed/6)
      roll.gain.setTargetAtTime(.34*k,now,.12);roll.tone.setTargetAtTime(150+260*k,now,.12);hiss.gain.setTargetAtTime(.010+.012*k,now,.3)
      const b=Math.floor(way/.62),j=Math.floor(way/2.4)
      if(speed>.25&&b!==beat&&now-last>.085){last=now;puff(.30+.16*(b%4===0),b%2?620:760,.16+.1*(1-k))}
      if(speed>.4&&j!==joint)for(const d of [0,.07])note(ctx,out,{at:now+d,hz:170,to:70,last:.07,loud:.13,wave:'triangle'})
      beat=b;joint=j
    },
    bell(){[0,.19].forEach((d,i)=>{for(const [r,g,t] of [[1,.20,1.5],[2.02,.11,1],[2.76,.07,.6],[4.18,.04,.4]])note(ctx,out,{at:ctx.currentTime+d,hz:(i?1245:1175)*r,last:t,loud:g})})},
    whistle(){const at=ctx.currentTime;for(const hz of [554,698,831])for(const [d,t] of [[0,.22],[.30,.85]])note(ctx,out,{at:at+d,hz:hz*.97,to:hz,rise:.05,last:t,loud:.055,wave:'triangle'});puff(.16,2400,1,at)},
    flap(){const now=performance.now();if(now-lastFlap<30)return;lastFlap=now;note(ctx,out,{hz:1500+Math.random()*900,last:.024,loud:.022,wave:'square'})}
  }
})
