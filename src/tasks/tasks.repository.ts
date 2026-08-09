import { Repository } from 'typeorm';
import { Task } from './tasks.entity';
import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { TaskStatus } from './tasks.enum';
import { TaskFilterDto } from './dto/task-filter.dto';

@Injectable()
export class TaskRepository {
  constructor(
    @InjectRepository(Task)
    private readonly repository: Repository<Task>,
  ) {}

  async findAll(taskFilter: TaskFilterDto) {
    const { search, status } = taskFilter;

    const query = this.repository.createQueryBuilder('task');

    if (status) {
      query.andWhere('task.status = :status', { status });
    }

    if (search) {
      query.andWhere(
        'LOWER(task.title) LIKE LOWER(:search) OR LOWER(task.description) LIKE LOWER(:search)',
        {
          search: `%${search}%`,
        },
      );
    }

    const tasks = await query.getMany();
    return tasks;
  }

  find(id: string) {
    return this.repository.findOneBy({ id });
  }

  async create(data: CreateTaskDto) {
    const task = this.repository.create(data);
    return this.repository.save(task);
  }

  async delete(id: string) {
    return this.repository.delete(id);
  }

  async updateStatus(id: string, status: TaskStatus) {
    const task = await this.repository.update(id, {
      status,
    });
    return task.raw;
  }
}
