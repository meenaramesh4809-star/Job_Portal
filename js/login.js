// Show / Hide Password
const toggle = document.querySelector('.togglePassword');
const password = document.querySelector('#password');

if (toggle && password) {
    toggle.addEventListener('click', () => {
        const isPassword = password.type === 'password';
        password.type = isPassword ? 'text' : 'password';
        toggle.classList.toggle('fa-eye');
        toggle.classList.toggle('fa-eye-slash');
    });
}

// Login Validation
const form = document.querySelector('#loginForm');

if (form) {
    form.addEventListener('submit', (e) => {
        if (!form.reportValidity()) {
            return;
        }

        e.preventDefault();
        window.location.href = 'dashboard.html';
    });
}
