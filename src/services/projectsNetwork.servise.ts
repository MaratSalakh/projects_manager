import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, of } from 'rxjs';
import { ProjectsService } from './projects.service';

@Injectable({
  providedIn: 'root',
})
export class ProjectsNetworkService {
  private path = 'https://7bafde6a034d637d.mokky.dev/projects';
  private http = inject(HttpClient);
  private projectsService = inject(ProjectsService);

  getData() {
    return this.http.get<any[]>(this.path).pipe(
      catchError((err: HttpErrorResponse) => {
        console.error('Ошибка загрузки: ' + err.message);
        return of([]); // Возвращаем пустой массив при ошибке
      })
    );
  }

  /// wtf
  createProject() {
    return this.http
      .post<any[]>(this.path, {
        title: this.projectsService.currentProjectTitle$,
        price: 15600,
        imageUrl: '/sneakers/sneakers-2.jpg',
      })
      .pipe(
        catchError((err: HttpErrorResponse) => {
          console.error('Ошибка запроса: ' + err.message);
          return of([]); // Возвращаем пустой массив при ошибке
        })
      );
  }

  deleteProject(id: number) {
    return this.http.delete<any[]>(`${this.path}/${id}`).pipe(
      catchError((err: HttpErrorResponse) => {
        console.error('Ошибка запроса: ' + err.message);
        return of([]); // Возвращаем пустой массив при ошибке
      })
    );
  }
}
