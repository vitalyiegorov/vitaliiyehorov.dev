// The inline previews keep the first frame visible if all subrequests stall.
// The regular <picture> still fetches only the matching full-resolution poster.
import {readFile,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import sharp from 'sharp'

export async function buildDocument(pictures,page){
 const source=await readFile('index.html','utf8')
 const styles=await Promise.all(['tokens.css','page.css'].map(file=>readFile(file,'utf8')))
 const posters=[...source.matchAll(/<source media="([^"]+)" srcset="\.\/([\w-]+\.webp)/g)]
 const preview=async file=>{
  const small=await sharp(join(pictures,file)).resize(226,226,{fit:'inside'}).webp({quality:36,effort:5}).toBuffer()
  return `picture{background-image:url(data:image/webp;base64,${small.toString('base64')})}`
 }
 // Later CSS media queries win. Mirror the first matching source in <picture>.
 styles.push('picture{background-size:cover;background-position:center}',await preview('cover.webp'))
 for(const [,media,file] of posters.reverse())styles.push(`@media${media}{${await preview(file)}}`)
 const css=styles.join('\n').replace(/\/\*[\s\S]*?\*\//g,'')
 // Build the plain index from the same captions and links, including when JS is off.
 const plain=card=>card.replaceAll('<h2>','<h3>').replaceAll('</h2>','</h3>')
 const cards=chapter=>[...source.matchAll(/<article data-chapter="(\w+)"[^>]*>([\s\S]*?)<\/article>/g)].filter(([,id])=>id===chapter).map(([,,card])=>plain(card))
 const words=pattern=>[...source.matchAll(pattern)].map(([,card])=>plain(card.trim())).join('\n')
 const fill={
  all:cards('projects').join('\n'),
  // Newest first, as in any list of jobs.
  jobs:cards('career').reverse().join('\n'),
  steps:words(/<section class="leg method"[^>]*>.*<div class="caption">([\s\S]*?)<\/div>/g),
  sums:words(/<section class="leg" id="year"[^>]*>.*<div class="caption">\s*<h2>.*<\/h2>([\s\S]*?)<\/div>/g)
 }
 let document=source.replace('<!-- flight styles -->',()=>'<style>\n'+css+'\n</style>')
 for(const [id,body] of Object.entries(fill)){
  if(!body)throw Error('Nothing for the index part '+id)
  document=document.replace(`<div id="${id}">`,tag=>tag+'\n'+body)
 }
 await writeFile(page,document)
}
if(import.meta.main)await buildDocument(...process.argv.slice(2))
