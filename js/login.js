const elements = {
    userName: document.querySelector('#userName'),
    password: document.querySelector('#password'),
    loginForm: document.querySelector('#loginForm')
};

const STORAGE_KEYS = {
    USERNAME: 'userName',
    PASSWORD: 'password'
};

function validateInputs() {
    const username = elements.userName.value.trim();
    const password = elements.password.value.trim();
    
    if (!username || !password) {
        alert('Please fill in all fields');
        return false;
    }
    
    return true;
}

function checkCredentials() {
    const enteredUsername = elements.userName.value.trim();
    const enteredPassword = elements.password.value.trim();
    
    const storedUsername = localStorage.getItem(STORAGE_KEYS.USERNAME);
    const storedPassword = localStorage.getItem(STORAGE_KEYS.PASSWORD);
    
    return enteredUsername === storedUsername && enteredPassword === storedPassword;
}

function handleLogin(event) {
    event.preventDefault();
    
    if (!validateInputs()) {
        return;
    }
    
    if (checkCredentials()) {
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 500);
    } else {
        alert('Invalid username or password');
    }
}

if (elements.loginForm) {
    elements.loginForm.addEventListener('submit', handleLogin);
}

function init() {
    if (elements.userName) {
        elements.userName.focus();
    }
}

window.addEventListener('load', init);
