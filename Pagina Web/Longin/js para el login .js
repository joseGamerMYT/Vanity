document.addEventListener('DOMContentLoaded', function() {
    const passwordInput = document.getElementById('password');
    const passwordToggle = document.getElementById('passwordToggle');
    const loginForm = document.getElementById('loginForm');

    if (passwordToggle) { // Asegurarse de que el elemento existe
        passwordToggle.addEventListener('click', function() {
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                passwordToggle.textContent = '👁️‍🗨️';
            } else {
                passwordInput.type = 'password';
                passwordToggle.textContent = '👁️';
            }
        });
    }

    if (loginForm) { // Asegurarse de que el elemento existe
        loginForm.addEventListener('submit', function(event) {
            // Aquí puedes agregar la lógica de validación y envío del formulario
            console.log('Formulario enviado');
            // event.preventDefault() // Descomentar si deseas prevenir el envío normal del formulario
        });
    }
});