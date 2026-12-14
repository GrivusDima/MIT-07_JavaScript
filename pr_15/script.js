let form = document.querySelector('#register-form');
let username = document.querySelector('#username');
let email = document.querySelector('#email');
let password = document.querySelector('#password');
let confirmPassword = document.querySelector('#confirm-password');
let terms = document.querySelector('#terms');
let result = document.querySelector('#result');

function showError(input, errorId, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    document.querySelector(errorId).textContent = message;
    return false;
}

function showSuccess(input, errorId, message) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    document.querySelector(errorId).textContent = '';
    return true;
}
// showError(username, 'Username-error', 'text');
function validateUsername() {
    if (username.value.trim().length < 2) {
        return showError(username, '#username-error', 'введіть мінімум 2 символи');
    }
    return showSuccess(username, '#username-error')
}

function validateEmail() {
    if (email.value.trim() === '' || !email.checkValidity()) {
        return showError(email, '#email-error', 'Введіть правильну пошту');
    }
    return showSuccess(email, '#email-error')
}

function validatePassword() {
    if (password.value.trim().length < 8) {
        return showError(password, '#password-error', 'Пароль мінімум 8 символів')
    }
    return showSuccess(password, '#password-error')
}

function validateConfirmPassword() {
    if (confirmPassword.value === '' || confirmPassword.value !== password.value) {
        return showError(confirmPassword, '#confirm-error', 'Паролі не збігаються');
    }
    return showSuccess(confirmPassword, '#confirm-error');
}

function validateTerms() {
    if (!terms.checked) {
        return showError(terms, '#terms-error', 'Потрібно погодитися з умовами');
    }
    return showSuccess(terms, '#terms-error');
}

form.addEventListener('submit', function(event) {
    event.preventDefault();
    result.textContent = '';

    let nameOK = validateUsername();
    let emailOK = validateEmail();
    let passwordOK = validatePassword();
    let confirmOK = validateConfirmPassword();
    let termsOK = validateTerms();

    if (nameOK && emailOK && passwordOK && confirmOK && termsOK) {
        result.textContent = `Акаунт для ${username.value.trim()} успішно створено!`;
    } else {
        let firstInvalid = form.querySelector('.invalid');
        if (firstInvalid) {
            firstInvalid.focus();
        }
    }
});

username.addEventListener('input', function() {
    result.textContent = '';
    validateUsername();
});

email.addEventListener('input', function() {
    result.textContent = '';
    validateEmail();
});

password.addEventListener('input', function() {
    result.textContent = '';
    validatePassword();
    if (confirmPassword.value !== '' || confirmPassword.classList.contains('invalid')) {
        validateConfirmPassword();
    }
});

confirmPassword.addEventListener('input', function() {
    result.textContent = '';
    validateConfirmPassword();
});

terms.addEventListener('change', function() {
    result.textContent = '';
    validateTerms();
});

let togglePassword = document.querySelector('#toggle-password');
togglePassword.addEventListener('click', function() {
    if (password.type === 'password') {
        password.type = 'text';
    } else {
        password.type = 'password';
    }
});

let strengthBar = document.querySelector('#strength-bar');
let strengthText = document.querySelector('#strength-text');

function updateStrength() {
    let value = password.value;
    let hasDigit = false;
    for (let char of value) {
        if ('0123456789'.includes(char)) {
            hasDigit = true;
        }
    }
    if (value.length === 0) {
        strengthBar.style.width = '0%';
        strengthText.textContent = 'Надійність пароля';
    } else if (value.length >= 12 && hasDigit) {
        strengthBar.style.width = '100%';
        strengthText.textContent = 'Надійний пароль';
        strengthBar.style.backgroundColor = '#34d399';
    } else if (value.length >= 8 && hasDigit) {
        strengthBar.style.width = '66%';
        strengthText.textContent = 'Середній пароль';
        strengthBar.style.backgroundColor = '#f59e0b';
    } else {
        strengthBar.style.width = '33%';
        strengthText.textContent = 'Слабкий пароль';
        strengthBar.style.backgroundColor = '#f43f5e';
    }
}

password.addEventListener('input', updateStrength);
