const form = document.getElementById('login-form');
const messageDiv = document.getElementById('message');

// Show logout message if redirected from logout
if (localStorage.getItem('loggedOut')) {
  showMessage('Logged out successfully', 'success');
  localStorage.removeItem('loggedOut');
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = document.getElementById('input-email').value.trim();
  const password = document.getElementById('input-password').value.trim();

  if (!email || !password) {
    showMessage('All fields are required', 'error');
    return;
  }

  try {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('userName', data.name);
      showMessage('Login successful!', 'success');
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 1000);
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
