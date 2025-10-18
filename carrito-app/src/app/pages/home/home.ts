import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgregarComponent } from '../../components/agregar/agregar';
import { CartComponent } from '../../components/cart/cart';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, AgregarComponent, CartComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements OnInit {
  productos: string[] = [];
  mostrarCart = false;

  mensaje = '';
  tipoMensaje: 'ok' | 'warn' | '' = '';
  ordenarAZ = false;

  private timeoutId?: any;
  private STORAGE_KEY = 'carrito_productos';

  ngOnInit(): void {
    this.cargarDeStorage();
  }

  get productosParaCart(): string[] {
    return this.ordenarAZ
      ? [...this.productos].sort((a, b) => a.localeCompare(b))
      : this.productos;
  }

  onAgregarProducto(nombre: string) {
    const limpio = nombre.trim();
    if (!limpio) return;

    const existe = this.productos.some(
      (p) => p.toLocaleLowerCase() === limpio.toLocaleLowerCase()
    );

    if (existe) {
      this.mostrarMensaje('Ese producto ya existe', 'warn');
      return;
    }

    this.productos.push(limpio);
    this.guardarEnStorage();
    this.mostrarMensaje('Producto agregado', 'ok');
  }

  toggleCart() {
    this.mostrarCart = !this.mostrarCart;
  }

  toggleOrden() {
    this.ordenarAZ = !this.ordenarAZ;
  }

  vaciarTodo() {
    if (!this.productos.length) return;
    if (confirm('¿Seguro que deseas vaciar el carrito?')) {
      this.productos = [];
      this.guardarEnStorage();
      this.mostrarMensaje('Carrito vacío', 'ok');
    }
  }

  private mostrarMensaje(texto: string, tipo: 'ok' | 'warn') {
    this.mensaje = texto;
    this.tipoMensaje = tipo;
    clearTimeout(this.timeoutId);
    this.timeoutId = setTimeout(() => {
      this.mensaje = '';
      this.tipoMensaje = '';
    }, 1800);
  }

  private guardarEnStorage() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.productos));
  }

  private cargarDeStorage() {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      if (data) this.productos = JSON.parse(data);
    } catch {}
  }
}


