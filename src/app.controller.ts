import { Controller, Get, Post, Param, Delete, Body } from '@nestjs/common';

interface Task {
  id: number;
  title: string;
  status: string;
}

@Controller('tasks')
export class TasksController {
  private tasks: Task[] = [
    { id: 1, title: 'Estudar Vue', status: 'pendente' },
    { id: 2, title: 'Aprender NestJS', status: 'concluído' }
  ];

  @Get()
  getAll() {
    return this.tasks;
  }

  @Post()
  create(@Body() task: { title: string; status: string }) {
    const newTask = { id: Date.now(), ...task };
    this.tasks.push(newTask);
    return newTask;
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    this.tasks = this.tasks.filter(task => task.id !== parseInt(id));
    return { deleted: true };
  }
}
