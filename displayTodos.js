export function displayTodos(todos) {
    const container = document.getElementById('todos-container');
    container.innerHTML = '';

    todos.forEach(todo => {
        const div = document.createElement('div');
        div.innerHTML = `
            <h4>${todo.title}</h4>
            <p>Status: ${todo.completed ? 'Completed' : 'Pending'}</p>
        `;
        container.appendChild(div);
    });
}
