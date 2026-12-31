// The page: words, links and stills stand on their own; the ride and the 3D world join when they can.
// head(): the world's files start with the page, not after its script has arrived and run. A preload link would fetch them twice in Safari
import {head} from '../../shared/early.js'
import fs from 'node:fs'
import {stops} from './stops.js'
import {isDark} from './light.js'
const page=process.argv[2],V=10,read=f=>fs.readFileSync(f,'utf8'),facts=read('src/projects.md')
const edges=fs.existsSync('src/edges.json')?JSON.parse(read('src/edges.json')):{}
const strip=js=>js.replace(/^\s*\/\/.*$/gm,'').replace(/ \/\/ [^\n'"`]*$/gm,'').replace(/\n\s*\n+/g,'\n')
const links=s=>[...s.matchAll(/^- (.+?): (https:.+)$/gm)].map(([,label,url])=>`<a href="${url}">${label}</a>`).join(' ')
const projects=facts.split('## Selected work')[1].split('## Contact')[0].split('### ').slice(1).map(s=>{const [title,desc]=s.split('\n\n');return {title:title.trim(),desc,links:links(s)}})
const contacts=links(facts.split('## Contact')[1]),mail='<a class="mail" href="mailto:vitalyiegorov@gmail.com">vitalyiegorov@gmail.com</a>'
const own=name=>{const p=projects.find(p=>p.title.startsWith(name));if(!p)throw Error('No project '+name);return p.links}
const last=stops.length-1,career=stops.findIndex(s=>s.when),leg=i=>Math.round(i*68)/100,guard=read('src/template.html').split('<script>')[1].split('</script>')[0]
const words=(s,i)=>{const h=i?'h2':'h1';return `<${h}>${s.title}</${h}>`+(s.when?`<p class="when">${s.role}<span>${s.when}</span></p>`:'')+`<p>${s.text}</p>`+(s.more?`<p>${s.more}</p>`:'')+(i?'':'<!-- ukraine badge -->')+(s.project?`<div class="links">${own(s.project)}</div>`:'')+(s.contact?`<div class="links">${mail}${contacts}</div>`:'')}
const icon=(d,w=2)=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const arrow=icon('<path d="M4 12h16m-6-6 6 6-6 6"/>',2.2),still=(k)=>stops.map((_,i)=>`[data-scene="${i}"]{--still:url(${k}${i}.webp?v=${V})}`).join('')
// the chapters of the journey: first stop, name
const CHAPTERS=[[0,''],[1,'How I work'],[4,'Projects'],[10,'Career'],[15,'One year'],[16,'Contact']]
const label=i=>{const k=CHAPTERS.findLastIndex(c=>c[0]<=i),[from,name]=CHAPTERS[k],n=(CHAPTERS[k+1]?.[0]??stops.length)-from;return name?n>1?`${name}, ${i-from+1} of ${n}`:name:'Swipe or scroll'}
const MODELS=['set','budgie','pony','jointlens','trustme','branch'].map(n=>n+'.glb')
const html=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="color-scheme" content="light only">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Vitalii Yehorov — I ship</title>
<meta name="description" content="Engineering Manager at ToolSense. I lead engineers and a fleet of AI agents. Both ship to production.">
<link rel="icon" href="data:,">
<link rel="preload" href="stencil.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="t0.webp?v=${V}" as="image" media="(max-aspect-ratio:1/2)">
<link rel="preload" href="p0.webp?v=${V}" as="image" media="(min-aspect-ratio:1/2) and (max-aspect-ratio:11/10) and (max-width:699px)">
<link rel="preload" href="m0.webp?v=${V}" as="image" media="(min-aspect-ratio:1/2) and (max-aspect-ratio:11/10) and (min-width:700px)">
<link rel="preload" href="w0.webp?v=${V}" as="image" media="(min-aspect-ratio:11/10)">
<script>${strip(guard).replace('if (motion.matches)','if (motion.matches && !navigator.connection?.saveData)')}
 if(root.classList.contains('live')){const l=document.createElement('link');l.rel='modulepreload';l.href='world.js?v=${V}';document.head.append(l);${head(MODELS.map(f=>f+'?v='+V))}}</script>
<style>${read('src/style.css').replace(/\/\*[^*]*\*\//g,'')}
@media(max-aspect-ratio:1/2){${still('t')}}
@media(min-aspect-ratio:1/2) and (max-aspect-ratio:11/10){${still('p')}}
@media(min-aspect-ratio:1/2) and (max-aspect-ratio:11/10) and (min-width:700px){${still('m')}}
@media(min-aspect-ratio:11/10){${still('w')}}
</style></head>
<body><main>
<nav class="fallback"><a href="#s${career}">Career</a><a href="#projects" data-all-projects>All projects</a><a href="#s${last}">Contact</a></nav>
<div class="story" id="line" data-now="0" style="--last:${leg(last)}">
<div class="stage" aria-hidden="true">${stops.map((_,i)=>`<div class="still${i?'':' active'}" data-scene="${i}"></div>`).join('')}<canvas></canvas></div>
${stops.map((_,i)=>`<i class="leg" style="top:${leg(i)*100}lvh"></i>`).join('')}
<div class="pin">
${stops.map((s,i)=>`<section class="scene" id="s${i}" data-scene="${i}"${i?'':' data-words'}${isDark(s.light)?' data-dark':''} data-label="${label(i)}" data-edge="${edges[i]||'#f2c9a4'}" style="--start:${leg(i)}"><div class="words">${words(s,i)}</div></section>`).join('\n')}
<nav class="bar"><a href="#s${career}">Career</a><a href="#projects" data-all-projects>All projects</a><a href="#s${last}">Contact</a><div class="tools"><button id="tilt" aria-label="Enable tilt" hidden>Tilt</button>
<button id="sound" aria-label="Harbour sounds" aria-pressed="false" title="Harbour sounds">${icon('<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4Z"/><path class="mute" d="m16 10 4 4m0-4-4 4"/><path class="listen" d="M15.5 9.5q2.5 2.5 0 5m2.700-7.500q5 5 0 10"/>')}</button>
<button id="pause" aria-label="Pause motion" title="Pause motion">${icon('<path d="M8.5 6v12m7-12v12"/>',2.6)}</button></div></nav>
<div class="helm"><button id="back" aria-label="Previous stop">${arrow}</button><div class="route"><span id="hint">Swipe or scroll</span><div class="track" aria-hidden="true">${CHAPTERS.map(([from],k)=>`<i data-from="${from}" data-of="${(CHAPTERS[k+1]?.[0]??stops.length)-from}"><b></b></i>`).join('')}</div></div><button id="next" aria-label="Next stop">${arrow}</button></div>
</div></div>
<div class="ledger"><div class="pages">
<h2 id="projects">All projects</h2>
${projects.map(({title,desc,links})=>`<article><h3>${title}</h3><div><p>${desc.trim()}</p><div class="links">${links}</div></div></article>`).join('\n')}
<!-- ukraine section -->
<footer><h2>Write to me</h2><p>Building with AI agents, or leading a team that does?</p><div class="links">${mail}${contacts}</div><a href="#s0">Back to the start</a><p class="credit">Knee bones: <a href="https://lifesciencedb.jp/bp3d/">BodyParts3D</a>, © The Database Center for Life Science, licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC Attribution 4.0 International</a>; bent, cut, smoothed and repainted. The joint is an illustration.</p></footer></div></div></main>
<script type="module" data-story>${strip(read('../shared/speaker.js').replaceAll('export function','function'))}
${strip(read('src/sound.js'))}
${strip(read('../shared/push.js').replaceAll('export function','function'))}
${strip(read('../shared/stations.js').replace(/^import.*$/m,'').replace('export function','function'))}
${strip(read('src/ride.js')).replace('world.js?v=0','world.js?v='+V)}</script></body></html>`
fs.writeFileSync(page,html)
console.log('index.html',Math.round(html.length/1e3)+' kB',projects.length+' projects')
