const userElements = {
    guestLinks: document.querySelector('#guestLinks'),
    userWelcome: document.querySelector('#userWelcome'),
    userNav: document.querySelector('#userNav'),
    logoutBtn: document.querySelector('#logoutBtn')
};

const USER_STORAGE_KEYS = {
    USERNAME: 'userName'
};

function isUserLoggedIn() {
    return !!localStorage.getItem(USER_STORAGE_KEYS.USERNAME);
}

function getUsername() {
    return localStorage.getItem(USER_STORAGE_KEYS.USERNAME);
}
function displayUserInterface() {
    if (!isUserLoggedIn()) {
        return;
    }
    
    const username = getUsername();
    
    if (elements.guestLinks) {
        elements.guestLinks.remove();
    }
    
    if (elements.userWelcome) {
        elements.userWelcome.classList.remove('hidden');
        elements.userWelcome.textContent = `Welcome ${username}`;
    }
    
    if (elements.userNav) {
        elements.userNav.classList.remove('hidden');
    }
}

function handleLogout() {
    localStorage.clear();
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 500);
}

if (elements.logoutBtn) {
    elements.logoutBtn.addEventListener('click', handleLogout);
}

function init() {
    displayUserInterface();
}

document.addEventListener('DOMContentLoaded', init);

window.logOut = handleLogout;
