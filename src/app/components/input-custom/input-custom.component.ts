import { Component, inject, input, output } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { ProjectsService } from '../../../services/projects.service';

@Component({
  selector: 'app-input-custom',
  standalone: true,
  imports: [MatInputModule, MatFormFieldModule, FormsModule],
  templateUrl: './input-custom.component.html',
  styleUrl: './input-custom.component.css',
})
export class InputCustomComponent {
  title = inject(ProjectsService).currentProjectTitle;
  inputName = input('');
}
