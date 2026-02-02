import { Controller, Get } from '@nestjs/common';

@Controller('tasks')
export class TasksController {
  @Get()
  getAll() {
    return [
      { id: 1, title: 'Estudar Vue', status: 'pendente' },
      { id: 2, title: 'Aprender NestJS', status: 'concluído' },
    ];
  }
}
