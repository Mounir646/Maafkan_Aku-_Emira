const rain = document.getElementById('rain'), items = ['🌸', '🌷', '💮', '💗', '🩷', '🌺'];
function drop() {
  const s = document.createElement('span'); s.className = 'fall'; s.textContent = items[Math.floor(Math.random() * items.length)];
  s.style.left = Math.random() * 100 + 'vw'; s.style.fontSize = (34 + Math.random() * 70) + 'px'; s.style.opacity = .55 + Math.random() * .45;
  s.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg'); const d = 5 + Math.random() * 7; s.style.animationDuration = d + 's'; rain.appendChild(s); setTimeout(() => s.remove(), d * 1000 + 200);
}
setInterval(drop, 220); for (let i = 0; i < 14; i++)setTimeout(drop, i * 120);
const fl = ['🌸', '🌺', '🌷', '💮', '🏵️', '🩷'];
for (let i = 0; i < 20; i++) { const b = document.createElement('span'); b.className = 'bl'; b.textContent = fl[i % fl.length]; b.style.left = (Math.random() * 95 - 3) + 'vw'; b.style.top = (Math.random() * 95 - 3) + 'vh'; b.style.fontSize = (90 + Math.random() * 120) + 'px'; b.style.animationDelay = (-Math.random() * 8) + 's'; b.style.animationDuration = (6 + Math.random() * 6) + 's'; rain.appendChild(b); }

const $ = id => document.getElementById(id);
const COL = ['#ffb3d1', '#ff9cc4', '#ffc9a8', '#e6c3ff', '#ffe08a', '#b9e6ff'], ACC = ['🎀', '🎩', '🌷', '👑', '🌸', '🕶️'];
const MSG = [
  ['Emira, aku Mounir. Aku minta maaf dari lubuk hati yang paling dalam. 🌸'],
  ['Kemarin aku marah dan kehilangan kendali.', 'Aku tahu itu salah, dan aku tidak mau mencari-cari alasan.'],
  ['Saat sedang marah, aku jadi tidak peduli pada perasaan orang lain. Itu buruk sekali. 😔'],
  ['Kata-kata kemarin bukan berasal dari hatiku. 💗', 'Kamu sangat berharga bagiku.'],
  ['Waktu kamu menangis, aku tidak sanggup melihatnya. 🥺', 'Aku menyesal sekali sudah membuatmu sedih.'],
  ['Aku berjanji belajar mengendalikan amarahku. 🌷', 'Maukah kamu memaafkan aku? 💕']];
let first, lock, matched, moves, turn, queue;
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; }
function setTurn() { $('turn').textContent = turn ? 'Giliran Emira 🎀' : 'Giliran Mounir 🐱'; }
function build() {
  first = null; lock = false; matched = 0; moves = 0; turn = 0; queue = []; $('pairs').textContent = '💗 0 / 6'; $('moves').textContent = 'Langkah: 0'; setTurn();
  $('toast').style.display = 'none'; $('ovMsg').classList.remove('show'); $('ovWin').classList.remove('show');
  const g = $('grid'); g.innerHTML = '';
  shuffle([0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5]).forEach(v => {
    const k = document.createElement('button'); k.className = 'k'; k.dataset.v = v;
    k.innerHTML = '<div class="in"><div class="b">💗</div><div class="f"><svg viewBox="0 0 200 170" style="color:' + COL[v] + '"><use href="#cat"/></svg><span>' + ACC[v] + '</span></div></div>';
    k.onclick = () => flip(k); g.appendChild(k);
  });
}
function flip(k) {
  if (lock || k.classList.contains('on')) return; k.classList.add('on');
  if (!first) { first = k; return; }
  lock = true; moves++; $('moves').textContent = 'Langkah: ' + moves; const a = first; first = null;
  if (a.dataset.v === k.dataset.v) {
    setTimeout(() => {
      a.classList.add('ok'); k.classList.add('ok'); matched++; $('pairs').textContent = '💗 ' + matched + ' / 6';
      queue.push(matched - 1); for (let i = 0; i < 8; i++)setTimeout(drop, i * 50); $('toast').style.display = 'block'; turn ^= 1; setTurn(); lock = false;
    }, 600);
  }
  else setTimeout(() => { a.classList.remove('on'); k.classList.remove('on'); turn ^= 1; setTurn(); lock = false; }, 1000);
}
$('toast').onclick = () => { $('toast').style.display = 'none'; openMsg(queue[0]); };
function openMsg(i) {
  lock = true; const ch = $('chat'), cb = $('closeMsg'), b = MSG[i]; ch.innerHTML = ''; cb.style.display = 'none'; $('ovMsg').classList.add('show');
  b.forEach((t, j) => setTimeout(() => { const d = document.createElement('div'); d.className = 'bub'; d.textContent = t; ch.appendChild(d); if (j === b.length - 1) cb.style.display = 'block'; }, 500 + j * 1700));
}
$('closeMsg').onclick = () => {
  $('ovMsg').classList.remove('show'); lock = false; queue.shift();
  if (queue.length) $('toast').style.display = 'block';
  else if (matched === 6) { $('ovWin').classList.add('show'); for (let i = 0; i < 40; i++)setTimeout(drop, i * 40); }
};
$('forgive').onclick = () => { $('thanks').style.display = 'block'; $('ovWin').classList.remove('show'); for (let i = 0; i < 60; i++)setTimeout(drop, i * 35); $('thanks').scrollIntoView({ behavior: 'smooth' }); };
$('start').onclick = () => { $('game').style.display = 'block'; $('start').style.display = 'none'; build(); $('game').scrollIntoView({ behavior: 'smooth' }); };

const audio = new Audio('music.mp3');
audio.loop = true;
audio.volume = 0.6;
let playing = false;

$('music').onclick = () => {
  if (playing) {
    audio.pause();
    playing = false;
    $('music').textContent = '🎵 Musik';
  } else {
    audio.play()
      .then(() => {
        playing = true;
        $('music').textContent = '🔇 Berhenti';
      })
      .catch(e => console.error(e));
  }
};