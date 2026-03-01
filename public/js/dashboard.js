const token = localStorage.getItem('token');
const userName = localStorage.getItem('userName');

// Protect dashboard - redirect if not logged in
if (!token) {
  window.location.href = '/login';
}

// Set welcome message
document.getElementById('welcome-message').textContent = `Hello, ${userName}!`;

// Contact form
const contactForm = document.getElementById('contact-form');
const messageDiv = document.getElementById('message');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('contact-name').value.trim();
  const email = document.getElementById('contact-email').value.trim();
  const message = document.getElementById('contact-message').value.trim();

  if (!name || !email || !message) {
    showMessage('All fields are required', 'error');
    return;
  }

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ name, email, message })
    });

    const data = await res.json();

    if (res.ok) {
      showMessage('Message sent!', 'success');
      contactForm.reset();
    } else {
      showMessage(data.message, 'error');
    }
  } catch {
    showMessage('Something went wrong', 'error');
  }
});

// Logout
document.getElementById('btn-logout').addEventListener('click', async () => {
  try {
    await fetch('/api/logout', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  } catch {
    // Logout even if API fails
  }

  localStorage.removeItem('token');
  localStorage.removeItem('userName');
  localStorage.setItem('loggedOut', 'true');
  window.location.href = '/login';
});

function showMessage(text, type) {
  messageDiv.textContent = text;
  messageDiv.className = type;
}
