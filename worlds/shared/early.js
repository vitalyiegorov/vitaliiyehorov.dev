// The page's head asks for the big files itself, so they travel while the script is still on its way. The world picks each one up here.
// Not a preload link: Safari does not hand a preloaded file to fetch() and downloads it twice.
export const early = file => {
  const asked = globalThis.early?.[file];
  if (asked) delete globalThis.early[file];
  const load = () => fetch(file).then(r => r.ok ? r.arrayBuffer() : Promise.reject(Error(`${file} ${r.status}`)));
  return asked ? asked.catch(load) : load();
};
// The line for the head. The ship writes it when it is built, the pages of the other worlds hold a copy.
export const head = files => `{const E=window.early={};for(const f of ${JSON.stringify(files)})(E[f]=fetch(f,{priority:'low'}).then(r=>r.ok?r.arrayBuffer():Promise.reject(Error(f+' '+r.status)))).catch(()=>{})}`;
