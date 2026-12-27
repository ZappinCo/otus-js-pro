import { NotFoundException } from '@nestjs/common';
import { TasksService } from './tasks.service.js';
import { TaskStatus } from './enums/task-status.enum.js';
import { FilterTaskDto } from './dto/filter-task.dto.js';

const baseFilter = (overrides: Partial<FilterTaskDto> = {}): FilterTaskDto =>
  ({ page: 1, limit: 10, ...overrides } as FilterTaskDto);

describe('TasksService', () => {
  let service: TasksService;

  beforeEach(() => {
    service = new TasksService();
  });

  describe('сид', () => {
    it('содержит 12 задач', () => {
      const result = service.findAll(baseFilter({ limit: 100 }));
      expect(result.meta.total).toBe(12);
    });

    it('распределение по статусам: TODO=5, IN_PROGRESS=4, DONE=3', () => {
      const count = (s: TaskStatus) =>
        service.findAll(baseFilter({ status: s, limit: 100 })).meta.total;

      expect(count(TaskStatus.TODO)).toBe(5);
      expect(count(TaskStatus.IN_PROGRESS)).toBe(4);
      expect(count(TaskStatus.DONE)).toBe(3);
    });

    it('распределение по владельцам: у каждого по 4 задачи', () => {
      for (const ownerId of [1, 2, 3]) {
        expect(
          service.findAll(baseFilter({ ownerId, limit: 100 })).meta.total,
        ).toBe(4);
      }
    });
  });

  describe('пагинация', () => {
    it('page=1, limit=10 → 10 элементов, totalPages=2, hasNextPage=true', () => {
      const result = service.findAll(baseFilter({ page: 1, limit: 10 }));
      expect(result.data).toHaveLength(10);
      expect(result.meta).toEqual({
        total: 12,
        page: 1,
        limit: 10,
        totalPages: 2,
        hasNextPage: true,
        hasPreviousPage: false,
      });
    });

    it('page=2, limit=10 → 2 элемента, hasPreviousPage=true, hasNextPage=false', () => {
      const result = service.findAll(baseFilter({ page: 2, limit: 10 }));
      expect(result.data).toHaveLength(2);
      expect(result.meta.hasNextPage).toBe(false);
      expect(result.meta.hasPreviousPage).toBe(true);
    });

    it('page за пределами данных → пустой массив, total сохраняется', () => {
      const result = service.findAll(baseFilter({ page: 99, limit: 10 }));
      expect(result.data).toEqual([]);
      expect(result.meta.total).toBe(12);
      expect(result.meta.hasNextPage).toBe(false);
    });

    it('страницы не пересекаются и не теряют данные', () => {
      const p1 = service.findAll(baseFilter({ page: 1, limit: 5 })).data;
      const p2 = service.findAll(baseFilter({ page: 2, limit: 5 })).data;
      const p3 = service.findAll(baseFilter({ page: 3, limit: 5 })).data;

      const allIds = [...p1, ...p2, ...p3].map((t) => t.id);
      expect(allIds).toHaveLength(12);
      expect(new Set(allIds).size).toBe(12);
    });
  });

  describe('фильтрация по статусу', () => {
    it('status=TODO → возвращает только TODO-задачи', () => {
      const result = service.findAll(
        baseFilter({ status: TaskStatus.TODO, limit: 100 }),
      );
      expect(result.data).toHaveLength(5);
      expect(result.data.every((t) => t.status === TaskStatus.TODO)).toBe(true);
    });

    it('status=DONE → 3 задачи', () => {
      const result = service.findAll(
        baseFilter({ status: TaskStatus.DONE, limit: 100 }),
      );
      expect(result.data).toHaveLength(3);
    });
  });

  describe('фильтрация по ownerId', () => {
    it('ownerId=1 → 4 задачи alice', () => {
      const result = service.findAll(baseFilter({ ownerId: 1, limit: 100 }));
      expect(result.data).toHaveLength(4);
      expect(result.data.every((t) => t.ownerId === 1)).toBe(true);
    });
  });

  describe('поиск', () => {
    it('search="two" → 5 задач (по title и description)', () => {
      const result = service.findAll(
        baseFilter({ search: 'two', limit: 100 }),
      );
      expect(result.data).toHaveLength(5);
    });

    it('поиск регистронезависимый: "TWO" и "two" дают одинаковый результат', () => {
      const upper = service.findAll(baseFilter({ search: 'TWO', limit: 100 }));
      const lower = service.findAll(baseFilter({ search: 'two', limit: 100 }));
      expect(upper.data.map((t) => t.id)).toEqual(
        lower.data.map((t) => t.id),
      );
    });

    it('поиск по description: "palindrome" → пусто (нет в сиде)', () => {
      const result = service.findAll(
        baseFilter({ search: 'palindrome', limit: 100 }),
      );
      expect(result.data).toEqual([]);
    });
  });

  describe('комбинированные фильтры', () => {
    it('status=TODO + ownerId=1 → задачи alice в TODO', () => {
      const result = service.findAll(
        baseFilter({ status: TaskStatus.TODO, ownerId: 1, limit: 100 }),
      );
      expect(result.data).toHaveLength(2);
      expect(result.data.every((t) => t.ownerId === 1 && t.status === TaskStatus.TODO)).toBe(true);
    });

    it('status=TODO + search="Median" → только Median', () => {
      const result = service.findAll(
        baseFilter({ status: TaskStatus.TODO, search: 'Median', limit: 100 }),
      );
      expect(result.data).toHaveLength(1);
      expect(result.data[0].title).toBe('Median of Two Sorted Arrays');
    });

    it('пагинация + фильтр: status=DONE, page=1, limit=2 → 2 из 3', () => {
      const result = service.findAll(
        baseFilter({ status: TaskStatus.DONE, page: 1, limit: 2 }),
      );
      expect(result.data).toHaveLength(2);
      expect(result.meta.total).toBe(3);
      expect(result.meta.hasNextPage).toBe(true);
    });
  });

  describe('findOne', () => {
    it('находит задачу по id', () => {
      const task = service.findOne(1);
      expect(task.title).toBe('Two Sum');
      expect(task.status).toBe(TaskStatus.TODO);
      expect(task.ownerId).toBe(1);
    });

    it('бросает NotFoundException для несуществующего id', () => {
      expect(() => service.findOne(999)).toThrow(NotFoundException);
      expect(() => service.findOne(999)).toThrow('Task #999 not found');
    });
  });

  describe('create', () => {
    it('создаёт задачу с id=13 и дефолтным статусом TODO', () => {
      const created = service.create({ title: 'New Task' });
      expect(created.id).toBe(13);
      expect(created.status).toBe(TaskStatus.TODO);
      expect(service.findAll(baseFilter({ limit: 100 })).meta.total).toBe(13);
    });

    it('если передан status — сохраняет его', () => {
      const created = service.create({
        title: 'Done Task',
        status: TaskStatus.DONE,
      });
      expect(created.status).toBe(TaskStatus.DONE);
    });
  });

  describe('update', () => {
    it('обновляет поля, не перезаписывая остальные', () => {
      const updated = service.update(1, { status: TaskStatus.DONE });
      expect(updated.status).toBe(TaskStatus.DONE);
      expect(updated.title).toBe('Two Sum');
      expect(updated.ownerId).toBe(1);
    });

    it('бросает NotFoundException для несуществующего id', () => {
      expect(() => service.update(999, { title: 'X' })).toThrow(
        NotFoundException,
      );
    });
  });

  describe('remove', () => {
    it('удаляет задачу', () => {
      service.remove(1);
      expect(service.findAll(baseFilter({ limit: 100 })).meta.total).toBe(11);
      expect(() => service.findOne(1)).toThrow(NotFoundException);
    });

    it('бросает NotFoundException для несуществующего id', () => {
      expect(() => service.remove(999)).toThrow(NotFoundException);
    });
  });
});