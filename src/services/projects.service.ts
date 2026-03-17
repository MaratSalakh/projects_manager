import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProjectsService {
  projects: any[] = [];

  private currentProjectTitle = new BehaviorSubject<string>('');
  public currentProjectTitle$ = this.currentProjectTitle.asObservable();

  setData(value: string): void {
    this.currentProjectTitle.next(value);
  }

  getData(): string {
    return this.currentProjectTitle.getValue();
  }
}
