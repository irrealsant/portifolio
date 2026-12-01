const $ = s => document.querySelector(s);
const root = document.documentElement;
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Tema claro/escuro (lembra a escolha)
let tema;
try { tema = localStorage.getItem('tema'); } catch (e) {}
tema = tema || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
root.dataset.tema = tema;
$('#theme').onclick = () => {
  tema = tema === 'dark' ? 'light' : 'dark';
  root.dataset.tema = tema;
  try { localStorage.setItem('tema', tema); } catch (e) {}
};

// Menu no celular
const nav = $('#nav'), btnMenu = $('#menu');
btnMenu.onclick = () => btnMenu.setAttribute('aria-expanded', nav.classList.toggle('open'));
nav.onclick = e => {
  if (e.target.matches('a')) {
    nav.classList.remove('open');
    btnMenu.setAttribute('aria-expanded', 'false');
  }
};

// Efeito de digitação
const papeis = ['Técnico em Informática', 'Apaixonado por eletrônica e IoT', 'Futuro engenheiro eletricista'];
const alvo = $('#typed');
if (reduz) {
  alvo.textContent = papeis[0];
} else {
  let r = 0, c = 0, apagando = false;
  (function digitar() {
    const p = papeis[r];
    c += apagando ? -1 : 1;
    alvo.textContent = p.slice(0, c);
    let espera = apagando ? 35 : 70;
    if (!apagando && c === p.length) { apagando = true; espera = 1600; }
    else if (apagando && c === 0) { apagando = false; r = (r + 1) % papeis.length; espera = 300; }
    setTimeout(digitar, espera);
  })();
}

// Contadores
document.querySelectorAll('[data-count]').forEach(n => {
  const fim = +n.dataset.count;
  if (reduz) return;
  const t0 = performance.now();
  (function passo(agora) {
    const p = Math.min((agora - t0) / 1000, 1);
    n.textContent = Math.round(fim * p);
    if (p < 1) requestAnimationFrame(passo);
  })(t0);
});

// Easter egg: Konami code no teclado ou 5 cliques no logo
function sol() {
  if ($('.toast')) return;
  document.body.classList.add('sol');
  const m = document.createElement('div');
  m.className = 'toast';
  m.setAttribute('role', 'status');
  m.textContent = '☀️ Modo SOLARBOT ativado. Sic parvis magna!';
  document.body.append(m);
  setTimeout(() => { m.remove(); document.body.classList.remove('sol'); }, 3000);
}
const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let pos = 0;
addEventListener('keydown', e => {
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  pos = k === konami[pos] ? pos + 1 : (k === konami[0] ? 1 : 0);
  if (pos === konami.length) { pos = 0; sol(); }
});
let cliques = 0;
$('.logo').addEventListener('click', () => { if (++cliques === 5) { cliques = 0; sol(); } });
