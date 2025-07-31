import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-todolist-page',
  standalone: true,
  imports: [MatListModule, CommonModule],
  templateUrl: './todolistPage.component.html',
  styleUrl: './todolistPage.component.css',
})
export class TodolistPage {
  title = 'todo_angular';
  tasks = [
    { id: 1, value: '' },
    { id: 1, value: '' },
    { id: 1, value: '' },
    { id: 1, value: '' },
    { id: 1, value: '' },
    { id: 1, value: '' },
    { id: 1, value: '' },
    { id: 1, value: '' },
    { id: 1, value: '' },
    { id: 1, value: '' },
  ];

  deleteItem = (idTask: number) => {
    this.tasks = this.tasks.filter((task) => task.id !== idTask);
  };
}
