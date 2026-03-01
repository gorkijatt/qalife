const form = document.getElementById('register-form');
const messageDiv = document.getElementById('message');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('input-name').value.trim();
  const email = document.getElementById('input-email').value.trim();
  const password = document.getElementById('input-password').value.trim();

  if (!name || !email || !password) {
    showMessage('All fields are required', 'error');
    return;
  }

  try {
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();

    if (res.ok) {
      showMessage('Registration successful!', 'success');
      setTimeout(() => {
        window.location.href = '/login';
      }, 1500);
    } else {
      showMessage(data.message, 'error');
    }
  } catch {
    showMessage('Something went wrong', 'error');
  }
});

function showMessage(text, type) {
  messageDiv.textContent = text;
  messageDiv.className = type;
}
