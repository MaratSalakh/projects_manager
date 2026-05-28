import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDivider } from '@angular/material/divider';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ProjectsNetworkService } from '../../../services/projectsNetwork.servise';
import { MatDialog } from '@angular/material/dialog';
import { DialogCustomComponent } from '../../components/dialog-custom/dialog-custom.component';
import { ProjectsService } from '../../../services/projects.service';
import { Subscription } from 'rxjs';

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
  projectsService = inject(ProjectsService);

  private projectsNetworkService = inject(ProjectsNetworkService);
  private dialog = inject(MatDialog);

  private dialogSubscription?: Subscription;

  ngOnInit() {
    this.projectsNetworkService
      .getData()
      .subscribe((data) => (this.projectsService.projects = data));
  }

  deleteProject(id: number) {
    this.projectsNetworkService
      .deleteProject(id)
      .subscribe(
        () =>
          (this.projectsService.projects = this.projectsService.projects.filter((project) => project.id !== id))
      );
  }

  openDialog() {
    const dialogRef = this.dialog.open(DialogCustomComponent);

    this.dialogSubscription = dialogRef.afterClosed().subscribe((result) => {
      console.log(`Dialog result: ${result}`);
    });
  }

  ngOnDestroy() {
  this.dialogSubscription?.unsubscribe();
}
}
