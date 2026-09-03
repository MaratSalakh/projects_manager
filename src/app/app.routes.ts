import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { TodolistPage } from './pages/todolist/todolistPage.component';
import { AdminComponent } from './pages/admin/admin.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Home',
  },
  {
    path: 'todolist',
    component: TodolistPage,
    title: 'Todolist',
  },
  {
    path: 'admin',
    component: AdminComponent,
    title: 'Admin',
  },
];
