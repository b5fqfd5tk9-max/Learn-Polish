/* Exercise engine. A topic file (content/topics) is plain data; this turns it into questions, by id, whenever the app asks for them.
   lines: [group, level c or e, sentence with one ___, cue, English, right (alternatives with /), wrong (separated by |), explanation]
     row n gives m<n> (typed, or chosen among the wrong ones) and c<n> (always chosen).
   more(): further questions { id, type: 'mk' typed or 'id' chosen, lvl, grp, prompt, gloss, answers, wrong or choices, explain, say }.
   tables(): [{ id, label, rows: [{ label, cells: [{ id, label, value, answers }] }] }]. */
const TOPICS = {};
/* For the notes: *word* is Polish, and nt(head, rows) is a small table. */
const pl = s => s.replace(/\*([^*]+)\*/g, '<i lang="pl">$1</i>');
const nt = (head, rows) => '<div class="nt"><table><thead><tr>' + head.map(x => '<th scope="col">' + pl(x) + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map((x, i) => i ? '<td>' + pl(x) + '</td>' : '<th scope="row">' + pl(x) + '</th>').join('') + '</tr>').join('') + '</tbody></table></div>';
const QE = (function () {
  const S = { noAccents: false };
  function h(tag, props, ...kids) {
    const e = document.createElement(tag);
    for (const k in (props || {})) {
      const v = props[k];
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (v === true) e.setAttribute(k, '');
      else if (v !== false && v != null) e.setAttribute(k, v);
    }
    for (const c of kids.flat()) { if (c == null || c === false) continue; e.append(c.nodeType ? c : document.createTextNode(c)); }
    return e;
  }
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (a, n) => shuffle(a).slice(0, n);

  const norm = s => String(s).trim().toLowerCase().replace(/[‘’ʼ´`]/g, "'").replace(/\s*'\s*/g, "'").replace(/\s+/g, ' ');
  /* Without the Polish marks. The stroke of \u0142 is not a mark that NFD can split off, so it is taken away by name. */
  const strip = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u0142/g, 'l').replace(/\u0141/g, 'L');
  function judge(input, accepted) {
    const n = norm(input), acc = accepted.map(norm);
    if (acc.includes(n)) return { ok: true };
    if (n && acc.some(a => strip(a) === strip(n))) return { ok: S.noAccents, accent: true };
    return { ok: false };
  }


  /* Persons of the verb keep the usual order (ja, ty, on...), and genders theirs; everything else is shuffled. */
  const RANK = {}; [['ja', 'ty', 'on', 'ona', 'ono', 'pan', 'pani', 'my', 'wy', 'oni', 'one', 'pa\u0144stwo'], ['masculine', 'feminine', 'neuter'], ['ten', 'ta', 'to']].forEach(l => l.forEach((x, i) => { RANK[x] = i; }));
  function arrange(opts) {
    const rank = opts.map(o => RANK[norm(o)]);
    return opts.length > 1 && rank.every(r => r !== undefined) ? opts.map((o, i) => [rank[i], o]).sort((a, b) => a[0] - b[0]).map(x => x[1]) : shuffle(opts);
  }
  function report(it, given, ok) { if (QE.onReport) QE.onReport(it, given, ok); }

  /* Tables as grids of cells. spec: {rows:[{label,cells:[{id,label,value,answers}]}], itemFor(id)} */
  function grid(host, spec) {
    const cells = spec.rows.flatMap(r => r.cells);
    const state = {}; cells.forEach(c => state[c.id] = 'show');
    const inputs = {}; const msg = h('div', { role: 'status', 'aria-live': 'polite', class: 'muted gmsg' });
    const body = h('div', { class: 'tg' });
    function draw() {
      body.replaceChildren();
      spec.rows.forEach(r => {
        const row = h('div', { class: 'tg-row', role: 'group', 'aria-label': r.label });
        row.append(h('div', { class: 'rh', text: r.label }));
        const wrap = h('div', { class: 'tg-cells' });
        r.cells.forEach(c => {
          const st = state[c.id];
          if (st === 'input') {
            const inp = h('input', { class: 'inp', type: 'text', lang: 'pl', id: 'c-' + c.id.replace(/\W/g, '_'), autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', enterkeyhint: 'done', value: (inputs[c.id] && inputs[c.id].value) || '' });
            inp.addEventListener('keydown', ev => { if (ev.key === 'Enter' && !ev.isComposing) { ev.preventDefault(); check(); } });
            inputs[c.id] = inp;
            wrap.append(h('div', { class: 'tc' }, h('label', { class: 'tl', for: inp.id }, c.label), inp));
          } else {
            const cls = 'tc' + (st === 'ok' ? ' ok' : st && st.bad ? ' bad' : '');
            const kids = [h('span', { class: 'tl', text: c.label }), h('span', { class: 'tv', lang: 'pl', text: c.value })];
            if (st === 'ok') kids.push(h('span', { class: 'tm', text: 'correct' }));
            if (st && st.bad) kids.push(h('span', { class: 'tm', text: st.given ? 'you wrote: ' + st.given : 'not answered' }));
            wrap.append(h('div', { class: cls }, kids));
          }
        });
        row.append(wrap); body.append(row);
      });
    }
    function hide(ids) { ids.forEach(id => { state[id] = 'input'; delete inputs[id]; }); draw(); msg.textContent = ids.length + ' cells hidden. Fill them in, then press Check or Enter.'; const f = body.querySelector('input'); if (f) f.focus(); }
    function showAll() { cells.forEach(c => state[c.id] = 'show'); draw(); msg.textContent = ''; }
    function check() {
      const ids = Object.keys(state).filter(id => state[id] === 'input');
      if (!ids.length) { msg.textContent = 'Press Hide first, then fill in the cells.'; return; }
      let good = 0;
      ids.forEach(id => {
        const c = cells.find(x => x.id === id); const given = inputs[id].value.trim();
        const j = given ? judge(given, c.answers || [c.value]) : { ok: false };
        const it = spec.itemFor(id); if (it) report(it, given, j.ok);
        if (j.ok) { good++; state[id] = 'ok'; } else state[id] = { bad: true, given };
      });
      draw(); msg.textContent = good + ' of ' + ids.length + ' correct.' + (good < ids.length ? ' The correct forms are shown in the cells marked in red.' : ' Well done.'); msg.scrollIntoView({ block: 'nearest' });
    }
    const bar = h('div', { class: 'row', style: 'margin-bottom:1rem' },
      h('button', { type: 'button', class: 'btn primary', onclick: () => hide(sample(cells, Math.max(1, Math.round(cells.length / 2))).map(c => c.id)) }, 'Hide half'),
      h('button', { type: 'button', class: 'btn', onclick: () => hide(cells.map(c => c.id)) }, 'Hide all'),
      h('button', { type: 'button', class: 'btn', onclick: check }, 'Check'),
      h('button', { type: 'button', class: 'btn', onclick: showAll }, 'Show all'));
    host.append(bar, msg, body); draw();
  }

  /* A gap filled in, with a capital where a sentence begins. */
  const whole = (line, a) => { const s = line.replace('___', a); return /[.?!]$/.test(s) ? s[0].toUpperCase() + s.slice(1) : s; };
  /* The questions of a topic. */
  function bank(def) {
    const byId = {}, items = [], put = i => { if (byId[i.id]) throw new Error('two questions with the id ' + i.id); byId[i.id] = i; items.push(i); };
    (def.lines || []).forEach((r, n) => {
      const answers = r[5].split('/'), wrong = r[6].split('|').filter(x => x && !answers.includes(x)), base = { lvl: r[1], grp: r[0], gloss: r[4], explain: r[7], say: whole(r[2], answers[0]) };
      put(Object.assign({ id: 'm' + n, type: 'mk', prompt: r[2] + (r[3] ? '  ' + r[3] : ''), answers, wrong }, base));
      put(Object.assign({ id: 'c' + n, type: 'id', prompt: r[2] + (r[3] ? '  ' + r[3] : ''), answers: [answers[0]], choices: [answers[0]].concat(wrong.slice(0, 3)) }, base));
    });
    (def.more ? def.more() : []).forEach(put);
    const tables = def.tables ? def.tables() : [];
    tables.forEach(t => t.rows.forEach(r => r.cells.forEach(c => { byId[c.id] = { id: c.id, kind: 'table', prompt: c.prompt || r.label + ': ' + c.label, answers: c.answers || [c.value], explain: '' }; })));
    const understand = (def.understand || []).map((r, n) => ({ id: 'u:' + n, kind: 'understand', type: 'id', grp: '', lang: 'en-GB', prompt: r[0], answers: [r[1]], choices: [r[1]].concat(r[2]), explain: r[3] }));
    understand.forEach(u => { byId[u.id] = u; });
    const make = id => {
      const s = byId[id]; if (!s) return null;
      const it = { id: s.id, kind: s.kind || s.type, grp: s.grp, lang: s.lang, prompt: s.prompt, gloss: s.gloss, answers: s.answers.slice(), explain: s.explain, say: s.say, fixed: s.fixed };
      if (s.type === 'id') it.choices = s.choices.slice(); else if (s.wrong && s.wrong.length) it.opts = () => [s.answers[0]].concat(sample(s.wrong, 3));
      return it;
    };
    return { items, make, tables, understand };
  }

  /* Load a topic once. */
  const cache = {};
  function topic(id) { if (cache[id]) return cache[id]; const def = TOPICS[id]; return (cache[id] = Object.assign({ id, def, models: def.models || [], reading: def.reading, writing: def.writing || [] }, bank(def))); }

  /* Up to n question ids of a topic. o.mode: 'make' (typed) or 'identify' (chosen); o.focus: one of its groups; o.level: core leaves out the less common; o.only: RegExp the id must match. */
  function draw(id, n, o) {
    const type = o.mode === 'identify' ? 'id' : 'mk';
    return sample(topic(id).items.filter(i => i.type === type && (o.level === 'extended' || i.lvl !== 'e') && (!o.focus || i.grp === o.focus) && (!o.only || o.only.test(i.id))), n).map(i => i.id);
  }

  /* Draw the topic's tables (with the hide and check tools) into host. */
  function tables(id, host) {
    const T = topic(id).tables; if (!T.length) return false; let cur = T[0].id; const g = h('div');
    const show = () => { g.replaceChildren(); grid(g, { rows: T.find(x => x.id === cur).rows, itemFor: topic(id).make }); };
    if (T.length > 1) host.append(h('div', { style: 'margin-bottom:.5rem' }, seg('Table', 'tbl', T.map(t => [t.id, t.label]), cur, v => { cur = v; show(); })));
    host.append(g); show(); return true;
  }
  function seg(label, name, options, value, onChange) {
    const fs = h('fieldset', { class: 'seg' }, h('legend', { text: label })), row = h('div', { class: 'opts-row' });
    options.forEach(([val, text]) => {
      const inp = h('input', { type: 'radio', name, value: val }); inp.checked = val === value; const lab = h('label', { class: inp.checked ? 'on' : '' }, inp, text);
      inp.addEventListener('change', () => { row.querySelectorAll('label').forEach(l => l.classList.remove('on')); lab.classList.add('on'); onChange(val); }); row.append(lab);
    });
    fs.append(row); return fs;
  }

  return { h, shuffle, sample, norm, strip, judge, arrange, topic, draw, tables, S, onReport: null };
})();
