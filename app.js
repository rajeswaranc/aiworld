const targetDate = new Date('2026-09-18T09:00:00+05:30');
const countdownEl = document.getElementById('countdown');

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) {
    countdownEl.textContent = 'The summit is live now!';
    return;
  }

  const day = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hour = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minute = Math.floor((diff / (1000 * 60)) % 60);

  countdownEl.textContent = `${day} days, ${hour} hours, ${minute} minutes until kickoff`;
}

setInterval(updateCountdown, 60000);
updateCountdown();

const tabs = document.querySelectorAll('.tab');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });

    document.querySelectorAll('.schedule').forEach((panel) => {
      panel.classList.add('hidden');
    });

    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    document.getElementById(tab.dataset.day).classList.remove('hidden');
  });
});

const themeToggle = document.getElementById('themeToggle');

if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
  document.body.classList.add('dark');
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

const form = document.getElementById('registrationForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    formMessage.textContent = 'Please complete all fields before submitting.';
    formMessage.style.color = '#cf3f12';
    return;
  }

  const name = form.elements.name.value.trim();
  formMessage.textContent = `Thanks, ${name}! Your registration has been received.`;
  formMessage.style.color = '#128052';
  form.reset();
});
