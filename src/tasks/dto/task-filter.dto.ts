import { IsOptional } from 'class-validator';
import { TaskStatus } from '../tasks.enum';

export class TaskFilterDto {
  @IsOptional()
  search!: string;

  @IsOptional()
  status!: TaskStatus;
}
