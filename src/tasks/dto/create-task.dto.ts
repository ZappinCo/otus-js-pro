import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { TaskStatus } from '../enums/task-status.enum.js';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty({ message: 'title не должен быть пустым' })
  @MinLength(3, { message: 'title минимум 3 символа' })
  @MaxLength(120)
  title: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;


  @IsOptional()
  @IsEnum(TaskStatus, {
    message: `status должен быть одним из: ${Object.values(TaskStatus).join(', ')}`,
  })
  status?: TaskStatus;


  @IsOptional()
  @IsInt()
  ownerId?: number;
}