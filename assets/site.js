// La semaine de l'accueil : toucher un bloc le remplit, et le logo sert de jauge, comme dans l'app.
const lanes = [...document.querySelectorAll('.lane')];
const wheel = document.querySelector('.brand .wheel');

function gauge() {
  let full = true;
  for (const lane of lanes) {
    const blocks = [...lane.querySelectorAll('.block')];
    const done = blocks.filter((b) => b.getAttribute('aria-pressed') === 'true').reduce((n, b) => n + Number(b.dataset.min), 0);
    const level = done / blocks.reduce((n, b) => n + Number(b.dataset.min), 0);
    document.querySelector(`.brand [data-lane="${lane.dataset.lane}"]`).style.transform = `scaleY(${level})`;
    if (level < 1) full = false;
  }
  return full;
}

let turns = 0;
for (const b of document.querySelectorAll('.block')) {
  b.addEventListener('click', () => {
    b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
    if (gauge()) wheel.style.transform = `rotate(${(turns += 1) * 720}deg)`;
  });
}
if (lanes.length) gauge();
