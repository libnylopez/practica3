import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-agregar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './agregar.html',
  styleUrl: './agregar.css',
})
export class AgregarComponent {
  @Output() agregar = new EventEmitter<string>();
  nombre = '';

  onSubmit() {
    const limpio = this.nombre.trim();
    if (!limpio) return;
    this.agregar.emit(limpio);
    this.nombre = '';
  }
}

