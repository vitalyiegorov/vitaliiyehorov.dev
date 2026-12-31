import{pose,road,STOPS}from'./story.js';
// where the snowman turns up at each stop: x y z in the little world and his height. Free, visible places, found with work/place.mjs: clear of the lane and of both rings of boats.
// flip: in the room, because the globe stands on its head
export const GUEST={open:[.056,-.401,.826,.16],plan:[-.0605,.2835,-.0475,.054],fan:[.112,-.399,.28,.16],judge:[.644,-.400,.476,.10],flip:[.20,-.72,.10,.26],unyoke:[-.308,-.404,.728,.13],jointlens:[.406,-.007,-.609,.11],trustme:[-.518,-.434,.63,.14],budgie:[-.308,-.273,.028,.17],sudoku:[.021,-.374,-.742,.15],pony:[-.042,-.398,-.42,.16],job0:[.546,-.381,.616,.10],job1:[-.005,-.0785,-.495,.10],job2:[-.266,-.06,.238,.10],job3:[-.21,.212,-.042,.10],job4:[-.21,.205,-.07,.10],contact:[.056,-.401,.826,.16]};
const pi=Math.PI;
// every view may choose which part of the painted sky stands behind it (skyAt, 0..1 across the painting)
const calmSky=o=>{for(const n in o){const c=o[n].az/o[n].skx+.5;o[n].sky=-c+Math.floor(c)+(o[n].skyAt??.42)}return o};
// one place for every view: tall screens and wide screens are composed separately.
// sx/sy move the picture in half screen heights; ct cb cl cr put mist at the top, bottom, left or right, where the text stands.
// the views were composed on a picture this much taller than the screen
export const CAL=[1.193,1.142];
// low: how much wider than high a sideways phone is. There the text needs nearly half the screen, so the globe stands further out.
export const POSES=(wide,low=0)=>{const out=low?Math.min(1.5,Math.max(1,low/1.55)):1,w=(a,b)=>{const p=pose({...a,...(wide?{skx:1.0472,sky2:.42,ct:0,cb:0,...b}:{})});p.sx*=out;return p};
const job=(i,pal)=>{const t=STOPS[i],[x,y,z]=road(t);return w({world:'road',pal,az:3.5*pi*t+(i===4?.35:.22),el:i===4?.16:.30,d:i===4?2.3:2.15,tx:x*.86,ty:y+.03+(i===4?-.02:0),tz:z*.86,fov:.29,sy:i===4?-.26:-.36,ct:.93,car:i===4?.940:t+(wide||i===3?.032:.026),spin:-10*pi},{sx:i===4?-.55:-.42,sy:-.06,cr:.92})};
const inA={flip:-2*pi};return calmSky({
 open:w({world:'fleet',pal:'morning',d:8.1,el:.055,az:.10,ty:-.26,sy:.35,cb:.38,...inA},{d:5.5,sx:.62,sy:.04,cl:.72,...inA}),
 plan:w({world:'fleet',pal:'morning',d:.84,el:-.02,az:-.62,tx:-.10,ty:.04,tz:-.05,fov:.62,sy:-.42,sx:.10,play:.1,ct:.75,...inA},{fov:.50,sx:.50,sy:-.26,cl:.70}),
 fan:w({world:'fleet',pal:'bloom',d:3.3,el:1.0,az:.35,ty:-.30,fov:.44,sy:.34,play:1.3,cb:.92,...inA},{sx:-.50,sy:.02,fov:.42,cr:.55}),
 judge:w({world:'fleet',pal:'late',d:.92,el:.84,az:-2.81,tx:.62,ty:-.30,tz:.50,fov:.74,sx:-.155,sy:.37,play:1.40,cb:.62,...inA},{cb:0,el:.72,fov:.62,az:low?-2.10:-1.80,play:low?1.40:2.02,sx:low?-.473:-.62,sy:.06,cr:.85}),
 flip:w({world:'fleet',pal:'late',d:5.6,el:.03,az:-.55,ty:.1,lift:.62,flip:-pi,roll:.10,sy:.24,play:2.2,cb:.45},{d:5.4,sx:.50,sy:0,cl:.70}),
 // from project to project the globe turns once: every one starts a whole turn further on
 unyoke:w({world:'unyoke',pal:'morning',d:4.86,el:.31,az:-.02,ty:-.02,fov:.40,sy:.34,cb:.95,glow:.35},{d:3.85,glow:.35,sx:low?.60:.58,sy:.02,cl:.80}),
 budgie:w({world:'budgie',spin:-2*pi,pal:'gold',d:3.0,el:.13,az:.42,ty:.02,fov:.40,sy:.34,tx:.06,cb:.95},{d:2.7,sx:low?.60:.52,sy:.02,cl:.80}),
 sudoku:w({world:'sudoku',pal:'noon',d:6.1,el:1.12,az:0,ty:-.36,tz:.04,fov:.36,sy:-.27,play:0,spin:-4*pi,ct:.70},{sx:low?.60:.46,sy:0,d:4.3,cl:.5}),
 pony:w({world:'pony',pal:'bloom',d:1.02,el:.05,az:-.30,tx:.05,ty:.02,tz:.1,fov:.64,sy:.30,spin:-6*pi,cb:.94},{sx:.44,sy:.0,d:1.1,cl:.80}),
 jointlens:w({world:'jointlens',pal:'ice',d:5.3,el:1.22,az:.02,ty:-.10,tz:.02,fov:.36,sy:.30,spin:-8*pi,cb:.95,glow:.5,soft:1.25,pane:.6},{d:4.4,sx:low?.60:.50,sy:.02,cl:.80}),
 trustme:w({world:'trustme',pal:'morning',d:4.8,el:.20,az:-.06,ty:.04,fov:.40,sy:.335,spin:-10*pi,cb:.95,glow:.30},{d:3.85,glow:.30,sx:low?.60:.60,sy:.02,cl:.80}),
 job0:job(0,'gold'),job1:job(1,'gold'),job2:job(2,'late'),job3:job(3,'late'),job4:job(4,'late'),
 contact:w({world:'fleet',pal:'evening',eve:1,d:6.1,el:.05,az:4*pi-.30,ty:-.12,sy:-.40,play:3,spin:-10*pi,ct:1.45},{d:4.9,sx:.56,sy:-.02,cl:.92}),
 all:w({world:'fleet',pal:'evening',eve:1,d:9,el:.62,az:4*pi+.2,ty:-1.2,sy:-1.1,veil:.9,play:3.4,spin:-10*pi},{d:9,sx:.5,sy:-1.2,veil:.9})})};
