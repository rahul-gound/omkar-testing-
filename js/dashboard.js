// dashboard.js — protects the dashboard and loads user data

(async () => {
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    window.location.href = 'index.html';
    return;
  }

  const user = session.user;

  // Populate user badge
  const email = user.email || '';
  const initial = email.charAt(0).toUpperCase();
  document.getElementById('user-avatar').textContent = initial;
  document.getElementById('user-email-badge').textContent = email;

  // Populate welcome banner
  document.getElementById('welcome-name').textContent = email;

  // Populate profile section
  document.getElementById('profile-email').textContent    = email;
  document.getElementById('profile-id').textContent       = user.id;
  document.getElementById('profile-created').textContent  =
    user.created_at ? new Date(user.created_at).toLocaleString() : '—';
  document.getElementById('profile-provider').textContent =
    user.app_metadata?.provider || 'email';

  // Sign-out button
  document.getElementById('signout-btn').addEventListener('click', async () => {
    await supabase.auth.signOut();
    window.location.href = 'index.html';
  });
})();
