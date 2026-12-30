const box = document.querySelector('.carousel');
const slides = box.querySelectorAll('.slide');
const pause = box.querySelector('.pause');
let current = 0;
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;

function show(n) {
  slides[current].classList.remove('on');
  current = (n + slides.length) % slides.length;
  slides[current].classList.add('on');
}
function label() { pause.textContent = paused ? 'Play' : 'Pause'; }

box.querySelector('.prev').onclick = () => show(current - 1);
box.querySelector('.next').onclick = () => show(current + 1);
pause.onclick = () => { paused = !paused; label(); };
setInterval(() => {
  if (!paused && !box.matches(':hover') && !box.querySelector(':focus-visible')) show(current + 1);
}, 6000);
label();
