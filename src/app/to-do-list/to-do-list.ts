import { Component } from '@angular/core';
import { Todo } from '../model/todo.types';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-to-do-list',
  styleUrl: './to-do-list.scss',
  templateUrl: './to-do-list.html',
})
export class ToDoList {
  todo_Items: Array<Todo> = [
    {
      title: 'gorceries',
      id: 0,
      userId: 1,
      completed: true,
    },
    {
      title: 'car wash',
      id: 1,
      userId: 1,
      completed: false,
    },
    {
      title: 'drying',
      id: 2,
      userId: 1,
      completed: false,
    },
    {
      title: 'waxing',
      id: 3,
      userId: 2,
      completed: false,
    },
    {
      title: 'tire shine',
      id: 4,
      userId: 2,
      completed: false,
    }
  ]
}
