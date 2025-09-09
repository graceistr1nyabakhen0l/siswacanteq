import { Controller, Get, Post, Put, Delete, Body, Param, NotFoundException, ParseIntPipe } from '@nestjs/common';
import { TodosService } from './todos.service';
import type { Todos } from './todos.interface';

@Controller('todo')
export class TodosController {
    constructor(private TodoService: TodosService) {}

    @Get()
    findAll (){
        return this.TodoService.findAll();
    }

    @Get(':id')
    findOne (@Param('id', ParseIntPipe) id: number) {
        return this.TodoService.find0ne(id);
    }

    @Post() 
    create(@Body() td:Todos){
        return this.TodoService.create(td);
    }

    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number  , @Body()  td : Todos ) {
        return this.TodoService.update(id, td )
    }

    @Delete(':id')
    delete(@Param('id') id: number) {
        return this.TodoService.delete(id);
    }
}
