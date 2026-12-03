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

  /* ---------- Formato compacto para enlaces ----------
     En vez de guardar el proyecto completo, se guardan solo las elecciones como
     índices sobre js/data.js (cartas, valores, dimensiones, mitigaciones…) y los
     textos que escribió el equipo. IMPORTANTE: en data.js solo agregar elementos
     al final de cada lista; reordenar o borrar rompería los enlaces ya compartidos. */
  const uid = () => Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);

  function trim(arr) {
    while (arr.length && (arr[arr.length - 1] === '' || arr[arr.length - 1] === 0 || arr[arr.length - 1] == null)) arr.pop();
    return arr;
  }
  const mask = (list, all) => list.reduce((m, x) => { const i = all.indexOf(x); return i < 0 ? m : m | (1 << i); }, 0);
  const unmask = (m, all) => all.filter((_, i) => m & (1 << i));

  function refs() {
    const D = window.ETHOS_DATA;
    return {
      D,
      cards: D.cards.map((c) => c.id),
      values: Object.keys(D.values),
      dims: D.dimensions.map((d) => d.id),
      mits: D.mitigations.map((m) => m.id),
      checks: D.checkpoint.map((c) => c.id)
    };
  }

  // Origen de un actor: 0 = escrito a mano · 1..N = carta "¿Y si…?" · 100+ = sugerencia de una dimensión
  function srcCode(src, R) {
    if (!src) return 0;
    if (src[0] === 'w') return 1 + Number(src.slice(1));
    const [dim, k] = src.split(':');
    return 100 + R.dims.indexOf(dim) * 10 + Number(k);
  }
  function srcFromCode(s, R) {
    if (!s) return { src: null, name: '' };
    if (s < 100) return { src: 'w' + (s - 1), name: R.D.whatIf[s - 1]?.name || '' };
    const di = Math.floor((s - 100) / 10);
    const k = (s - 100) % 10;
    const dim = R.dims[di];
    return { src: dim + ':' + k, name: R.D.dimensions[di]?.suggestions[k] || '' };
  }

  function pack(p) {
    const R = refs();
    const actors = p.phase2.actors;
    const tensions = p.phase3.tensions.filter((t) => actors.some((a) => a.id === t.actorId));
    const items = p.phase4.items;
    const answers = trim(R.cards.map((cid) => {
      const a = p.phase1.answers[cid];
      if (!a) return 0;
      const m = (a.options || []).reduce((s, k) => s | (1 << k), 0);
      return a.note ? [m, a.note] : m;
    }));
    const sel = Array.isArray(p.phase1.selectedValues) ? [p.phase1.selectedValues.map((v) => R.values.indexOf(v)).filter((i) => i >= 0)] : 0;
    const A = actors.map((a) => {
      const s = srcCode(a.src, R);
      const def = srcFromCode(s, R).name;
      return trim([R.dims.indexOf(a.dim), a.vuln, s, a.name === def ? '' : a.name, a.desc || '']);
    });
    const T = tensions.map((t) => {
      const def = R.D.values[t.valueId]?.risk;
      return trim([R.values.indexOf(t.valueId), actors.findIndex((a) => a.id === t.actorId), t.freq, t.intensity, t.consequence === def ? '' : t.consequence]);
    });
    const RS = [];
    tensions.forEach((t, i) => {
      const r = p.phase4.responses[t.id];
      if (!r) return;
      const row = trim([i, items.findIndex((it) => it.id === r.itemId) + 1, mask(r.strategies || [], R.mits),
        mask(Object.keys(r.checks || {}).filter((k) => r.checks[k]), R.checks), r.solution || '', r.benefit || '']);
      if (row.length > 1) RS.push(row);
    });
    return trim([
      2, p.id, p.name || '', p.targetUser || '',
      Math.round(p.createdAt / 1000).toString(36), Math.round(p.updatedAt / 1000).toString(36),
      answers.length ? answers : 0,
      mask(p.phase1.revealed || [], R.cards),
      sel,
      A.length ? A : 0,
      T.length ? T : 0,
      p.phase3.focusValue ? R.values.indexOf(p.phase3.focusValue) + 1 : 0,
      items.length ? items.map((it) => trim([it.name, it.effect || ''])) : 0,
      RS.length ? RS : 0
    ]);
  }

  function unpack(x) {
    if (!Array.isArray(x) || x[0] !== 2) throw new Error('Enlace no reconocido.');
    const R = refs();
    const [, id, name = '', targetUser = '', c36 = '0', u36 = '0', ans = 0, rev = 0, sel = 0, A = 0, T = 0, focus = 0, IT = 0, RS = 0] = x;
    const answers = {};
    (ans || []).forEach((a, i) => {
      if (!a) return;
      const [m, note] = Array.isArray(a) ? a : [a, ''];
      const options = [0, 1, 2, 3, 4, 5, 6, 7].filter((k) => m & (1 << k));
      answers[R.cards[i]] = { options, note: note || '' };
    });
    const actors = (A || []).map(([di = 0, vuln = 2, s = 0, nm = '', desc = '']) => {
      const d = srcFromCode(s, R);
      return { id: uid(), name: nm || d.name, dim: R.dims[di] || R.dims[0], vuln, src: d.src, desc };
    });
    const tensions = (T || []).map(([vi = 0, ai = 0, freq = 2, intensity = 2, cons = '']) => {
      const valueId = R.values[vi];
      return { id: uid(), valueId, actorId: actors[ai]?.id, freq, intensity, consequence: cons || R.D.values[valueId]?.risk || '' };
    }).filter((t) => t.actorId && t.valueId);
    const items = (IT || []).map(([nm = '', effect = '']) => ({ id: uid(), name: nm, effect }));
    const responses = {};
    (RS || []).forEach(([ti = 0, itemIdx = 0, sm = 0, cm = 0, solution = '', benefit = '']) => {
      const t = tensions[ti];
      if (!t) return;
      responses[t.id] = {
        itemId: itemIdx ? items[itemIdx - 1]?.id || '' : '',
        strategies: unmask(sm, R.mits),
        solution, benefit,
        checks: Object.fromEntries(unmask(cm, R.checks).map((k) => [k, true]))
      };
    });
    return {
      id, app: 'ethos', schema: 1, name, targetUser,
      createdAt: parseInt(c36, 36) * 1000, updatedAt: parseInt(u36, 36) * 1000,
      phase1: { answers, revealed: unmask(rev, R.cards), selectedValues: sel ? sel[0].map((i) => R.values[i]).filter(Boolean) : null },
      phase2: { actors },
      phase3: { tensions, focusValue: focus ? R.values[focus - 1] : null },
      phase4: { items, responses }
    };
  }

  async function deflate(bytes) {
    const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  async function inflate(bytes) {
    if (typeof DecompressionStream !== 'function') throw new Error('Este navegador no puede abrir enlaces comprimidos.');
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Response(stream).text();
  }

  async function encode(project) {
    const bytes = new TextEncoder().encode(JSON.stringify(pack(project)));
    if (typeof CompressionStream === 'function') {
      const z = await deflate(bytes);
      if (z.length < bytes.length) return 'c' + toB64Url(z);
    }
    return 'k' + toB64Url(bytes);
  }

  async function decode(code) {
    const kind = code[0];
    const bytes = fromB64Url(code.slice(1));
    switch (kind) {
      case 'c': return validate(unpack(JSON.parse(await inflate(bytes))));
      case 'k': return validate(unpack(JSON.parse(new TextDecoder().decode(bytes))));
      // Formatos antiguos (proyecto completo), se mantienen para que los enlaces ya enviados sigan funcionando
      case 'z': return validate(JSON.parse(await inflate(bytes)));
      case 'j': return validate(JSON.parse(new TextDecoder().decode(bytes)));
      default: throw new Error('Enlace no reconocido.');
    }
  }

  function validate(p) {
    if (!p || typeof p !== 'object' || !p.id || !p.phase1 || !p.phase2 || !p.phase3 || !p.phase4) {
      throw new Error('El archivo o enlace no corresponde a un proyecto de Ethos.');
    }
    return p;
  }

  async function shareUrl(project) {
    const code = await encode(project);
    return location.origin + location.pathname + '#/a/' + code;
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
