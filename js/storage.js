/* =========================================================
   Ethos · Persistencia sin backend
   - Autoguardado en localStorage (varios proyectos por navegador)
   - Enlace para continuar en otro dispositivo (proyecto comprimido en la URL)
   - Exportar / importar archivo .json
   ========================================================= */

window.EthosStore = (() => {
  const KEY = 'ethos.projects.v1';
  const CURRENT = 'ethos.current.v1';
  let memory = {}; // respaldo si localStorage no está disponible (modo privado estricto)
  let available = true;

  function readAll() {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      available = false;
      return memory;
    }
  }

  function writeAll(all) {
    memory = all;
    try {
      localStorage.setItem(KEY, JSON.stringify(all));
      return true;
    } catch (e) {
      available = false;
      return false;
    }
  }

  function list() {
    return Object.values(readAll()).sort((a, b) => b.updatedAt - a.updatedAt);
  }

  function get(id) {
    return readAll()[id] || null;
  }

  function put(project) {
    const all = readAll();
    all[project.id] = project;
    return writeAll(all);
  }

  function remove(id) {
    const all = readAll();
    delete all[id];
    writeAll(all);
    if (getCurrentId() === id) setCurrentId(null);
  }

  function getCurrentId() {
    try { return localStorage.getItem(CURRENT); } catch (e) { return memory.__current || null; }
  }

  function setCurrentId(id) {
    try {
      if (id) localStorage.setItem(CURRENT, id); else localStorage.removeItem(CURRENT);
    } catch (e) { memory.__current = id; }
  }

  /* ---------- Codificación para enlaces ---------- */
  function toB64Url(bytes) {
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function fromB64Url(str) {
    const b64 = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function encode(project) {
    const bytes = new TextEncoder().encode(JSON.stringify(project));
    if (typeof CompressionStream === 'function') {
      const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'));
      const buf = new Uint8Array(await new Response(stream).arrayBuffer());
      return 'z' + toB64Url(buf);
    }
    return 'j' + toB64Url(bytes);
  }

  async function decode(code) {
    const kind = code[0];
    const bytes = fromB64Url(code.slice(1));
    let text;
    if (kind === 'z') {
      if (typeof DecompressionStream !== 'function') throw new Error('Este navegador no puede abrir enlaces comprimidos.');
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      text = await new Response(stream).text();
    } else if (kind === 'j') {
      text = new TextDecoder().decode(bytes);
    } else {
      throw new Error('Enlace no reconocido.');
    }
    return validate(JSON.parse(text));
  }

  function validate(p) {
    if (!p || typeof p !== 'object' || !p.id || !p.phase1 || !p.phase2 || !p.phase3 || !p.phase4) {
      throw new Error('El archivo o enlace no corresponde a un proyecto de Ethos.');
    }
    return p;
  }

  async function shareUrl(project) {
    const code = await encode(project);
    const base = location.href.split('#')[0];
    return base + '#/abrir/' + code;
  }

  function exportFile(project) {
    const blob = new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    const safe = (project.name || 'proyecto').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'proyecto';
    a.href = URL.createObjectURL(blob);
    a.download = 'ethos-' + safe + '.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  function readFile(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => {
        try { resolve(validate(JSON.parse(r.result))); } catch (e) { reject(e); }
      };
      r.onerror = () => reject(new Error('No se pudo leer el archivo.'));
      r.readAsText(file);
    });
  }

  return {
    list, get, put, remove, getCurrentId, setCurrentId,
    encode, decode, shareUrl, exportFile, readFile,
    isAvailable: () => { readAll(); return available; }
  };
})();
