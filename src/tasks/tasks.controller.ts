import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { Task } from './tasks.entity';
import { TaskFilterDto } from './dto/task-filter.dto';

@Controller('/api/tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Get()
  index(@Query() tasksFilter: TaskFilterDto): Promise<Task[]> {
    return this.tasksService.getAllTasks(tasksFilter);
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
  delete(@Param('id') id): void {
    this.tasksService.deleteTask(id);
  }

  @Patch('/:id/status')
  updateTaskStatus(
    @Param('id') id: string,
    @Body() updateTaskStatus: UpdateTaskStatusDto,
  ): Promise<Task> | undefined {
    return this.tasksService.updateTask(id, updateTaskStatus.status);
  }
}
