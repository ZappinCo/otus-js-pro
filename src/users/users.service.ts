import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { USERS_SEED } from './users.seed.js';


export interface User {
  id: number;
  email: string;
  username: string;
  password: string;
}

@Injectable()
export class UsersService {
  private users: User[] = [];
  private idCounter = 1;

  constructor() {
    this.seed();
  }

  private seed(): void {
    for (const seedUser of USERS_SEED) {
      this.users.push({ id: this.idCounter++, ...seedUser });
    }
  }
  
  reset(): void {
    this.users = [];
    this.idCounter = 1;
    this.seed();
  }

  create(dto: CreateUserDto): User {
    const user: User = { id: this.idCounter++, ...dto };
    this.users.push(user);
    return user;
  }

  findAll(): User[] {
    return this.users;
  }

  findOne(id: number): User {
    const user = this.users.find((u) => u.id === id);
    if (!user) throw new NotFoundException(`User #${id} not found`);
    return user;
  }

  update(id: number, dto: UpdateUserDto): User {
    const user = this.findOne(id);
    Object.assign(user, dto);
    return user;
  }

  remove(id: number): void {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) throw new NotFoundException(`User #${id} not found`);
    this.users.splice(index, 1);
  }
}