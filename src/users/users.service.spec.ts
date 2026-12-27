import { NotFoundException } from '@nestjs/common';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(() => {
    service = new UsersService();
  });

  describe('findAll', () => {
    it('возвращает 3 сид-пользователя', () => {
      expect(service.findAll()).toHaveLength(3);
      expect(service.findAll().map((u) => u.username)).toEqual([
        'alice',
        'bob',
        'charlie',
      ]);
    });
  });

  describe('findOne', () => {
    it('находит существующего пользователя по id', () => {
      const user = service.findOne(1);
      expect(user.username).toBe('alice');
      expect(user.email).toBe('alice@example.com');
    });

    it('бросает NotFoundException для несуществующего id', () => {
      expect(() => service.findOne(999)).toThrow(NotFoundException);
      expect(() => service.findOne(999)).toThrow('User #999 not found');
    });
  });

  describe('create', () => {
    it('создаёт пользователя с инкрементным id', () => {
      const created = service.create({
        email: 'dave@example.com',
        username: 'dave',
        password: 'password123',
      });

      expect(created.id).toBe(4);
      expect(created.username).toBe('dave');
      expect(service.findAll()).toHaveLength(4);
      expect(service.findOne(4)).toEqual(created);
    });
  });

  describe('update', () => {
    it('обновляет существующего пользователя', () => {
      const updated = service.update(1, { username: 'alice_new' });
      expect(updated.username).toBe('alice_new');
      expect(updated.email).toBe('alice@example.com');
    });

    it('бросает NotFoundException для несуществующего id', () => {
      expect(() => service.update(999, { username: 'ghost' })).toThrow(
        NotFoundException,
      );
    });
  });

  describe('remove', () => {
    it('удаляет пользователя и уменьшает размер коллекции', () => {
      service.remove(2);
      expect(service.findAll()).toHaveLength(2);
      expect(() => service.findOne(2)).toThrow(NotFoundException);
    });

    it('бросает NotFoundException для несуществующего id', () => {
      expect(() => service.remove(999)).toThrow(NotFoundException);
    });
  });
});