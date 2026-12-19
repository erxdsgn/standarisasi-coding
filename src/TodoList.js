const VALID_STATUS = ['all', 'active', 'completed'];

class TodoList {
  constructor() {
    this.todos = [];
    this.nextId = 1;
  }

  addTodo(title) {
    if (typeof title !== 'string' || title.trim() === '') {
      throw new Error('Title is required');
    }
    const todo = { id: this.nextId++, title: title.trim(), completed: false };
    this.todos.push(todo);
    return todo;
  }

  findById(id) {
    const todo = this.todos.find((t) => t.id === id);
    if (!todo) {
      throw new Error('Todo not found');
    }
    return todo;
  }

  completeTodo(id) {
    const todo = this.findById(id);
    todo.completed = true;
    return todo;
  }

  deleteTodo(id) {
    const todo = this.findById(id);
    this.todos = this.todos.filter((t) => t !== todo);
  }

  filterByStatus(status = 'all') {
    if (!VALID_STATUS.includes(status)) {
      throw new Error('Invalid status');
    }
    if (status === 'active') {
      return this.todos.filter((t) => !t.completed);
    }
    if (status === 'completed') {
      return this.todos.filter((t) => t.completed);
    }
    return [...this.todos];
  }

  getCount(status = 'all') {
    return this.filterByStatus(status).length;
  }

  clear() {
    this.todos = [];
    this.nextId = 1;
  }
}

module.exports = TodoList;
