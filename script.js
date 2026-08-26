const titles = ['Выберите формат', 'Выберите время', 'Ваши контакты'];
const form = document.querySelector('#bookingForm');
const steps = [...document.querySelectorAll('.form-step')];
const progress = [...document.querySelectorAll('.progress i')];
const next = document.querySelector('#next');
const back = document.querySelector('#back');
let step = 1, time = '10:00';
document.querySelector('#date').min = new Date().toISOString().slice(0, 10);
document.querySelectorAll('.choice').forEach(el => el.addEventListener('click', () => {
  document.querySelectorAll('.choice').forEach(x => x.classList.remove('selected'));
  el.classList.add('selected');
  step = 2;
  render();
}));
document.querySelectorAll('.time').forEach(el => el.addEventListener('click', () => {
  document.querySelectorAll('.time').forEach(x => x.classList.remove('selected')); el.classList.add('selected'); time = el.textContent;
}));
function render() {
  steps.forEach(s => s.classList.toggle('active', +s.dataset.step === step));
  progress.forEach((p, i) => p.style.background = i < step ? 'var(--green)' : '');
  document.querySelector('#stepNumber').textContent = step;
  document.querySelector('#formTitle').textContent = titles[step - 1];
  back.style.visibility = step === 1 ? 'hidden' : 'visible';
  next.innerHTML = step === 3 ? 'Записаться <span>✓</span>' : 'Продолжить <span>→</span>';
}
back.addEventListener('click', () => { step--; render(); });
form.addEventListener('submit', e => {
  e.preventDefault();
  const current = steps[step - 1];
  if (!current.querySelectorAll('input:invalid').length) {
    if (step < 3) { step++; render(); return; }
    const date = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long' }).format(new Date(document.querySelector('#date').value));
    document.querySelector('#successText').textContent = `${document.querySelector('#name').value}, ждём вас ${date} в ${time}. Подтверждение отправим на ваш телефон.`;
    form.hidden = true; document.querySelector('.booking-top').hidden = true; document.querySelector('#success').hidden = false;
  }
});
document.querySelector('#restart').addEventListener('click', () => { form.reset(); step = 1; form.hidden = false; document.querySelector('.booking-top').hidden = false; document.querySelector('#success').hidden = true; render(); });
