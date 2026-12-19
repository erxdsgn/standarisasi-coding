const TodoList = require('../src/TodoList');

describe('TodoList', () => {
  let list;

  beforeEach(() => {
    list = new TodoList();
  });

  // ===== addTodo =====
  describe('addTodo', () => {
    test('should add todo when valid title given', () => {
      // Arrange
      const title = 'Belajar Jest';
      // Act
      const todo = list.addTodo(title);
      // Assert
      expect(list.todos).toHaveLength(1);
      expect(todo.title).toBe('Belajar Jest');
    });

    test('should set completed to false when todo is new', () => {
      // Arrange & Act
      const todo = list.addTodo('Tugas baru');
      // Assert
      expect(todo.completed).toBe(false);
    });

    test('should give incrementing id when multiple todos added', () => {
      // Arrange & Act
      const first = list.addTodo('A');
      const second = list.addTodo('B');
      // Assert
      expect(first.id).toBe(1);
      expect(second.id).toBe(2);
    });

    test('should trim spaces when title has extra spaces', () => {
      // Arrange & Act
      const todo = list.addTodo('   Olahraga   ');
      // Assert
      expect(todo.title).toBe('Olahraga');
    });

    test('should throw error when title is empty', () => {
      // Arrange, Act & Assert
      expect(() => list.addTodo('   ')).toThrow('Title is required');
    });

    test('should throw error when title is not a string', () => {
      expect(() => list.addTodo(123)).toThrow('Title is required');
    });
  });

  // ===== completeTodo =====
  describe('completeTodo', () => {
    test('should mark todo as completed when id exists', () => {
      // Arrange
      const todo = list.addTodo('Mandi');
      // Act
      list.completeTodo(todo.id);
      // Assert
      expect(list.todos[0].completed).toBe(true);
    });

    test('should throw error when completing non-existent id', () => {
      expect(() => list.completeTodo(99)).toThrow('Todo not found');
    });
  });

  // ===== deleteTodo =====
  describe('deleteTodo', () => {
    test('should remove todo when id exists', () => {
      // Arrange
      const todo = list.addTodo('Hapus aku');
      // Act
      list.deleteTodo(todo.id);
      // Assert
      expect(list.todos).toHaveLength(0);
    });

    test('should throw error when deleting non-existent id', () => {
      expect(() => list.deleteTodo(99)).toThrow('Todo not found');
    });
  });

  // ===== filterByStatus =====
  describe('filterByStatus', () => {
    beforeEach(() => {
      const a = list.addTodo('A');
      list.addTodo('B');
      list.completeTodo(a.id);
    });

    test('should return all todos when status is all', () => {
      expect(list.filterByStatus('all')).toHaveLength(2);
    });

    test('should return all todos when no status given', () => {
      expect(list.filterByStatus()).toHaveLength(2);
    });

    test('should return only active todos when status is active', () => {
      const result = list.filterByStatus('active');
      expect(result).toHaveLength(1);
      expect(result[0].title).toBe('B');
    });

    test('should return only completed todos when status is completed', () => {
      const result = list.filterByStatus('completed');
      expect(result).toHaveLength(1);
      expect(result[0].title).toBe('A');
    });

    test('should throw error when status is invalid', () => {
      expect(() => list.filterByStatus('xyz')).toThrow('Invalid status');
    });
  });

  // ===== getCount =====
  describe('getCount', () => {
    test('should return 0 when list is empty', () => {
      expect(list.getCount()).toBe(0);
    });

    test('should count by status when status given', () => {
      const a = list.addTodo('A');
      list.addTodo('B');
      list.addTodo('C');
      list.completeTodo(a.id);

      expect(list.getCount('all')).toBe(3);
      expect(list.getCount('active')).toBe(2);
      expect(list.getCount('completed')).toBe(1);
    });
  });

  // ===== clear =====
  describe('clear', () => {
    test('should empty the list and reset id when cleared', () => {
      list.addTodo('A');
      list.clear();
      const todo = list.addTodo('Baru');

      expect(list.todos).toHaveLength(1);
      expect(todo.id).toBe(1);
    });
  });
});
