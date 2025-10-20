document.addEventListener('DOMContentLoaded', function () {
    const passwordInput = document.getElementById('password');
    const passwordToggle = document.getElementById('passwordToggle');

    passwordToggle.addEventListener('click', function () {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.querySelector('i').classList.toggle('fa-eye');
        this.querySelector('i').classList.toggle('fa-eye-slash');
    });

    const form = document.querySelector('.login-form');
    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const formData = new FormData(form);
        fetch('/api/register', {
            method: 'POST',
            body: formData
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Error en la respuesta del servidor: ' + response.status);
            }
            return response.json();
        })
        .then(data => {
            if (data.success) {
                console.log('Registro exitoso:', data.message);
                // Redirigir al usuario a la página de inicio de sesión o a otra página
                window.location.href = 'login.html';
            } else {
                console.error('Error en el registro:', data.message);
                // Mostrar un mensaje de error al usuario (por ejemplo, en un div con id="error-message")
                const errorMessageDiv = document.createElement('div');
                errorMessageDiv.textContent = data.message;
                errorMessageDiv.style.color = 'red';
                form.appendChild(errorMessageDiv);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            // Mostrar un mensaje de error al usuario (por ejemplo, en un div con id="error-message")
            const errorMessageDiv = document.createElement('div');
            errorMessageDiv.textContent = 'Ocurrió un error inesperado. Por favor, inténtalo de nuevo.';
            errorMessageDiv.style.color = 'red';
            form.appendChild(errorMessageDiv);
        });
    });
});