import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { InputCustomComponent } from '../../components/input-custom/input-custom.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todolist-page',
  standalone: true,
  imports: [
    MatListModule,
    CommonModule,
    InputCustomComponent,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './todolistPage.component.html',
  styleUrl: './todolistPage.component.css',
})
export class TodolistPage {
  currentId = 0;
  tasks: { id: number; value: string }[] = [];

  constructor(private _snackBar: MatSnackBar) {}

  openSnackBar(message: string, actionMessage: string) {
    this._snackBar.open(message, actionMessage, {
      duration: 3000,
    });
  }

  addTask() {
    this.tasks.push({ id: this.currentId++, value: '' });
  }

  deleteTask = (idTask: number) => {
    this.tasks = this.tasks.filter((task) => task.id !== idTask);

    if (this.tasks.length === 0) {
      this.openSnackBar('Tasks is empty', 'OK');
    } else {
      this.openSnackBar('Task deleted', 'OK');
    }
  };
}
