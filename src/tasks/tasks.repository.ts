import { Repository } from 'typeorm';
import { Task } from './tasks.entity';
import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { TaskStatus } from './tasks.enum';

@Injectable()
export class TaskRepository {
  constructor(
    @InjectRepository(Task)
    private readonly repository: Repository<Task>,
  ) {}

  findAll() {
    return this.repository.find();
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
