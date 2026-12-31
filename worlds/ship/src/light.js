import * as T from 'three'
// The colour of each hour. top/low: sky, lit/shade: clouds, deep/near/far: water, sun: key light, sky fill, glow: sun path, ink: words are light (1) or dark (0)
const P={
 gold:{top:'#ffc9a4',low:'#ffe3b5',lit:'#fff0cf',shade:'#f0a596',deep:'#0a4a66',near:'#0f7f93',far:'#f0b894',sun:['#ffd9a3',3.1],fill:['#cfe0ff','#3f8f98',.95],glow:'#ffc979',lamps:1.1,dark:0},
 dawn:{top:'#bfe0ea',low:'#fff0d2',lit:'#ffffff',shade:'#a9c6dc',deep:'#0b4f73',near:'#138aa4',far:'#cfe0dd',sun:['#fff0d2',2.9],fill:['#d2e8ff','#4a9aa8',1.05],glow:'#ffe9b8',lamps:1.1,dark:0},
 morning:{top:'#a8dbe6',low:'#f3f6e4',lit:'#ffffff',shade:'#93bfd6',deep:'#0a567a',near:'#159bb0',far:'#bfe3e4',sun:['#fff3dc',3.0],fill:['#cfe9ff','#4fa8b0',1.1],glow:'#fff0c4',lamps:1.1,dark:0},
 day:{top:'#a5dcec',low:'#fdf3d3',lit:'#ffffff',shade:'#a3c4e0',deep:'#07617e',near:'#19a9b4',far:'#c5ebe6',sun:['#fff0cf',3.15],fill:['#d5ecff','#58b3a8',1.1],glow:'#fff0bd',lamps:1.1,dark:0},
 rose:{top:'#f3c3d3',low:'#ffe6cf',lit:'#fff6ec',shade:'#cf9fc2',deep:'#23476f',near:'#2f84a0',far:'#f1c2c4',sun:['#ffe0bd',3.0],fill:['#e0d9ff','#5a8fa8',1.0],glow:'#ffd3a6',lamps:1.1,dark:0},
 mint:{top:'#b5e3d8',low:'#fbf3d6',lit:'#ffffff',shade:'#94c3c6',deep:'#075a66',near:'#17988f',far:'#c4e8d8',sun:['#fff2d8',2.9],fill:['#d3f0f0','#4aa695',1.05],glow:'#fff0c8',lamps:1.2,dark:0},
 dusk:{top:'#40508c',low:'#e08a74',lit:'#c98088',shade:'#5b528f',deep:'#10284f',near:'#2a5a85',far:'#c98a90',sun:['#ffba85',2.0],fill:['#8fa0e6','#4a5a8c',.95],glow:'#ffab6b',lamps:2.4,dark:1},
 late:{top:'#263670',low:'#a8648e',lit:'#94689c',shade:'#3d4887',deep:'#0a1d40',near:'#1f4676',far:'#765c8c',sun:['#d9a3b8',1.35],fill:['#7387dc','#38497e',.9],glow:'#ffa27a',lamps:3,dark:1},
 night:{top:'#142352',low:'#42609f',lit:'#5a76b2',shade:'#22356c',deep:'#06142f',near:'#16386a',far:'#31508a',sun:['#a9bdf5',1.25],fill:['#6d8ae6','#2b3f78',.95],glow:'#bcd0ff',lamps:3.4,dark:1},
 deep:{top:'#0a1c3c',low:'#23447a',lit:'#4a6cab',shade:'#182b5c',deep:'#041229',near:'#0b2f55',far:'#1c3b6c',sun:['#b9c9ff',1.35],fill:['#7c97ee','#2a477e',1.0],glow:'#bcd0ff',lamps:3,dark:1}
}
const keys=['top','low','lit','shade','deep','near','far','glow']
const table=Object.fromEntries(Object.entries(P).map(([k,v])=>[k,{...Object.fromEntries(keys.map(n=>[n,new T.Color(v[n])])),sun:new T.Color(v.sun[0]),sunPower:v.sun[1],fillUp:new T.Color(v.fill[0]),fillDown:new T.Color(v.fill[1]),fillPower:v.fill[2],lamps:v.lamps,dark:v.dark}]))
export const mixed=()=>({...Object.fromEntries([...keys,'sun','fillUp','fillDown'].map(k=>[k,new T.Color()])),sunPower:1,fillPower:1,lamps:1,dark:0})
export function blend(out,a,b,k){
 a=table[a];b=table[b]
 for(const n in out)if(out[n].isColor)out[n].copy(a[n]).lerp(b[n],k);else out[n]=a[n]+(b[n]-a[n])*k
 return out
}
export const isDark=name=>P[name].dark===1
