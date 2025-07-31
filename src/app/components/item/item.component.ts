import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-item',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './item.component.html',
  styleUrl: './item.component.css',
})
export class ItemComponent {
  taskValue = '';

  child = input<number>();
  deleteItemEvent = output<number>();

  deleteItem(value: number | undefined) {
    if (value) {
      this.deleteItemEvent.emit(value);
    }
  }
}
