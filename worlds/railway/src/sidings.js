// Additional metres after each sample on the six-project survey. The
// landmarks, ground and camera targets use the same chainage as the rail.
export const sidings = [[116,9],[142,8],[170,6],[200,8],[228,7],[248,12]]
export const extra = index => sidings.reduce((m,[start,metres])=>m+(index>start?metres:0),0)
