// git log --graph chizmasi. Qoidalari Git'ning graph.c faylidagidek, natijasi haqiqiy Git bilan solishtirilgan.
// commits: [{ oid, parents }] (tartibi topo). Natija: har commit uchun { pre: [satrlar], line, post: [satrlar] }
export function drawGraph(commits) {
  let cols = [], next = [], mapping = [], old = [], size = 0, width = 0, state = 'pad', prev = 'pad', at = 0, prevAt = 0, layout = 0, added = 0, prevAdded = 0, c;
  const n = () => c.parents.length;
  const insert = (oid, idx) => {
    let i = next.indexOf(oid), m;
    if (i < 0) i = next.push(oid) - 1;
    if (n() > 1 && idx > -1 && layout === -1) {
      const dist = idx - i, shift = dist > 1 ? 2 * dist - 3 : 1;
      layout = dist > 0 ? 0 : 1; added = n() + layout - 2; m = width + (layout - 1) * shift; width += 2 * layout;
    } else if (added > 0 && i === mapping[width - 2]) { m = width - 2; added = -1; } else { m = width; width += 2; }
    mapping[m] = i;
  };
  const update = x => {
    c = x; prevAt = at; [cols, next] = [next, []];
    size = 2 * (cols.length + n()); mapping = new Array(size).fill(-1); width = 0; prevAdded = added; added = 0;
    let seen = false;
    for (let i = 0; i <= cols.length; i++) {
      if (i === cols.length && seen) break;
      const o = i === cols.length ? c.oid : cols[i];
      if (o === c.oid) { seen = true; at = i; layout = -1; for (const p of c.parents) insert(p, i); if (!n()) width += 2; } else insert(o, -1);
    }
    while (size > 1 && !(mapping[size - 1] >= 0)) size--;
  };
  const right = () => { for (let i = 0; i < size; i++) if (mapping[i] >= 0 && mapping[i] !== i >> 1) return false; return true; };
  const go = s => { prev = state; state = s; };
  const each = fn => { let seen = false, s = ''; for (let i = 0; i <= cols.length; i++) { if (i === cols.length && seen) break; const o = i === cols.length ? c.oid : cols[i]; if (o === c.oid) seen = true; s += fn(o, i, seen); } return s; };
  const commitLine = () => {
    const s = each((o, i, seen) => {
      if (o === c.oid) return '* ';
      if (seen && added > 1) return '\\ ';
      if (seen && added === 1) return prev === 'merge' && prevAdded > 0 && prevAt < i ? '\\ ' : '| ';
      return prev === 'fold' && old[2 * i + 1] === i && mapping[2 * i] < i ? '/ ' : '| ';
    });
    go(n() > 1 ? 'merge' : right() ? 'pad' : 'fold'); return s;
  };
  const mergeLine = () => {
    let par = false;
    const s = each((o, i, seen) => {
      let t = '';
      if (o === c.oid) {
        let k = layout;
        for (let j = 0; j < n(); j++) { t += '/|\\'[k]; if (k === 2) { if (added > 0 || j < n() - 1) t += ' '; } else k++; }
        if (added === 0) t += ' ';
      } else if (seen) t = added > 0 ? '\\ ' : '| ';
      else { t = '|'; if (layout !== 0 || i !== at - 1) t += par ? '_' : ' '; }
      if (o === c.parents[0]) par = true;
      return t;
    });
    go(right() ? 'pad' : 'fold'); return s;
  };
  const foldLine = () => {
    let used = false, edge = -1, goal = -1, s = '';
    old = mapping; mapping = new Array(old.length).fill(-1);
    const side = (e, t, i) => { if (edge !== -1) return; edge = e; goal = t; for (let j = t * 2 + 3; j < i - 2; j += 2) mapping[j] = t; };
    for (let i = 0; i < size; i++) {
      const t = old[i];
      if (!(t >= 0)) continue;
      if (t * 2 === i) mapping[i] = t;
      else if (mapping[i - 1] < 0) { mapping[i - 1] = t; side(i, t, i); } else if (mapping[i - 1] !== t) { mapping[i - 2] = t; side(i - 1, t, i); }
    }
    old = [...mapping];
    if (mapping[size - 1] < 0) size--;
    for (let i = 0; i < size; i++) {
      const t = mapping[i];
      if (t < 0) s += ' '; else if (t * 2 === i) s += '|';
      else if (t === goal && i !== edge - 1) { if (i !== t * 2 + 3) mapping[i] = -1; used = true; s += '_'; } else { if (used && i < edge) mapping[i] = -1; s += '/'; }
    }
    if (right()) go('pad'); else prev = 'fold';
    return s;
  };
  return commits.map(x => {
    update(x);
    const line = commitLine().padEnd(width), post = [];
    while (state !== 'pad') post.push((state === 'merge' ? mergeLine() : foldLine()).padEnd(width));
    return { line, post };
  });
}

// --graph tartibi: bitta chiziq oxirigacha chiqadi, keyin ikkinchisi
export function topo(objects, tips, list) {
  const set = new Set(list), deg = new Map(list.map(o => [o, 0])), out = [];
  for (const o of list) for (const p of objects.get(o).parents) if (set.has(p)) deg.set(p, deg.get(p) + 1);
  const stack = list.filter(o => !deg.get(o)).reverse();
  while (stack.length) { const o = stack.pop(); out.push(o); for (const p of objects.get(o).parents) if (set.has(p)) { deg.set(p, deg.get(p) - 1); if (!deg.get(p)) stack.push(p); } }
  return out;
}
