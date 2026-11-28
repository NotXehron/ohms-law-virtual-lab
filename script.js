const voltage = document.getElementById('voltage');
const resistance = document.getElementById('resistance');
const voltageOut = document.getElementById('voltageOut');
const resistanceOut = document.getElementById('resistanceOut');
const currentOut = document.getElementById('currentOut');

function updateLab() {
  const v = Number(voltage.value);
  const r = Number(resistance.value);
  const i = v / r;

  voltageOut.textContent = `${v} V`;
  resistanceOut.textContent = `${r} Ω`;
  currentOut.textContent = i.toFixed(2);

  document.getElementById('readV').textContent = `${v} V`;
  document.getElementById('readR').textContent = `${r} Ω`;
  document.getElementById('readI').textContent = `${i.toFixed(2)} A`;
  document.getElementById('flowLabel').textContent = `Current: ${i.toFixed(2)} A`;
  document.getElementById('calculationText').textContent =
    `I = V ÷ R = ${v} ÷ ${r} = ${i.toFixed(2)} A`;

  const arrow = document.getElementById('flowArrow');
  const status = document.getElementById('circuitStatus');
  arrow.style.opacity = v === 0 ? '0.12' : String(Math.min(1, 0.25 + i / 5));
  status.textContent = v === 0 ? 'NO CURRENT FLOW' : 'CIRCUIT CLOSED';
  status.setAttribute('fill', v === 0 ? '#f6c76b' : '#43d9b0');
}

voltage.addEventListener('input', updateLab);
resistance.addEventListener('input', updateLab);

document.getElementById('resetBtn').addEventListener('click', () => {
  voltage.value = 12;
  resistance.value = 6;
  updateLab();
});

const quizButtons = [...document.querySelectorAll('#quizOptions button')];
quizButtons.forEach(button => {
  button.addEventListener('click', () => {
    quizButtons.forEach(b => {
      b.disabled = true;
      if (b.dataset.answer === 'b') b.classList.add('correct');
    });
    const feedback = document.getElementById('quizFeedback');
    if (button.dataset.answer === 'b') {
      feedback.textContent = 'Correct! Doubling resistance halves the current: 12 V ÷ 12 Ω = 1 A.';
    } else {
      button.classList.add('wrong');
      feedback.textContent = 'Not quite. Current is inversely proportional to resistance when voltage stays constant. The answer is: it becomes half.';
    }
  });
});

updateLab();
