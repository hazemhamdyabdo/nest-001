import { Injectable } from '@nestjs/common';
import { Task, TaskStatus } from './tasks.model';
import { v7 as uuid } from 'uuid';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];

  getAllTasks(): Task[] {
    return this.tasks;
  }

  createTask({ title, description }: CreateTaskDto): Task {
    const task = {
      id: uuid(),
      title,
      description,
      status: TaskStatus.OPEN,
    };
    this.tasks.push(task);
    return task;
  }

  getTask(taskId: string): Task | undefined {
    return this.tasks.find((task) => task.id === taskId);
  }

  deleteTask(taskId: string) {
    const isThereTask = this.tasks.some((task) => task.id === taskId);
    if (isThereTask) {
      this.tasks = this.tasks.filter((task) => task.id !== taskId);
      return 'success';
    } else {
      return 'failed';
    }
  }

  updateTask(taskId: string, status: TaskStatus): Task | undefined {
    const task = this.getTask(taskId);
    if (task) task.status = status;
    return task;
  }
}
