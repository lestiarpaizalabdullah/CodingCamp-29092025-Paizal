let todos = [];

function addTodo() {
    const todoInput = document.getElementById("todo-input");
    const todoDate = document.getElementById("todo-date");
    if (validateInput(todoInput.ariaValueMax, todoDate.value)) {
        let todo = {task: todoInput.value, date: todoDate.value };
        todos.push(todo);
        rendertodo();
    }
}

function rendertodo(filteredTodos = todos) {
    const todoList = document.getElementById("todo-list");
    todoList.innerHTML = '';

    if (filteredTodos.length === 0) {
        todoList.innerHTML = '<li class="text-gray-500 text-center">No todos yet. Add one above!</li>';
        return;
    }

    filteredTodos.forEach((todo, index) => {
        todoList.innerHTML += `
        <li class="border p-2 rounded-[8px] mb-2 flex justify-between items-center bg-white">
            <div>
                <p class="font-bold">${todo.task}</p>
                <p class="text-sm text-gray-500">${todo.date}</p>
            </div>
            <button onclick="deleteTodo(${index})" class="bg-red-400 text-white p-1 rounded">Delete</button>
        </li>`;
        });
    }
    
function deleteTodo(index) {
    todos.splice(index, 1);
    rendertodo();
}

function deleteAllTodos() {
    if (confirm("Are you sure you want to delete all todos?")) {
        todos = [];
        rendertodo();
    }
}

function filterTodo() {
    const filterName = document.getElementById("todo-input").value.toLowerCase();
    const filterDate = document.getElementById("todo-date").value;

    const filtered = todos.filter(todo => {
        const matchName = todo.task.toLowerCase().includes(filterName);
        const matchDate = filterDate ? todo.date === filterDate : true;
        return matchName && matchDate;
    });

    rendertodo(filtered);
}

function validateInput(todo, date) {
    if (todo === '' || date === '') {
        alert("Please fill in all fields");
        return false;
    }
    return true;
}
