// auth.js — shared authentication helpers

const MIN_PASSWORD_LENGTH = 6;

// ── Utility helpers ────────────────────────────────────────────────────────

function showAlert(el, message, type = 'error') {
  el.textContent = message;
  el.className = `alert alert-${type} show`;
}

function hideAlert(el) {
  el.className = 'alert';
}

function setLoading(btn, loading) {
  if (loading) {
    btn.disabled = true;
    btn.classList.add('loading');
  } else {
    btn.disabled = false;
    btn.classList.remove('loading');
  }
}

// ── Login form ─────────────────────────────────────────────────────────────

const loginForm = document.getElementById('login-form');
if (loginForm) {
  // Redirect to dashboard if already logged in
  (async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) window.location.href = 'dashboard.html';
  })();

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const alertEl = document.getElementById('alert');
    const btn     = document.getElementById('login-btn');
    const email   = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    hideAlert(alertEl);
    setLoading(btn, true);

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      showAlert(alertEl, error.message);
    } else {
      window.location.href = 'dashboard.html';
    }

    setLoading(btn, false);
  });
}

// ── Register form ──────────────────────────────────────────────────────────

const registerForm = document.getElementById('register-form');
if (registerForm) {
  // Redirect to dashboard if already logged in
  (async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) window.location.href = 'dashboard.html';
  })();

  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const alertEl        = document.getElementById('alert');
    const btn            = document.getElementById('register-btn');
    const email          = document.getElementById('email').value.trim();
    const password       = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    hideAlert(alertEl);

    if (password !== confirmPassword) {
      showAlert(alertEl, 'Passwords do not match.');
      return;
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
      showAlert(alertEl, `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }

    setLoading(btn, true);

    const { error } = await supabase.auth.signUp({ email, password });

    if (error) {
      showAlert(alertEl, error.message);
    } else {
      showAlert(
        alertEl,
        'Account created! Check your email to confirm your address, then log in.',
        'success'
      );
      registerForm.reset();
    }

    setLoading(btn, false);
  });
}
