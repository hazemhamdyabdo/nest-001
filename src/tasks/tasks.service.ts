import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { Task } from './tasks.entity';
import { TaskRepository } from './tasks.repository';

@Injectable()
export class TasksService {
  constructor(private tasksRepository: TaskRepository) {}

  async getAllTasks(): Promise<Task[]> {
    const tasks = await this.tasksRepository.findAll();

    return tasks;
  }

  async createTask({ title, description }: CreateTaskDto): Promise<Task> {
    return this.tasksRepository.create({
      title,
      description,
    });
  }

  async getTask(taskId: string): Promise<Task | null> {
    const found = await this.tasksRepository.find(taskId);
    if (!found) {
      throw new NotFoundException();
    }
    return found;
  }

  // deleteTask(taskId: string) {
  //   const found = this.getTask(taskId);
  //   this.tasks = this.tasks.filter((task) => task.id !== found?.id);
  //   return 'success';
  // }
  // updateTask(taskId: string, status: TaskStatus): Task | undefined {
  //   const task = this.getTask(taskId);
  //   if (task) task.status = status;
  //   return task;
  // }
}
