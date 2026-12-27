import { User } from './users.service.js';

export const USERS_SEED: Omit<User, 'id'>[] = [
  {
    email: 'alice@example.com',
    username: 'alice',
    password: 'password123',
  },
  {
    email: 'bob@example.com',
    username: 'bob',
    password: 'password123',
  },
  {
    email: 'charlie@example.com',
    username: 'charlie',
    password: 'password123',
  },
];