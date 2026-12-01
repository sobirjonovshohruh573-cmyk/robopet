// Scroll-reveal for sections and cards
const io = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('in'), (i % 4) * 90);
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Interactive balance demo: push the slider, the "motor" drives under the lean
const push = document.getElementById('push');
const stick = document.getElementById('stick');
const wheel = document.getElementById('demoWheel');
const tiltVal = document.getElementById('tiltVal');
const motorVal = document.getElementById('motorVal');
let rolled = 0;

push.addEventListener('input', () => {
  const tilt = Number(push.value);
  stick.style.transform = `rotate(${tilt}deg)`;
  tiltVal.textContent = `${tilt}°`;
  if (Math.abs(tilt) < 2) motorVal.textContent = 'hold';
  else motorVal.textContent = tilt > 0 ? 'forward ▶' : '◀ backward';
});

// Springs back to upright when released, like the real PID loop correcting
function release() {
  const start = Number(push.value);
  const t0 = performance.now();
  (function step(now) {
    const t = Math.min((now - t0) / 700, 1);
    const damped = start * Math.pow(1 - t, 2) * Math.cos(t * 6);
    push.value = damped;
    push.dispatchEvent(new Event('input'));
    if (t < 1) requestAnimationFrame(step);
    else { push.value = 0; push.dispatchEvent(new Event('input')); }
  })(t0);
}
push.addEventListener('change', release);
push.addEventListener('pointerup', release);

// Wheel rolls in the direction of the lean
setInterval(() => {
  const tilt = Number(push.value);
  if (Math.abs(tilt) < 2) return;
  rolled += tilt * 1.5;
  wheel.style.transform = `rotate(${rolled}deg)`;
}, 30);
