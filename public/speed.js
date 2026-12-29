{
    const frames = [];
    const work = [];
    const contexts = [];
    const box = document.createElement('pre');
    box.id = 'speed';
    box.style.cssText =
        'position:fixed;z-index:99999;left:8px;top:calc(env(safe-area-inset-top) + 56px);margin:0;padding:8px 10px;border-radius:8px;background:#000c;color:#fff;font:12px/1.4 ui-monospace,monospace;pointer-events:none;text-align:left';
    const request = window.requestAnimationFrame.bind(window);
    let queue = new Map();
    let due = new Map();
    let id = 0;
    window.requestAnimationFrame = callback => {
        queue.set(++id, callback);
        return id;
    };
    window.cancelAnimationFrame = handle => {
        queue.delete(handle);
        due.delete(handle);
    };
    let last = 0;
    const beat = now => {
        request(beat);
        due = queue;
        queue = new Map();
        const start = performance.now();
        for (const callback of due.values()) callback(now);
        work.push(performance.now() - start);
        if (last) frames.push(now - last);
        last = now;
        if (frames.length > 600) frames.shift();
        if (work.length > 600) work.shift();
    };
    request(beat);
    if (window.AudioContext)
        window.AudioContext = class extends AudioContext {
            constructor(...options) {
                super(...options);
                contexts.push(this);
            }
        };
    const at = (list, share) => [...list].sort((a, b) => a - b)[Math.floor(list.length * share)] ?? 0;
    setInterval(() => {
        if (!box.isConnected) document.body?.append(box);
        const canvas = [...document.querySelectorAll('canvas')].sort((a, b) => b.width * b.height - a.width * a.height)[0];
        const usual = at(frames, 0.5);
        box.textContent = [
            `${(1000 / (usual || 1)).toFixed(0)} pictures/s  slowest ${Math.max(0, ...frames).toFixed(0)} ms`,
            `late ${((frames.filter(time => time > usual * 1.5).length / (frames.length || 1)) * 100).toFixed(1)}%  work ${at(work, 0.5).toFixed(1)}/${at(work, 0.95).toFixed(1)} ms`,
            `canvas ${canvas?.width}x${canvas?.height} on ${window.innerWidth}x${window.innerHeight}@${window.devicePixelRatio}`,
            `sound ${contexts.map(context => context.state).join() || 'not started'} ${navigator.audioSession?.type ?? 'no session'}`
        ].join('\n');
    }, 500);
}
