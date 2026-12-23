// Pictures and models, fetched when a scene needs them.
//
// A page opened by double-clicking index.html is not allowed to read the files next to it.
// For that one case the build keeps a second copy of them inside a script, js/local.js.
const LOCAL = location.protocol === 'file:';
let shelf;

const open = () => (shelf ||= new Promise((done, fail) => {
  const s = document.createElement('script');
  s.src = 'js/local.js';
  s.onload = () => done(window.localFiles);
  s.onerror = () => fail(new Error('js/local.js is missing'));
  document.head.append(s);
}));

/** A file from assets/, as an ArrayBuffer. */
export async function read(path) {
  if (LOCAL) {
    const text = atob((await open())[path]);
    const out = new Uint8Array(text.length);
    for (let i = 0; i < out.length; i++) out[i] = text.charCodeAt(i);
    return out.buffer;
  }
  // A shaky connection may lose one file of many. That should not cost a whole scene.
  for (let wait = 500; ; wait *= 3) {
    try {
      const r = await fetch(`assets/${path}`);
      if (r.ok) return await r.arrayBuffer();
      if (r.status < 500) wait = 1e9;
      throw new Error(`${path}: ${r.status}`);
    } catch (e) {
      if (wait > 5000) throw e;
      await new Promise((done) => setTimeout(done, wait));
    }
  }
}

/** A picture, decoded away from the main thread. Rows run from the top; colors are multiplied by alpha. */
export async function picture(path) {
  const blob = new Blob([await read(path)], { type: 'image/webp' });
  return createImageBitmap(blob, { premultiplyAlpha: 'premultiply', colorSpaceConversion: 'none' });
}
