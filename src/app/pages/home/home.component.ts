import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDivider } from '@angular/material/divider';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ProjectsService } from '../../../services/projects.servise';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    MatButtonModule,
    MatCardModule,
    CommonModule,
    MatSlideToggleModule,
    MatDivider,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  projects: any[] = [];
  private projectsService = inject(ProjectsService);

  ngOnInit() {
    this.projectsService.getData().subscribe((data) => (this.projects = data));
  }

  deleteProject(id: number) {
    this.projectsService
      .deleteProject(id)
      .subscribe(() => this.projects = this.projects.filter((project) => project.id !== id));
  }
}
