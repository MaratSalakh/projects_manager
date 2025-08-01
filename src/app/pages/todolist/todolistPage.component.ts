import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { InputCustomComponent } from '../../components/input-custom/input-custom.component';

@Component({
  selector: 'app-todolist-page',
  standalone: true,
  imports: [MatListModule, CommonModule, InputCustomComponent],
  templateUrl: './todolistPage.component.html',
  styleUrl: './todolistPage.component.css',
})
export class TodolistPage {
  title = 'todo_angular';
  tasks = [
    { id: 1, value: '' },
    { id: 2, value: '' },
    { id: 3, value: '' },
    { id: 4, value: '' },
    { id: 5, value: '' },
    { id: 6, value: '' },
    { id: 7, value: '' },
    { id: 8, value: '' },
    { id: 9, value: '' },
    { id: 10, value: '' },
  ];

  deleteItem = (idTask: number) => {
    this.tasks = this.tasks.filter((task) => task.id !== idTask);
  };
}
