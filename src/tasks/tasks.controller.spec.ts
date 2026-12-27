import { Test, TestingModule } from '@nestjs/testing';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { TaskStatus } from './enums/task-status.enum';
import { FilterTaskDto } from './dto/filter-task.dto';

describe('TasksController', () => {
  let controller: TasksController;
  let service: TasksService;

  const mockTask = {
    id: 1,
    title: 'Two Sum',
    description: 'Given an array...',
    status: TaskStatus.TODO,
    ownerId: 1,
  };

  const mockPaginated = {
    data: [mockTask],
    meta: {
      total: 1,
      page: 1,
      limit: 10,
      totalPages: 1,
      hasNextPage: false,
      hasPreviousPage: false,
    },
  };

  const mockTasksService = {
    create: vi.fn(),
    findAll: vi.fn(),
    findOne: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [{ provide: TasksService, useValue: mockTasksService }],
    }).compile();

    controller = module.get<TasksController>(TasksController);
    service = module.get<TasksService>(TasksService);
  });

  it('POST /tasks → делегирует в service.create', () => {
    const dto = { title: 'New Task', ownerId: 1 };
    mockTasksService.create.mockReturnValue(mockTask);

    const result = controller.create(dto);
    expect(service.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual(mockTask);
  });

  it('GET /tasks → пробрасывает FilterTaskDto в service.findAll', () => {
    const filter = { page: 2, limit: 5, status: TaskStatus.TODO } as FilterTaskDto;
    mockTasksService.findAll.mockReturnValue(mockPaginated);

    const result = controller.findAll(filter);
    expect(service.findAll).toHaveBeenCalledWith(filter);
    expect(result.meta.page).toBe(1);
  });

  it('GET /tasks/:id → преобразует id в число', () => {
    mockTasksService.findOne.mockReturnValue(mockTask);
    const result = controller.findOne('1');
    expect(service.findOne).toHaveBeenCalledWith(1);
    expect(result).toEqual(mockTask);
  });

  it('PATCH /tasks/:id → делегирует update с числовым id', () => {
    const dto = { status: TaskStatus.DONE };
    mockTasksService.update.mockReturnValue({ ...mockTask, ...dto });

    const result = controller.update('1', dto);
    expect(service.update).toHaveBeenCalledWith(1, dto);
    expect(result.status).toBe(TaskStatus.DONE);
  });

  it('DELETE /tasks/:id → делегирует remove с числовым id', () => {
    mockTasksService.remove.mockReturnValue(undefined);
    controller.remove('1');
    expect(service.remove).toHaveBeenCalledWith(1);
  });
});