document.addEventListener('DOMContentLoaded', () => {
    const heading = document.getElementById('greeting');
    const raw = localStorage.getItem('registeredUser');
    const name = raw ? JSON.parse(raw).name : 'Guest';
    heading.textContent = `HEY! ${name.toUpperCase()}`;

    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('loginEmail');
        localStorage.removeItem('registeredUser');
        window.location.href = 'login.html';
    });
});
