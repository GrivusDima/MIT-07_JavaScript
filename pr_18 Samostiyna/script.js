let form = document.querySelector('#register-form');
let username = document.querySelector('#username');
let email = document.querySelector('#email');
let airship = document.querySelector('#airship');
let code = document.querySelector('#code');
let terms = document.querySelector('#terms');
let result = document.querySelector('#result');

let expectedCode = 'AK03';

function showError(input, errorId, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    document.querySelector(errorId).textContent = message;
    return false;
}

function showSuccess(input, errorId) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    document.querySelector(errorId).textContent = '';
    return true;
}

function clearResult() {
    result.textContent = '';
    result.classList.remove('success');
    result.classList.remove('fail');
}

function validateUsername() {
    if (username.value.trim().length < 3) {
        return showError(username, '#username-error', "Ім'я має містити щонайменше 3 символи");
    }
    return showSuccess(username, '#username-error');
}

function validateEmail() {
    let value = email.value.trim();
    let atIndex = value.indexOf('@');
    let dotIndex = value.indexOf('.', atIndex);

    if (atIndex === -1 || dotIndex === -1) {
        return showError(email, '#email-error', 'Пошта має містити символ @ і крапку після нього');
    }
    return showSuccess(email, '#email-error');
}

function validateAirship() {
    if (airship.value.trim().length < 3) {
        return showError(airship, '#airship-error', 'Без назви дирижабль не злетить! Мінімум 3 символи');
    }
    return showSuccess(airship, '#airship-error');
}

function validateCode() {
    let value = code.value.trim();

    if (value.length !== 4) {
        return showError(code, '#code-error', 'Код заявки має складатися рівно з 4 символів');
    }
    if (value !== expectedCode) {
        return showError(code, '#code-error', 'Невірний код заявки. Подивіться на приклад під полем');
    }
    return showSuccess(code, '#code-error');
}

function validateTerms() {
    if (!terms.checked) {
        return showError(terms, '#terms-error', 'Потрібно погодитися з правилами сервера');
    }
    return showSuccess(terms, '#terms-error');
}

form.addEventListener('submit', function(event) {
    event.preventDefault();
    clearResult();

    let nameOK = validateUsername();
    let emailOK = validateEmail();
    let airshipOK = validateAirship();
    let codeOK = validateCode();
    let termsOK = validateTerms();

    if (nameOK && emailOK && airshipOK && codeOK && termsOK) {
        result.classList.add('success');
        result.textContent = `Вітаємо на борту, ${username.value.trim()}! Дирижабль «${airship.value.trim()}» вже чекає на злітному майданчику All of KPI SMP. Заявку успішно оформлено!`;
    } else {
        result.classList.add('fail');
        result.textContent = 'Заявку не надіслано. Виправте поля, виділені червоним.';
        let firstInvalid = form.querySelector('.invalid');
        if (firstInvalid) {
            firstInvalid.focus();
        }
    }
});

username.addEventListener('input', function() {
    clearResult();
    validateUsername();
});

email.addEventListener('input', function() {
    clearResult();
    validateEmail();
});

airship.addEventListener('input', function() {
    clearResult();
    validateAirship();
});

code.addEventListener('input', function() {
    clearResult();
    validateCode();
});

terms.addEventListener('change', function() {
    clearResult();
    validateTerms();
});
