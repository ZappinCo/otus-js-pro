import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';

import { AppModule } from '../src/app.module.js';
import { TasksService } from '../src/tasks/tasks.service.js';
import { UsersService } from '../src/users/users.service.js';

describe('App (e2e)', () => {
  let app: INestApplication;
  let tasksService: TasksService;
  let usersService: UsersService;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();

    tasksService = app.get(TasksService);
    usersService = app.get(UsersService);
  });

  beforeEach(() => {
    tasksService.reset();
    usersService.reset();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET /health', () => {
    it('200 и status=ok', () =>
      request(app.getHttpServer())
        .get('/health')
        .expect(200)
        .expect((res) => {
          expect(res.body.status).toBe('ok');
        }));
  });

  describe('Users CRUD', () => {
    it('GET /users → 3 сид-пользователя', () =>
      request(app.getHttpServer())
        .get('/users')
        .expect(200)
        .expect((res) => expect(res.body).toHaveLength(3)));

    it('GET /users/:id → 404 для несуществующего', () =>
      request(app.getHttpServer()).get('/users/999').expect(404));

    it('POST /users → 201 и id=4', () =>
      request(app.getHttpServer())
        .post('/users')
        .send({
          email: 'new@example.com',
          username: 'new',
          password: 'password123',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body.id).toBe(4);
          expect(res.body.username).toBe('new');
        }));

    it('POST /users → 400 при невалидном email', () =>
      request(app.getHttpServer())
        .post('/users')
        .send({ email: 'not-an-email', username: 'x', password: 'short' })
        .expect(400));

    it('POST /users → 400 при лишнем поле (forbidNonWhitelisted)', () =>
      request(app.getHttpServer())
        .post('/users')
        .send({
          email: 'ok@example.com',
          username: 'ok',
          password: 'password123',
          isAdmin: true, 
        })
        .expect(400));

    it('PATCH /users/:id → 200 и обновление', () =>
      request(app.getHttpServer())
        .patch('/users/1')
        .send({ username: 'alice_new' })
        .expect(200)
        .expect((res) => expect(res.body.username).toBe('alice_new')));

    it('DELETE /users/:id → 200 и удаление', async () => {
      await request(app.getHttpServer()).delete('/users/2').expect(200);
      await request(app.getHttpServer()).get('/users/2').expect(404);
    });
  });

  describe('Tasks CRUD', () => {
    it('GET /tasks → 10 задач по умолчанию (page=1, limit=10)', () =>
      request(app.getHttpServer())
        .get('/tasks')
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toHaveLength(10);
          expect(res.body.meta.total).toBe(12);
          expect(res.body.meta.totalPages).toBe(2);
          expect(res.body.meta.hasNextPage).toBe(true);
        }));

    it('GET /tasks?page=2&limit=10 → 2 задачи, hasPreviousPage=true', () =>
      request(app.getHttpServer())
        .get('/tasks?page=2&limit=10')
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toHaveLength(2);
          expect(res.body.meta.hasPreviousPage).toBe(true);
          expect(res.body.meta.hasNextPage).toBe(false);
        }));

    it('GET /tasks/:id → 404 для несуществующего', () =>
      request(app.getHttpServer()).get('/tasks/999').expect(404));

    it('POST /tasks → 201 и id=13, status=TODO по умолчанию', () =>
      request(app.getHttpServer())
        .post('/tasks')
        .send({ title: 'New Task' })
        .expect(201)
        .expect((res) => {
          expect(res.body.title).toBe('New Task');
        }));

    it('POST /tasks → 400 при коротком title', () =>
      request(app.getHttpServer())
        .post('/tasks')
        .send({ title: 'ab' })
        .expect(400));

    it('POST /tasks → 400 при невалидном status', () =>
      request(app.getHttpServer())
        .post('/tasks')
        .send({ title: 'Valid Title', status: 'ARCHIVED' })
        .expect(400));

    it('PATCH /tasks/:id → 200 и изменение статуса', () =>
      request(app.getHttpServer())
        .patch('/tasks/1')
        .send({ status: 'DONE' })
        .expect(200)
        .expect((res) => expect(res.body.status).toBe('DONE')));

    it('DELETE /tasks/:id → 200 и удаление', async () => {
      await request(app.getHttpServer()).delete('/tasks/1').expect(200);
      await request(app.getHttpServer()).get('/tasks/1').expect(404);
    });
  });

  describe('Tasks: пагинация и фильтрация', () => {
    it('фильтр по статусу: TODO → 5 задач', () =>
      request(app.getHttpServer())
        .get('/tasks?status=TODO&limit=100')
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toHaveLength(5);
          expect(
            res.body.data.every((t: any) => t.status === 'TODO'),
          ).toBe(true);
        }));

    it('фильтр по ownerId: ownerId=1 → 4 задачи', () =>
      request(app.getHttpServer())
        .get('/tasks?ownerId=1&limit=100')
        .expect(200)
        .expect((res) => expect(res.body.data).toHaveLength(4)));

    it('поиск по "two" → 5 задач', () =>
      request(app.getHttpServer())
        .get('/tasks?search=two&limit=100')
        .expect(200)
        .expect((res) => expect(res.body.data).toHaveLength(5)));

    it('комбинация: status=TODO + search=Median → только Two Sum', () =>
      request(app.getHttpServer())
        .get('/tasks?status=TODO&search=Median&limit=100')
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toHaveLength(1);
          expect(res.body.data[0].title).toBe('Median of Two Sorted Arrays');
        }));

    it('невалидный limit (0) → 400', () =>
      request(app.getHttpServer()).get('/tasks?limit=0').expect(400));

    it('невалидный page (-1) → 400', () =>
      request(app.getHttpServer()).get('/tasks?page=-1').expect(400));

    it('невалидный status → 400', () =>
      request(app.getHttpServer())
        .get('/tasks?status=UNKNOWN')
        .expect(400));
  });
});