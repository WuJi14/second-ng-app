import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';
import { Todo } from '../model/todo.types';

@Component({
  selector: 'app-to-do-list',
  styleUrl: './to-do-list.scss',
  templateUrl: './to-do-list.html',
})
export class ToDoList implements OnInit {
  private http = inject(HttpClient);

  todoItems = signal<Todo[]>([]);
  error = signal('');
  loading = signal(false);

  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos(): void {
    this.loading.set(true);
    this.error.set('');

    this.http
      .get<Todo[]>('https://jsonplaceholder.typicode.com/todos')
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (data) => {
          this.todoItems.set(data);
        },
        error: (err) => {
          this.error.set('Failed to load todos.');
          console.error(err);
        },
      });
  }
}
