document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    const error = document.getElementById('loginError');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        if (!email || !password) {
            error.textContent = 'Please enter both email and password.';
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            error.textContent = 'Please enter a valid email address.';
            return;
        }

        error.textContent = '';
        localStorage.setItem('loginEmail', email);
        window.location.href = 'login2.html';
    });

    const toggleButton = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const eyeIcon = toggleButton.querySelector('.icon-eye');
    const eyeOffIcon = toggleButton.querySelector('.icon-eye-off');

    toggleButton.addEventListener('click', () => {
        const isVisible = passwordInput.type === 'text';

        passwordInput.type = isVisible ? 'password' : 'text';
        eyeIcon.hidden = !isVisible;
        eyeOffIcon.hidden = isVisible;
        toggleButton.setAttribute('aria-label', isVisible ? 'Show password' : 'Hide password');
        toggleButton.setAttribute('aria-pressed', String(!isVisible));
    });
});
