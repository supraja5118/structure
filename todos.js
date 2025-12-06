import { navbar } from './navbar.js';
import { footer } from './footer.js';
import { displayTodos } from './displayTodos.js';

document.getElementById('navbar').innerHTML = navbar();
document.getElementById('footer').innerHTML = footer();
const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
if(!loggedInUser) {
    alert('Please login first!');
    window.location.href = 'login.html';
} else {
    fetch('https://jsonplaceholder.typicode.com/todos')
        .then(res => res.json())
        .then(data => {
            displayTodos(data);
        })
        .catch(err => console.log(err));
}
