// a small score of my own, made in the browser: slow strings, a harp figure, a soft drum. Off until asked for.
import { speaker } from '../../shared/speaker.js';
export function sound(btn){let ac,bus,next=0,step=0,timer,s={wake:[0,0,0,0],energy:0,pan:0};
  const CH=[[38,57,62,66,69],[43,55,62,67,71],[40,55,59,64,71],[45,57,61,64,69],[47,54,62,66,71],[43,55,59,62,67],[45,52,57,62,69],[45,57,61,64,73]],HP=[0,2,4,3,1,3,4,2],f=m=>440*2**((m-69)/12);
  const v=(type,m,t,a,d,r,g,cut,det=0)=>{const o=ac.createOscillator(),e=ac.createGain(),l=ac.createBiquadFilter();o.type=type;o.frequency.value=f(m);o.detune.value=det;l.type='lowpass';l.frequency.value=cut;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+a);e.gain.setTargetAtTime(0,t+a+d,r);o.connect(l).connect(e).connect(bus);o.start(t);o.stop(t+a+d+r*6)};
  const hall=()=>{const n=ac.sampleRate*2.6,b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const x=b.getChannelData(c);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n)**3.2}const k=ac.createConvolver();k.buffer=b;return k};
  const tick=()=>{if(next<ac.currentTime)next=ac.currentTime+.08;const beat=.46-.10*s.energy;while(next<ac.currentTime+.35){const c=CH[(step>>3)%8],i=step&7,w=s.wake,E=s.energy;
      if(i===0){const L=beat*8;c.forEach((m,k)=>{const g=(k?.020:.045)*(.35+w[0]);v('sawtooth',m,next,L*.30,L*.5,.7,g,420+900*E+300*w[0],-6);v('sawtooth',m,next,L*.34,L*.5,.7,g*.8,420+900*E,7)});if(w[2]>.2)[1,3].forEach(k=>v('triangle',c[k],next,.5,L*.6,.5,.05*w[2]*(.5+E),900))}
      v('triangle',c[HP[i]]+12,next,.006,.02,.42,.055*(.5+.5*w[0]),2600);if(w[1]>.2&&i%2===0)v('sine',c[(i/2+2)%5]+12,next,.06,beat*1.4,.2,.045*w[1],1800);
      if(w[3]>.3&&(i===0||(E>.5&&i===6)||(E>.5&&i===4)))v('sine',c[0]-(c[0]>43?12:0),next,.005,.05,.35,.22*w[3]*(.4+.6*E),300);if(E>.7&&step%32===0)for(let k=0;k<6;k++)v('square',92+k*2.7,next,.01,.05,1.1,.006,9000,k*13);
      next+=beat;step++}};
  const voice=speaker((ctx,out)=>{ac=ctx;next=0;const h=hall(),wet=ac.createGain();wet.gain.value=.55;bus=ac.createGain();bus.gain.value=1.9;bus.connect(out);bus.connect(h).connect(wet).connect(out);return true});
  btn.hidden=!voice.able;btn.addEventListener('click',()=>{const on=!voice.on;voice.set(on);btn.setAttribute('aria-pressed',on);clearInterval(timer);if(on)timer=setInterval(()=>{if(voice.kit)tick()},90)});
  return {set(x){s=x},hit(fam){if(voice.kit)v('triangle',[69,74,62,50][fam]+0,ac.currentTime,.004,.03,.5,.12,2400)}}}
