import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';

describe('UsersController', () => {
  let controller: UsersController;
  let service: UsersService;

  const mockUser = {
    id: 1,
    email: 'alice@example.com',
    username: 'alice',
    password: 'password123',
  };

  const mockUsersService = {
    create: vi.fn(),
    findAll: vi.fn(),
    findOne: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [{ provide: UsersService, useValue: mockUsersService }],
    }).compile();

    controller = module.get<UsersController>(UsersController);
    service = module.get<UsersService>(UsersService);
  });

  it('POST /users → делегирует в service.create', () => {
    const dto = {
      email: 'new@example.com',
      username: 'new',
      password: 'password123',
    };
    mockUsersService.create.mockReturnValue({ id: 4, ...dto });

    const result = controller.create(dto);
    expect(service.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual({ id: 4, ...dto });
  });

  it('GET /users → делегирует в service.findAll', () => {
    mockUsersService.findAll.mockReturnValue([mockUser]);
    const result = controller.findAll();
    expect(service.findAll).toHaveBeenCalledTimes(1);
    expect(result).toEqual([mockUser]);
  });

  it('GET /users/:id → преобразует id в число и вызывает service.findOne', () => {
    mockUsersService.findOne.mockReturnValue(mockUser);
    const result = controller.findOne('1');
    expect(service.findOne).toHaveBeenCalledWith(1);
    expect(result).toEqual(mockUser);
  });

  it('PATCH /users/:id → делегирует в service.update с числовым id', () => {
    const dto = { username: 'new_alice' };
    mockUsersService.update.mockReturnValue({ ...mockUser, ...dto });

    const result = controller.update('1', dto);
    expect(service.update).toHaveBeenCalledWith(1, dto);
    expect(result.username).toBe('new_alice');
  });

  it('DELETE /users/:id → делегирует в service.remove с числовым id', () => {
    mockUsersService.remove.mockReturnValue(undefined);
    controller.remove('1');
    expect(service.remove).toHaveBeenCalledWith(1);
  });
});