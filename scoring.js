// Pure functions: points, projections, win chance, stat lines.
export function points(stats, scoring, isDef) {
  let t = 0;
  for (const [id, player, def] of scoring) t += (stats?.[id] || 0) * (isDef ? def : player);
  return Math.round(t * 100) / 100;
}

// Share of the game still to play, 1 before kickoff and 0 once it is over.
export function left(game) {
  if (!game || game.state === 'post') return 0;
  if (game.state === 'pre') return 1;
  if (game.period > 4) return 0;
  return Math.max(0, Math.min(1, ((4 - game.period) * 900 + game.clock) / 3600));
}

const cdf = z => { const t = 1 / (1 + .2316419 * Math.abs(z)), d = .3989423 * Math.exp(-z * z / 2), p = d * t * (.3193815 + t * (-.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };

// players: [{pts, proj, left}] for each side. proj is the full-game projection.
export function winChance(a, b) {
  const sum = s => s.reduce((t, p) => t + p.pts + p.proj * p.left, 0);
  const spread = [...a, ...b].reduce((t, p) => t + p.left * (2 + .5 * p.proj) ** 2, 0), gap = sum(a) - sum(b);
  if (!spread) return Math.abs(gap) < .005 ? .5 : gap > 0 ? 1 : 0;
  return Math.max(.01, Math.min(.99, cdf(gap / Math.sqrt(spread))));
}

export function statLine(s, slot) {
  if (!s) return '';
  const n = id => Math.round(s[id] || 0), out = [], add = (v, w) => v && out.push(`${v} ${w}`);
  if (slot === 'DEF') {
    if (s[120] == null) return '';
    out.push(`${n(120)} pts allowed`); add(n(99), 'sack' + (n(99) > 1 ? 's' : '')); add(n(95), 'INT'); add(n(96), 'FR'); add(n(97), 'blk'); add(n(98), 'safety'); add(n(93) + n(101) + n(102) + n(103) + n(104), 'TD');
    return out.join(', ');
  }
  if (slot === 'K') { if (n(84)) out.push(`${n(83)}/${n(84)} FG`); if (n(87)) out.push(`${n(86)}/${n(87)} XP`); return out.join(', '); }
  if (n(0)) { out.push(`${n(1)}/${n(0)}, ${n(3)} yds`); add(n(4), 'TD'); add(n(20), 'INT'); }
  if (n(23)) { out.push(`${n(23)} car, ${n(24)} yds`); add(n(25), 'TD'); }
  if (n(53) || n(58)) { out.push(`${n(53)} rec, ${n(42)} yds`); add(n(43), 'TD'); }
  add(n(101) + n(102), 'return TD'); add(n(19) + n(26) + n(44), '2-pt conv'); add(n(72), 'fum lost');
  return out.join(', ');
}
