import { Component, inject, input, output } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { ProjectsService } from '../../../services/projects.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-input-custom',
  standalone: true,
  imports: [MatInputModule, MatFormFieldModule, FormsModule],
  templateUrl: './input-custom.component.html',
  styleUrl: './input-custom.component.css',
})
export class InputCustomComponent {
  inputName = input('');
  inputValue = '';
  // EMPTY требование TypeScript
  private subscription: Subscription = Subscription.EMPTY;

  projectService = inject(ProjectsService);

  ngOnInit(): void {
    // Подписываемся на изменения из сервиса
    this.subscription = this.projectService.currentProjectTitle$.subscribe((value) => {
      this.inputValue = value; // Синхронизируем input
    });
  }

  onInputChange(value: string): void {
    this.projectService.setData(value);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
