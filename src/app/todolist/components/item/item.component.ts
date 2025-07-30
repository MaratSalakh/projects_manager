import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-item',
  standalone: true,
  imports: [],
  templateUrl: './item.component.html',
  styleUrl: './item.component.css',
})
export class ItemComponent {
  child = input<number>();
  deleteItemEvent = output<number>();

  deleteItem(value: number | undefined) {
    if (value) {
      this.deleteItemEvent.emit(value);
    }
  }
}
