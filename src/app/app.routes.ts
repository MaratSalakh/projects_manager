import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { TodolistComponent } from './pages/todolist/todolist.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Home',
  },
  {
    path: 'todolist',
    component: TodolistComponent,
    title: 'Todolist',
  },
];
