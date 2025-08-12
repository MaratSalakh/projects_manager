import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import {
  MatDialogContent,
  MatDialogActions,
  MatDialogTitle,
  MatDialogClose,
} from '@angular/material/dialog';
import { InputCustomComponent } from '../input-custom/input-custom.component';
import { ProjectsNetworkService } from '../../../services/projectsNetwork.servise';
import { ProjectsService } from '../../../services/projects.service';

@Component({
  selector: 'app-dialog-custom',
  standalone: true,
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatButtonModule,
    InputCustomComponent,
  ],
  templateUrl: './dialog-custom.component.html',
  styleUrl: './dialog-custom.component.css',
})
export class DialogCustomComponent {
  projectsNetworkService = inject(ProjectsNetworkService);
  projectsService = inject(ProjectsService);

  createProject() {
    this.projectsNetworkService
      .createProject()
      .subscribe((newProject) =>
        this.projectsService.projects.push(newProject)
      );
  }
}
