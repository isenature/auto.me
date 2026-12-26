function showWindow(id) {
  document.getElementById(id).style.display = 'block';
  document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function hideWindow(id) {
  document.getElementById(id).style.display = 'none';
}

function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  document.getElementById('clock').textContent = h + ':' + m;
}
setInterval(updateClock, 1000 * 10);
updateClock();

document.getElementById('startBtn').addEventListener('click', function () {
  document.querySelectorAll('.window').forEach(function (w) {
    if (w.id) w.style.display = 'none';
  });
});

const form = document.getElementById('contactForm');
form.addEventListener('submit', async function (e) {
  e.preventDefault();
  const statusEl = document.getElementById('formStatus');
  const barEl = document.getElementById('contactStatus');
  statusEl.textContent = 'Sending...';
  barEl.textContent = 'Sending...';

  const payload = {
    name: document.getElementById('name').value,
    phone: document.getElementById('phone').value,
    message: document.getElementById('message').value
  };

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data.ok) {
      statusEl.textContent = 'Message sent.';
      barEl.textContent = 'Message sent - thank you.';
      form.reset();
    } else {
      statusEl.textContent = 'Error: ' + (data.error || 'failed');
      barEl.textContent = 'Error sending message.';
    }
  } catch (err) {
    statusEl.textContent = 'Network error.';
    barEl.textContent = 'Network error.';
  }
});
