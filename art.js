// Illustrations and snow. No data in here.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const pine = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0h12v14H-6z" fill="#3b2a20"/>${[0, 26, 52].map((d, i) => `<path d="M0 ${-112 + d}L${24 + i * 9} ${-52 + d * .98}H${-24 - i * 9}z" fill="${c}"/><path d="M0 ${-112 + d}l${11 + i * 2} 27q-6 -5 -11 1q-5 -6 -${11 + i * 2} -1z" fill="#fff"/>`).join('')}</g>`;
const light = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-3 0h6v190h-6z" fill="#c9dbe6"/><rect x="-44" y="-34" width="88" height="40" rx="4" fill="#c9dbe6"/>${[-30, -10, 10, 30].map(a => `<circle cx="${a}" cy="-22" r="7" fill="#fff"/><circle cx="${a}" cy="-6" r="7" fill="#fff"/>`).join('')}</g><path d="M${x} ${y}L${x < 600 ? 760 : 440} 420H${x < 600 ? 100 : 1100}z" fill="#fff" opacity=".09"/>`;

export function scene(el) {
  const crowd = [];
  for (let r = 0; r < 4; r++) for (let i = 0; i < 74; i++) crowd.push(`<circle cx="${160 + i * 12 + (r % 2) * 6}" cy="${262 + r * 14}" r="4.5" fill="${['#c8102e', '#0a9a5d', '#fff', '#7fb8d9'][(i * 7 + r * 5) % 4]}"/>`);
  el.innerHTML = `<path d="M0 420V210Q180 120 340 210T700 190T1200 200V420z" fill="#175781"/>
  ${light(210, 110)}${light(990, 110)}
  <path d="M110 320L160 246H1040L1090 320z" fill="#0a2d49"/>${crowd.join('')}
  <path d="M150 248q440 -22 900 0v-8q-450 -26 -900 0z" fill="#fff"/>
  ${[[20, 1.2], [84, .9], [1120, 1], [1182, 1.25], [150, .7], [1058, .72]].map(([x, s]) => pine(x, 328, s, '#0d5a45')).join('')}
  <path d="M0 420V322Q300 300 600 318T1200 316V420z" fill="#fff"/>
  <path d="M600 318V420M480 316L420 420M720 317L780 420M360 314L240 420M840 317L960 420" stroke="#bfdcec" stroke-width="4"/>
  <g stroke="#ffd23f" stroke-width="7" fill="none" stroke-linecap="round"><path d="M600 318V282M560 226V282H640V226"/></g>`;
}

export function snowman(team, health) {
  const c = team ? '#0a9a5d' : '#c8102e', d = team ? '#07633d' : '#8c0a1f', s = .72 + .28 * health, sad = health < .35;
  const flip = team ? 'transform="translate(200 0) scale(-1 1)"' : '';
  return `<svg viewBox="0 0 200 220"><ellipse cx="100" cy="212" rx="${70 + 26 * (1 - health)}" ry="9" fill="#a9d2e8"/>
  <g class="body" style="transform:scale(${1.12 - .12 * health},${s})"><g ${flip}>
  <path d="M150 128l38 -34M178 103l-2 -16M180 101l15 -3M52 130l-36 20" stroke="#6b4327" stroke-width="6" stroke-linecap="round" fill="none"/>
  <circle cx="100" cy="164" r="50" fill="#fff"/><path d="M62 131a50 50 0 1 0 78 63a54 54 0 0 1 -78 -63z" fill="#d3e8f4"/>
  <circle cx="100" cy="94" r="37" fill="#fff"/>
  <path d="M59 96a41 41 0 0 1 82 -8q-3 -3 -16 -3q-22 0 -24 20q-1 16 -18 21q-24 -8 -24 -30z" fill="${c}"/><path d="M66 70q34 -30 68 0" stroke="#fff" stroke-width="6" fill="none"/><circle cx="82" cy="104" r="5" fill="${d}"/>
  <path d="M100 120h40M103 110h38M122 110v12" stroke="#5d7487" stroke-width="4" stroke-linecap="round"/>
  <circle cx="112" cy="95" r="4" fill="#0c2438"/><circle cx="130" cy="95" r="4" fill="#0c2438"/><path d="M121 99l32 6l-31 4z" fill="#f47b20"/>
  <path d="M${sad ? '106 86l11 -4M136 87l-10 -5' : '106 83l10 3M136 84l-10 2'}" stroke="#0c2438" stroke-width="3" stroke-linecap="round"/>
  <path d="M66 128q34 18 68 0v14q-34 17 -68 0z" fill="${c}"/><path d="M76 138l-8 42h18l5 -38z" fill="${d}"/><path d="M68 180v7M74 180v7M80 180v7M86 180v7" stroke="${d}" stroke-width="3"/>
  <circle cx="112" cy="160" r="4" fill="#0c2438"/><circle cx="114" cy="178" r="4" fill="#0c2438"/>
  </g></g></svg>`;
}

export const truck = `<svg viewBox="0 0 84 44"><path d="M22 10h22l10 12h8v14H14V22h8z" fill="#ffc814"/><path d="M27 14h14l7 9H27z" fill="#bfe3f5"/><path d="M62 8q12 14 14 30H62z" fill="#e5edf2" stroke="#0c2438" stroke-width="2"/><path d="M22 8q0 -5 6 -5h10q6 0 8 7z" fill="#fff"/><g fill="#0c2438"><circle cx="24" cy="37" r="7"/><circle cx="50" cy="37" r="7"/></g><g fill="#c9dbe6"><circle cx="24" cy="37" r="3"/><circle cx="50" cy="37" r="3"/></g><circle cx="74" cy="38" r="6" fill="#fff"/><circle cx="81" cy="40" r="4" fill="#fff"/></svg>`;

let storm = 0;
export const blizzard = () => { storm = performance.now() + 7000; };
export function snowfall(cv) {
  const g = cv.getContext('2d'); let W, H, fl;
  const size = () => { W = cv.width = cv.clientWidth; H = cv.height = cv.clientHeight; fl = Array.from({ length: Math.min(320, W * H / 4500) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 1.2 + Math.random() * 3, k: Math.random() * 6 })); };
  const draw = t => {
    const fast = t < storm; g.clearRect(0, 0, W, H); g.fillStyle = '#fff'; g.beginPath();
    for (const f of fl) {
      if (!calm) { f.y += f.r * (fast ? 1.6 : .38); f.x += fast ? 4 : Math.sin(t / 1400 + f.k) * .4; if (f.y > H) { f.y = -4; f.x = Math.random() * W; } if (f.x > W) f.x = 0; }
      const r = f.r * (fast ? 1.5 : 1); g.moveTo(f.x + r, f.y); g.arc(f.x, f.y, r, 0, 7);
    }
    g.fill(); if (!calm) requestAnimationFrame(draw);
  };
  size(); addEventListener('resize', () => { if (cv.clientWidth !== W || cv.clientHeight > H) { size(); if (calm) draw(0); } }); draw(0);
}

export function throwBall(from) {
  const ball = document.getElementById('ball'), w = ball.parentElement.clientWidth, a = from ? w * .8 : w * .18, b = from ? w * .15 : w * .82;
  if (calm) return;
  ball.animate([{ transform: `translate(${a}px,0)`, opacity: 1 }, { transform: `translate(${(a + b) / 2}px,-70px)`, opacity: 1 }, { transform: `translate(${b}px,10px)`, opacity: 1 }, { transform: `translate(${b}px,10px) scale(3)`, opacity: 0 }], { duration: 750, easing: 'linear' });
  document.getElementById('man' + (1 - from)).animate([{ transform: 'none' }, { transform: `rotate(${from ? -9 : 9}deg)` }, { transform: 'none' }], { duration: 420, delay: 540 });
}
