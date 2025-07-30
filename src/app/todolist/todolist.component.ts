import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { ItemComponent } from './components/item/item.component';

@Component({
  selector: 'app-todolist',
  standalone: true,
  imports: [ItemComponent, CommonModule, RouterOutlet],
  templateUrl: './todolist.component.html',
  styleUrl: './todolist.component.css',
})
export class TodolistComponent {
  title = 'todo_angular';
  tasks = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  deleteItem = (valueTask: number) => {
    this.tasks = this.tasks.filter((task) => task !== valueTask);
    console.log(valueTask);
  };
}
