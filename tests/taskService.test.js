const taskService = require('../src/services/taskService');

describe('taskService', () => {
  beforeEach(() => {
    taskService._reset();
  });

  describe('create()', () => {
    test('should create a task with default values', () => {
      const task = taskService.create({
        title: 'Learn Jest'
      });

      expect(task.id).toBeDefined();
      expect(task.title).toBe('Learn Jest');
      expect(task.description).toBe('');
      expect(task.status).toBe('todo');
      expect(task.priority).toBe('medium');
      expect(task.completedAt).toBeNull();
    });
  });

  describe('findById()', () => {
    test('should return a task by id', () => {
      const created = taskService.create({
        title: 'Test Task'
      });

      const found = taskService.findById(created.id);

      expect(found).toEqual(created);
    });

    test('should return undefined for unknown id', () => {
      expect(taskService.findById('unknown')).toBeUndefined();
    });
  });

  describe('update()', () => {
    test('should update an existing task', () => {
      const task = taskService.create({
        title: 'Old Title'
      });

      const updated = taskService.update(task.id, {
        title: 'New Title'
      });

      expect(updated.title).toBe('New Title');
    });

    test('should return null for invalid id', () => {
      expect(taskService.update('invalid', {})).toBeNull();
    });
  });

  describe('remove()', () => {
    test('should remove a task', () => {
      const task = taskService.create({
        title: 'Delete Me'
      });

      expect(taskService.remove(task.id)).toBe(true);
      expect(taskService.findById(task.id)).toBeUndefined();
    });

    test('should return false if task does not exist', () => {
      expect(taskService.remove('missing')).toBe(false);
    });
  });

  describe('completeTask()', () => {
    test('should mark task as done', () => {
      const task = taskService.create({
        title: 'Finish',
        priority: 'high'
      });

      const completed = taskService.completeTask(task.id);

      expect(completed.status).toBe('done');
      expect(completed.completedAt).not.toBeNull();
    });

    test('should return null for invalid id', () => {
      expect(taskService.completeTask('missing')).toBeNull();
    });
  });

  describe('getPaginated()', () => {
    test('should return the first page when page is 1', () => {
      for (let i = 1; i <= 5; i++) {
        taskService.create({
          title: `Task ${i}`
        });
      }

      const page1 = taskService.getPaginated(1, 2);

      expect(page1).toHaveLength(2);
      expect(page1[0].title).toBe('Task 1');
      expect(page1[1].title).toBe('Task 2');
    });
  });

  describe('getByStatus()', () => {
    test('should return only todo tasks', () => {
      taskService.create({
        title: 'Task 1',
        status: 'todo'
      });

      taskService.create({
        title: 'Task 2',
        status: 'done'
      });

      const result = taskService.getByStatus('todo');

      expect(result).toHaveLength(1);
      expect(result[0].title).toBe('Task 1');
    });

    test('should not match partial status values', () => {
      taskService.create({
        title: 'Task 1',
        status: 'in_progress'
      });

      const result = taskService.getByStatus('in');

      expect(result).toHaveLength(0);
    });
  });
});