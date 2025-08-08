import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProjectsService {
  private path = 'https://7bafde6a034d637d.mokky.dev/projects';
  private http = inject(HttpClient);

  getData() {
    return this.http.get<any[]>(this.path).pipe(
      catchError((err: HttpErrorResponse) => {
        console.error('Ошибка загрузки: ' + err.message);
        return of([]); // Возвращаем пустой массив при ошибке
      })
    );
  }

  deleteProject(id: number) {
    return this.http.delete<any[]>(`${this.path}/${id}`).pipe(
      catchError((err: HttpErrorResponse) => {
        console.error('Ошибка загрузки: ' + err.message);
        return of([]); // Возвращаем пустой массив при ошибке
      })
    );
  }
}
