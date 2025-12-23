import {format} from 'date-fns';
export class TodoManager{
    constructor(){
        this.todos = [];
        this.formContainer = document.querySelector('.formContainer');
        this.form = document.getElementById('todoForm');
        this.addTodoButton = document.getElementById('addTodoButton');
        this.todoContainer = document.getElementById('displayTodos');
        this.completeButton = document.querySelector('.completed');

        this.initialise();
    }

    initialise(){
        this.loadFromStorage();
        this.allTodoCounter();
        this.addEventListeners();
        this.renderTodos();
    }
    loadFromStorage(){
        const storedTodos = localStorage.getItem('newTodos');
        if(storedTodos){
            this.todos = JSON.parse(storedTodos);
            this.renderTodos();

        }
    }

    addEventListeners(){
        this.addTodoButton.addEventListener('click',() => this.displayForm());
        this.form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        this.completeButton.addEventListener('click', this.toggleCompleted());
    }

    displayForm(){
        this.formContainer.style.display = 'flex';
    }

    handleFormSubmit(e){
        e.preventDefault();

        const title = document.getElementById('title').value;
        const dueDate = format(new Date(document.getElementById('dueDate').value), 'yyyy-MM-dd');
        const priority = document.getElementById('priority').value;
        const description = document.getElementById('additionalNotes').value;
        console.log(dueDate);

        const newTodo = {
            id:Date.now(),
            title,
            dueDate,
            priority,
            description,
            completed: false,
            createdAt: new Date().toISOString()
        }

        this.addTodo(newTodo);
        this.form.reset();
        this.formContainer.style.display = 'none';
        
    }

    addTodo(todo){
        this.todos.push(todo);
        this.increaseCounter();
        this.saveToStorage();
        this.renderTodos();
    }
    saveToStorage(){
        localStorage.setItem('newTodos', JSON.stringify(this.todos));
    }

    deleteTodo(id){
        this.todos = this.todos.filter(todo => todo.id !== id);
        this.saveToStorage();
        this.decreaseCounter();
        this.renderTodos();
    }

    toggleCompleted(id){
        const todo = this.todos.find(todo => todo.id === id);
        if (todo){
            todo.completed = !todo.completed;
            this.container.style.display = 'none';
            this.saveToStorage();
            this.renderTodos();
        }
    }

    renderTodos(){
        this.todoContainer.innerHTML = '';
         
        if(this.todos.length === 0){
            this.todoContainer.innerHTML = `<p>No todos available. Add one by clicking the add button</p>`;
            return;
        }

        this.todos.forEach(newTodo => {
            const todoElement = this.createTodoElement(newTodo);
            this.todoContainer.appendChild(todoElement);
        })
    }

    createTodoElement(todo){
        const todoDiv = document.createElement('div');
        todoDiv.className =`listContainer ${todo.priority} ${todo.completed ? 'completed' : ''}`;
        todoDiv.dataset.id = todo.id;

        todoDiv.innerHTML = `
            <div class="titleMedium">
                    <p class="todoTitle">${todo.title}</p>
                    <p class="priorityContainer">${todo.priority}</p>
                </div>
                <div class="dueDateContainer">${todo.dueDate}</div>
                <div class="editDelete">
                    <div class="editBtn">Edit</div>
                    <div class="deleteBtn">Delete</div>
                </div>`;


        const deleteBtn = todoDiv.querySelector('.deleteBtn');
        const editBtn = todoDiv.querySelector('.editBtn');
        deleteBtn.addEventListener('click', () => this.deleteTodo(todo.id));
        editBtn.addEventListener('click', () => this.editTodo(todo.id));



        return todoDiv;
    }
    increaseCounter(){
        const allTodoCounter = document.querySelector('.allTodoCounter');
        let count = parseInt(allTodoCounter.textContent);
        count += 1;
        allTodoCounter.textContent = count;
    }
    decreaseCounter(){
        const allTodoCounter = document.querySelector('.allTodoCounter');
        let count = parseInt(allTodoCounter.textContent);
        count -= 1;
        allTodoCounter.textContent = count;
    }
    editTodo(id){
        const todo = this.todos.find(todo => todo.id === id);
        if (todo){
            document.getElementById('title').value = todo.title;
            document.getElementById('dueDate').value = todo.dueDate;
            document.getElementById('priority').value = todo.priority;
            document.getElementById('additionalNotes').value = todo.description;

            this.formContainer.style.display = 'flex';
        this.deleteTodo(id);}
    }
    allTodoCounter(){
        for(let i=1;i<=this.todos.length;i++){
            const todoCounter = document.querySelector('.allTodoCounter');
            todoCounter.textContent = i;
        }
    }



    


}