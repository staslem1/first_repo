import { Controller, Get, Param } from '@nestjs/common';
import { TaskService } from './task.service';
import { title } from 'process';

@Controller('task')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Get()
  findAll() {
    return this.taskService.getAll();
  }

  @Get(':id')
  getFindId(@Param('id') id: string) {
    return this.taskService.getFindId(parseInt(id));
  }

}
