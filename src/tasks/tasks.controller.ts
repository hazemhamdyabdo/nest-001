import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Task } from './tasks.model';
import { CreateTaskDto } from './dto/create-task.dto';

@Controller('/api/tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Get()
  index(): Task[] {
    return this.tasksService.getAllTasks();
  }

  @Post()
  create(@Body() taskDto: CreateTaskDto) {
    return this.tasksService.createTask(taskDto);
  }

  @Get('/:id')
  show(@Param('id') id: string) {
    return this.tasksService.getTask(id);
  }

  @Delete('/:id')
  delete(@Param('id') id): string {
    return this.tasksService.deleteTask(id);
  }
}
