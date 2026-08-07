import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { Task } from './tasks.entity';

@Controller('/api/tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Get()
  index(): Promise<Task[]> {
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

  // @Delete('/:id')
  // delete(@Param('id') id): string {
  //   return this.tasksService.deleteTask(id);
  // }

  // @Patch('/:id/status')
  // updateTaskStatus(
  //   @Param('id') id: string,
  //   @Body() updateTaskStatus: UpdateTaskStatusDto,
  // ): Task | undefined {
  //   return this.tasksService.updateTask(id, updateTaskStatus.status);
  // }
}
