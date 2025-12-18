document.addEventListener('DOMContentLoaded', function () {
    let form = document.getElementById('signupForm');
    if (!form) return;

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        if (!form.reportValidity()) {
            return;
        }

        let email = document.getElementById('email').value.trim();
        let password = document.getElementById('password').value.trim();

        if (password.length < 6) {
            alert('Password must be at least 6 characters');
            return;
        }

        window.location.href = 'dashboard.html';
    });
});