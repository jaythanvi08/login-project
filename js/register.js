document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registerForm');
    const error = document.getElementById('registerError');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const dob = document.getElementById('dob').value;
        const mobile = document.getElementById('mobile').value.trim();
        const address = document.getElementById('address').value.trim();

        if (!name || !dob || !mobile || !address) {
            error.textContent = 'Please fill in all fields.';
            return;
        }

        if (!/^\d{10}$/.test(mobile)) {
            error.textContent = 'Please enter a valid 10-digit mobile number.';
            return;
        }

        error.textContent = '';
        localStorage.setItem('registeredUser', JSON.stringify({ name, dob, mobile, address }));
        window.location.href = 'login3.html';
    });
});
