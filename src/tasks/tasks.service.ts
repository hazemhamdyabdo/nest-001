import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { Task } from './tasks.entity';
import { TaskRepository } from './tasks.repository';
import { TaskStatus } from './tasks.enum';
import { TaskFilterDto } from './dto/task-filter.dto';

@Injectable()
export class TasksService {
  constructor(private tasksRepository: TaskRepository) {}

  async getAllTasks(taskFilter: TaskFilterDto): Promise<Task[]> {
    const tasks = await this.tasksRepository.findAll(taskFilter);

    return tasks;
  }

  async createTask({ title, description }: CreateTaskDto): Promise<Task> {
    return this.tasksRepository.create({
      title,
      description,
    });
  }

  async getTask(taskId: string): Promise<Task | null> {
    try {
      const found = await this.tasksRepository.find(taskId);

      return found;
    } catch {
      throw new NotFoundException();
    }
  }

  async deleteTask(taskId: string) {
    const found = await this.getTask(taskId);
    this.tasksRepository.delete(found!.id);
    return 'success';
  }

  async updateTask(taskId: string, status: TaskStatus): Promise<Task> {
    const found = await this.getTask(taskId);

    const task = this.tasksRepository.updateStatus(found!.id, status);

    return task;
  }
}
