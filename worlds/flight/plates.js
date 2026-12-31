// Where each print sits on the airmail sheet (x, y, width, height in texels).
export const size=2048
export const plates={
 plan:[0,0,1024,768],letter:[1024,0,1024,704],
 mark0:[1024,704,256,256],mark1:[1280,704,256,256],mark2:[1536,704,256,256],mark3:[1792,704,256,256],
 post0:[0,768,256,176],
 back:[0,944,256,176],kraft0:[256,944,256,256],kraft1:[512,944,256,256],
 kyiv:[768,960,512,128],stockholm:[1280,960,768,128],hull:[768,1088,768,128],
 fork:[0,1216,512,400],digger:[512,1216,576,400],scrub:[1088,1216,400,400],
 tag0:[1488,1216,128,224],tag1:[1616,1216,128,224],tag2:[1744,1216,128,224],
 floor:[0,1616,1024,432],wall:[1024,1616,1024,432],
 craft0:[1488,1440,256,140],craft1:[1744,1440,256,140],plain:[0,1120,250,90]
}
// Texture corners of a plate, one texel inside so mipmaps stay clean.
export function plate(id,inset=1.5){
 const [x,y,w,h]=plates[id]
 return [(x+inset)/size,(y+inset)/size,(x+w-inset)/size,(y+h-inset)/size]
}
