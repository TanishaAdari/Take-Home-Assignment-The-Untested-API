const request = require('supertest');
const app = require('../src/app');
const taskService = require('../src/services/taskService');

describe('Task API', () => {
  beforeEach(() => {
    taskService._reset();
  });

  describe('POST /tasks', () => {
    test('should create a task', async () => {
      const res = await request(app)
        .post('/tasks')
        .send({
          title: 'Learn Testing'
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.title).toBe('Learn Testing');
      expect(res.body.status).toBe('todo');
    });

    test('should reject invalid task', async () => {
      const res = await request(app)
        .post('/tasks')
        .send({});

      expect(res.statusCode).toBe(400);
    });
  });

  describe('GET /tasks', () => {
    test('should return all tasks', async () => {
      taskService.create({ title: 'Task 1' });

      const res = await request(app).get('/tasks');

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveLength(1);
    });
  });

  describe('PUT /tasks/:id', () => {
    test('should update a task', async () => {
      const task = taskService.create({
        title: 'Old'
      });

      const res = await request(app)
        .put(`/tasks/${task.id}`)
        .send({
          title: 'New'
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.title).toBe('New');
    });

    test('should return 404 for invalid id', async () => {
      const res = await request(app)
        .put('/tasks/unknown')
        .send({
          title: 'New'
        });

      expect(res.statusCode).toBe(404);
    });
  });

  describe('DELETE /tasks/:id', () => {
    test('should delete task', async () => {
      const task = taskService.create({
        title: 'Delete'
      });

      const res = await request(app)
        .delete(`/tasks/${task.id}`);

      expect(res.statusCode).toBe(204);
    });
  });

  describe('PATCH /tasks/:id/complete', () => {
    test('should complete task', async () => {
      const task = taskService.create({
        title: 'Finish'
      });

      const res = await request(app)
        .patch(`/tasks/${task.id}/complete`);

      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe('done');
    });

    test('should return 404 for invalid id', async () => {
      const res = await request(app)
        .patch('/tasks/unknown/complete');

      expect(res.statusCode).toBe(404);
    });
  });

  describe('GET /tasks/stats', () => {
    test('should return stats', async () => {
      taskService.create({
        title: 'Task'
      });

      const res = await request(app)
        .get('/tasks/stats');

      expect(res.statusCode).toBe(200);
      expect(res.body.todo).toBe(1);
    });
  });

  describe('PATCH /tasks/:id/assign', () => {
    test('should assign a task', async () => {
      const task = taskService.create({
        title: 'Assignment Task'
      });

      const res = await request(app)
        .patch(`/tasks/${task.id}/assign`)
        .send({
          assignee: 'John'
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.assignee).toBe('John');
    });

    test('should return 400 when assignee is missing', async () => {
      const task = taskService.create({
        title: 'Assignment Task'
      });

      const res = await request(app)
        .patch(`/tasks/${task.id}/assign`)
        .send({});

      expect(res.statusCode).toBe(400);
    });

    test('should return 404 when task does not exist', async () => {
      const res = await request(app)
        .patch('/tasks/unknown/assign')
        .send({
          assignee: 'John'
        });

      expect(res.statusCode).toBe(404);
    });
  });
});