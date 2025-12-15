const registerForm = document.getElementById('register-form');
const errorMessage = document.getElementById('error-message');
const successMessage = document.getElementById('success-message');

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const terms = document.getElementById('terms').checked;

    errorMessage.classList.remove('show');
    successMessage.classList.remove('show');

    if (password !== confirmPassword) {
        errorMessage.textContent = 'As senhas não coincidem';
        errorMessage.classList.add('show');
        return;
    }

    if (password.length < 6) {
        errorMessage.textContent = 'A senha deve ter no mínimo 6 caracteres';
        errorMessage.classList.add('show');
        return;
    }

    if (!terms) {
        errorMessage.textContent = 'Você deve aceitar os termos de uso';
        errorMessage.classList.add('show');
        return;
    }

    const button = registerForm.querySelector('button');
    const originalText = button.textContent;
    button.textContent = 'Cadastrando...';
    button.disabled = true;

    setTimeout(() => {
        console.log('Cadastro realizado:', { name, email, password });

        successMessage.classList.add('show');
        registerForm.reset();

        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);

        button.textContent = originalText;
        button.disabled = false;
    }, 1000);
});

const inputs = document.querySelectorAll('input');
inputs.forEach(input => {
    input.addEventListener('focus', () => {
        errorMessage.classList.remove('show');
    });
});

const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirm-password');

confirmPasswordInput.addEventListener('input', () => {
    if (confirmPasswordInput.value && passwordInput.value !== confirmPasswordInput.value) {
        confirmPasswordInput.style.borderColor = 'rgba(220, 38, 38, 0.5)';
    } else {
        confirmPasswordInput.style.borderColor = 'rgba(138, 43, 226, 0.3)';
    }
});
