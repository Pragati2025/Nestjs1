import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { AuthGuard } from '../guards/auth.guard';

@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Post()
  @UseGuards(AuthGuard)
  createTask(@Body() body, @Req() req) {
    return this.tasksService.create({ ...body, userId: req.session.userId });
  }

  @Get()
  @UseGuards(AuthGuard)
  getTasks(@Req() req) {
    return this.tasksService.findAll(req.session.userId);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  updateTask(@Param('id') id: string, @Body() body) {
    return this.tasksService.update(id, body);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  deleteTask(@Param('id') id: string) {
    return this.tasksService.delete(id);
  }
}
