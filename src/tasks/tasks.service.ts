import { Injectable, NotFoundException } from '@nestjs/common';
import { FilterTaskDto } from './dto/filter-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { TaskStatus } from './enums/task-status.enum.js';
import { TASKS_SEED } from './tasks.seed.js';


export interface Task {
  id: number;
  title: string;
  description?: string;
  status: TaskStatus;
  ownerId?: number;
}

@Injectable()
export class TasksService {
  private tasks: Task[] = [];
  private idCounter = 1;

  constructor() {
    this.seed();
  }

  private seed(): void {
    for (const seedTask of TASKS_SEED) {
      this.tasks.push({ id: this.idCounter++, ...seedTask });
    }
  }

  reset(): void {
    this.tasks = [];
    this.idCounter = 1;
    this.seed();
  }

  create(dto: CreateTaskDto, ownerId?: number): Task {
    const task: Task = {
      id: this.idCounter++,
      status: TaskStatus.TODO,
      ...dto,
      ownerId,
    };
    this.tasks.push(task);
    return task;
  }

  findAll(filter: FilterTaskDto) {
    let result = [...this.tasks];

    if (filter.status) {
      result = result.filter((t) => t.status === filter.status);
    }

    if (filter.search) {
      const q = filter.search.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          (t.description?.toLowerCase().includes(q) ?? false),
      );
    }

    if (filter.ownerId !== undefined) {
      result = result.filter((t) => t.ownerId === filter.ownerId);
    }

    const total = result.length;
    const start = (filter.page - 1) * filter.limit;
    const data = result.slice(start, start + filter.limit);

    return {
      data,
      meta: {
        total,
        page: filter.page,
        limit: filter.limit,
        totalPages: Math.ceil(total / filter.limit),
        hasNextPage: start + filter.limit < total,
        hasPreviousPage: filter.page > 1,
      },
    };
  }

  findOne(id: number): Task {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) throw new NotFoundException(`Task #${id} not found`);
    return task;
  }

  update(id: number, dto: UpdateTaskDto): Task {
    const task = this.findOne(id);
    Object.assign(task, dto);
    return task;
  }

  remove(id: number): void {
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) throw new NotFoundException(`Task #${id} not found`);
    this.tasks.splice(index, 1);
  }
}