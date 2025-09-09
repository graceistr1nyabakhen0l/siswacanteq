import { Injectable, NotFoundException } from '@nestjs/common';
import { Todos } from './todos.interface';

@Injectable()
export class TodosService {
    private todos: Todos[] = [];

    // Mendapatkan semua todo
    findAll() {
        return this.todos;
    }
    find0ne(id: number) {
        const foundTodo = this.todos.find(u => u.id === id);
        if (!foundTodo) {
            throw new NotFoundException(`Todo dengan ID "${id}" tidak ditemukan.`);
        }
        return foundTodo;
    }

    create(td: Todos) {
        return this.todos.push(td)
    }

    delete(id: number) {
        this.todos.find(e => e.id === id)
    }

    update(id: number, td: Todos) {
        const todo = this.find0ne(id);

        Object.assign(todo, td);


        return td;
    }
}