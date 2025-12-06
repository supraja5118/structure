import { navbar } from './navbar.js';
import { footer } from './footer.js';

document.getElementById('navbar').innerHTML = navbar();
document.getElementById('footer').innerHTML = footer();

const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    let users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.username === username && u.password === password);

    if(user) {
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        window.location.href = 'todos.html';
    } else {
        alert('Invalid credentials!');
    }
});
