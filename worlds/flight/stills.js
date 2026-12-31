// The way back without WebGL: one finished picture per stop, fetched only when it is needed.
export function stills(chapters,cards,first,loaded){
 const world=document.getElementById('world'),canvas=world.querySelector('canvas')
 const wide=matchMedia('(min-aspect-ratio:108/100)'),pictures=new Map()
 let on=false,live=false,stop=0
 const scene=i=>i>=first&&i<first+cards.length?cards[i-first].dataset.scene:chapters[i]?.dataset.scene
 function picture(i){
  const id=scene(i)
  if(!id||i===0)return null
  const src='./still-'+id+(wide.matches?'-wide':'')+'.webp?v=16'
  if(!pictures.has(src)){
   const img=new Image();img.className='still';img.alt='';img.decoding='async';img.onload=()=>{paint();loaded()};img.src=src
   world.insertBefore(img,canvas);pictures.set(src,img)
  }
  return pictures.get(src)
 }
 function paint(){
  if(!on)return
  const now=picture(stop)
  // The last place stays until the new picture is here, or the opening would show through.
  if(!now||now.naturalWidth)for(const img of pictures.values())img.classList.toggle('on',img===now)
  // The neighbours are ready before the next swipe.
  picture(stop+1);picture(stop-1)
 }
 wide.addEventListener('change',paint)
 return {
  // a link into the middle of the story shows its picture while the flight is still loading
  show(i){if(i>=0&&i!==stop){stop=i;on||=!live;paint()}},
  drawn(){const now=picture(stop);return !now||now.complete&&now.naturalWidth>0},
  start(){on=true;paint()},
  stop(){live=true;on=false;for(const img of pictures.values())img.remove();pictures.clear()}
 }
}
