$(document).ready(() => {

  // Home page search form submit
  $('#homeSearch').submit(e => {
    e.preventDefault();
    const from = $('#from').val().trim();
    const to = $('#to').val().trim();
    const date = $('#date').val();
    if (!from || !to || !date) return alert('Please fill in all fields');
    window.location.href = `search.html?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${encodeURIComponent(date)}`;
  });

  // Register page: password strength
  if ($('#registerForm').length) {
    $('#password').on('input', function() {
      const password = $(this).val();
      const strength = $('#passwordStrength');
      if (!password) strength.css({ width: '0%', backgroundColor: 'transparent' });
      else if (password.length < 6) strength.css({ width: '33%', backgroundColor: '#dc3545' });
      else if (password.length < 10) strength.css({ width: '66%', backgroundColor: '#ffc107' });
      else strength.css({ width: '100%', backgroundColor: '#28a745' });
    });

    $('#registerForm').submit(function(e) {
      e.preventDefault();
      const name = $('#name').val().trim();
      const email = $('#email').val().trim();
      const password = $('#password').val();
      const confirmPassword = $('#confirmPassword').val();
      const registerBtn = $('#registerBtn');

      if (!name || !email || !password || !confirmPassword) return showAlert('Please fill in all fields');
      if (password.length < 6) return showAlert('Password must be at least 6 characters');
      if (password !== confirmPassword) return showAlert('Passwords do not match');

      registerBtn.prop('disabled', true).html('<span class="spinner-border spinner-border-sm"></span> Creating account...');

      fetch('/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      }).then(res => res.json())
        .then(data => {
          if (data.success) { showAlert(data.message, 'success'); setTimeout(() => window.location.href = 'login.html', 1500); }
          else { showAlert(data.error || 'Registration failed'); registerBtn.prop('disabled', false).html('<i class="fas fa-user-plus"></i> Create Account'); }
        })
        .catch(() => { showAlert('An error occurred'); registerBtn.prop('disabled', false).html('<i class="fas fa-user-plus"></i> Create Account'); });
    });
  }

  // Login page
  if ($('#loginForm').length) {
    $('#loginForm').submit(e => {
      e.preventDefault();
      const email = $('#email').val().trim();
      const password = $('#password').val();
      const loginBtn = $('#loginBtn');
      if (!email || !password) return showAlert('Please fill in all fields');

      loginBtn.prop('disabled', true).html('<span class="spinner-border spinner-border-sm"></span> Logging in...');
      fetch('/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      }).then(res => res.json())
        .then(data => {
          if (data.success) { showAlert(data.message, 'success'); setTimeout(() => window.location.href = 'dashboard.html', 1000); }
          else { showAlert(data.error || 'Login failed'); loginBtn.prop('disabled', false).html('<i class="fas fa-sign-in-alt"></i> Login'); }
        })
        .catch(() => { showAlert('An error occurred'); loginBtn.prop('disabled', false).html('<i class="fas fa-sign-in-alt"></i> Login'); });
    });
  }

  // Show alert function
  function showAlert(message, type = 'danger') {
    $('#alert-container').html(`
      <div class="alert alert-${type} alert-dismissible fade show" role="alert">
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      </div>
    `);
    setTimeout(() => $('.alert').fadeOut(), 5000);
  }

  // Auth check for nav
  function checkAuth() {
    fetch('/auth/status').then(res => res.json())
      .then(data => {
        if (data.authenticated) $('#loginLink, #registerLink').hide(), $('#logoutLink, #dashboardLink').show();
        else $('#loginLink, #registerLink').show(), $('#logoutLink, #dashboardLink').hide();
      });
  }
  checkAuth();

  // Logout
  window.logout = () => {
    if (confirm('Are you sure you want to logout?')) fetch('/logout', { method: 'POST' }).finally(() => window.location.href = 'index.html');
  };

});
