import { SEASON, WEEK, TEAMS, SCORING } from './config.js';
import { points, left, winChance, statLine } from './scoring.js';
import { scene, snowman, truck, snowfall, blizzard, throwBall } from './art.js';

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
// ?week=15 replays an earlier week with the same lineups.
const week = +new URLSearchParams(location.search).get('week') || WEEK;
const FANTASY = `https://lm-api-reads.fantasy.espn.com/apis/v3/games/ffl/seasons/${SEASON}/segments/0/leaguedefaults/3?view=kona_player_info&scoringPeriodId=${week}`;
const SCORES = `https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?dates=${SEASON}&seasontype=2&week=${week}`;
const ids = TEAMS.flatMap(t => t.lineup.map(p => p[2]));

async function get(url, headers) {
  const r = await fetch(url, { headers, cache: 'no-store', signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error(`ESPN answered ${r.status}`);
  return r.json();
}

// ESPN can keep an old projection for a player who has been ruled out.
const OUT = ['OUT', 'INJURY_RESERVE', 'SUSPENSION'];
let games = {}, clocks = true;
async function load() {
  // Player points still show if only the game clocks fail to load.
  const [f, s] = await Promise.all([
    get(FANTASY, { 'x-fantasy-filter': JSON.stringify({ players: { filterIds: { value: ids } } }) }), get(SCORES).catch(e => (console.error(e), null))]);
  if (!f.players?.length) throw new Error('ESPN sent no player data');
  clocks = !!s?.events;
  if (clocks) games = readGames(s.events);
  const raw = Object.fromEntries(f.players.map(p => [p.id, p.player]));
  return TEAMS.map(t => t.lineup.map(([slot, name, id, team]) => {
    const st = src => raw[id]?.stats?.find(x => x.seasonId === SEASON && x.scoringPeriodId === week && x.statSplitTypeId === 1 && x.statSourceId === src)?.stats;
    const def = slot === 'DEF', game = games[team], real = st(0), started = real && Object.keys(real).length > 0;
    const pre = game?.state === 'pre' && (clocks || !started);
    return { slot, name, id, team, game, def, pre, pts: pre ? 0 : points(real, SCORING, def), proj: OUT.includes(raw[id]?.injuryStatus) ? 0 : points(st(1), SCORING, def), left: game ? left(game) : started ? 0 : 1, line: pre ? '' : statLine(real, slot), injury: raw[id]?.injuryStatus };
  }));
}

function readGames(events) {
  const games = {};
  for (const e of events) {
    const c = e.competitions[0], st = c.status || e.status;
    for (const me of c.competitors) {
      const op = c.competitors.find(x => x !== me);
      games[me.team.id] = {
        abbr: me.team.abbreviation, opp: (me.homeAway === 'home' ? 'vs ' : '@') + op.team.abbreviation, us: +me.score, them: +op.score,
        state: st.type.state, detail: st.type.shortDetail, period: st.period, clock: st.clock, date: new Date(e.date),
        ball: c.situation?.possession === me.team.id, red: c.situation?.isRedZone,
      };
    }
  }
  return games;
}

// ESPN team id to logo file, for the two defenses.
const LOGO = { 5: 'cle', 27: 'tb' };
const kick = d => d.toLocaleString([], { weekday: 'short', hour: 'numeric', minute: '2-digit' });
const fmt = n => n.toFixed(2).replace(/0$/, '');
const live = p => p.game?.state === 'in';
const TAG = { QUESTIONABLE: 'Q', DOUBTFUL: 'D', OUT: 'Out', INJURY_RESERVE: 'IR', SUSPENSION: 'Susp' };

function player(p, side, moved) {
  const g = p.game, pic = p.def ? `https://a.espncdn.com/i/teamlogos/nfl/500/${LOGO[p.team]}.png` : `https://a.espncdn.com/combiner/i?img=/i/headshots/nfl/players/full/${p.id}.png&w=180&h=130`;
  const meta = !g ? (clocks ? 'No game' : 'Game time unavailable') : g.state === 'pre' ? `${g.abbr} ${g.opp}, ${kick(g.date)}` : `${g.abbr} ${g.us}-${g.them} ${g.opp}, ${g.detail}${g.state === 'in' && g.ball ? (g.red ? ', in the red zone' : ', has the ball') : ''}`;
  const tag = TAG[p.injury] && g?.state !== 'post' ? ` <span class="tag" title="${esc(p.injury.toLowerCase())}">${TAG[p.injury]}</span>` : '';
  return `<div class="p t${side} ${live(p) ? 'live' : g?.state === 'pre' ? 'wait' : ''}">
    <div class="pic ${p.def ? 'logo' : ''}"><img src="${pic}" alt="" onerror="this.remove()"></div>
    <div class="who"><div class="name">${esc(p.name)}${tag}</div><div class="meta">${esc(meta)}</div><div class="stat">${esc(p.line)}</div></div>
    <div class="num ${moved ? 'pop' : ''}"><span>${p.pre ? '–' : fmt(p.pts)}</span>${p.left ? `<small>proj ${(p.pts + p.proj * p.left).toFixed(1)}</small>` : ''}</div></div>`;
}

let last = null;
function render(sides) {
  const before = last?.flat(), changed = p => !!before && before.find(b => b.id === p.id).pts !== p.pts;
  const total = sides.map(s => s.reduce((t, p) => t + p.pts, 0)), odds = winChance(...sides), pct = Math.round(odds * 100);
  $('score').innerHTML = sides.map((s, i) => {
    const playing = s.filter(live).length, wait = s.filter(p => p.game?.state === 'pre').length;
    return `<div class="team t${i}"><h2>${esc(TEAMS[i].name)}</h2><div class="pts">${total[i].toFixed(2)}</div><p>Projected <b>${s.reduce((t, p) => t + p.pts + p.proj * p.left, 0).toFixed(1)}</b></p><p>${playing ? `<b>${playing} playing now</b>, ` : ''}${playing || wait ? `${wait} yet to play` : 'All players finished'}</p></div>`;
  }).join('');
  $('cleared').style.width = pct + '%';
  $('truck').style.left = `clamp(42px,${pct}%,calc(100% - 42px))`;
  $('odds0').textContent = pct + '%'; $('odds1').textContent = 100 - pct + '%';
  [odds, 1 - odds].forEach((h, i) => { $('man' + i).innerHTML = snowman(i, h); });
  $('rows').innerHTML = sides[0].map((p, i) => `<div class="row">${player(p, 0, changed(p))}<div class="slot">${p.slot}</div>${player(sides[1][i], 1, changed(sides[1][i]))}</div>`).join('');
  sides.forEach((s, i) => { if (s.some(p => changed(p) && p.pts > before.find(b => b.id === p.id).pts)) { blizzard(); throwBall(i); } });
  const all = sides.flat(), over = all.every(p => p.game?.state === 'post');
  $('note').textContent = over ? (total[0] === total[1] ? 'It ends in a tie.' : `${TEAMS[total[0] > total[1] ? 0 : 1].name} wins the Snow Bowl!`) : clocks ? '' : 'Game clocks are not loading from ESPN right now. Player points are still updating.';
  document.title = all.some(p => p.game?.state !== 'pre') ? `${total[0].toFixed(1)} - ${total[1].toFixed(1)} | The Snow Bowl` : 'The Snow Bowl';
  $('updated').textContent = 'Updated ' + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', second: '2-digit' });
  last = sides;
}

let timer, busy = false;
async function tick() {
  if (busy) return;
  busy = true; clearTimeout(timer);
  let wait = 30;
  try {
    render(await load());
    const g = last.flat().map(p => p.game).filter(Boolean), next = Math.min(...g.filter(x => x.state === 'pre').map(x => x.date - Date.now()));
    wait = g.some(x => x.state === 'in') ? 20 : next < 9e5 ? 60 : 300;
  } catch (e) {
    console.error(e);
    $('note').textContent = last ? 'ESPN is not answering. These are the last scores we got, and the page will keep trying.' : 'ESPN is not answering yet. The page will keep trying.';
  }
  busy = false; timer = setTimeout(tick, wait * 1000);
}

scene($('scene')); $('truck').innerHTML = truck;
[0, 1].forEach(i => { $('man' + i).innerHTML = snowman(i, .5); $('man' + i).onclick = () => throwBall(i); });
snowfall($('snow'));
document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
tick();
