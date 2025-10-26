const elements = {
    userName: document.querySelector('#userName'),
    email: document.querySelector('#email'),
    password: document.querySelector('#password'),
    registerForm: document.querySelector('#registerForm')
};

const STORAGE_KEYS = {
    USERNAME: 'userName',
    EMAIL: 'email',
    PASSWORD: 'password'
};

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateInputs() {
    const username = elements.userName.value.trim();
    const email = elements.email.value.trim();
    const password = elements.password.value.trim();
    
    if (!username || !email || !password) {
        alert('Please fill in all fields');
        return false;
    }
    
    if (!isValidEmail(email)) {
        alert('Please enter a valid email address');
        return false;
    }
    
    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return false;
    }
    
    return true;
}

function saveUserData() {
    localStorage.setItem(STORAGE_KEYS.USERNAME, elements.userName.value.trim());
    localStorage.setItem(STORAGE_KEYS.EMAIL, elements.email.value.trim());
    localStorage.setItem(STORAGE_KEYS.PASSWORD, elements.password.value.trim());
}

function handleRegistration(event) {
    event.preventDefault();
    
    if (!validateInputs()) {
        return;
    }
    
    saveUserData();
    
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 500);
}

if (elements.registerForm) {
    elements.registerForm.addEventListener('submit', handleRegistration);
}

function init() {
    if (elements.userName) {
        elements.userName.focus();
    }
}

window.addEventListener('load', init);
