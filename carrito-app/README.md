# 🛒 Práctica 3 – Carrito de Compras (Angular Standalone)

**Materia:** Programación Web 2  
**Estudiante:** Natán [tu apellido aquí]  
**Semestre:** Octavo  
**Universidad:** Universidad del Valle de Guatemala  
**Fecha de entrega:** 18 de octubre de 2025  

---

## 🎯 Objetivo
Crear una aplicación sencilla de **carrito de compras** usando **Angular** (standalone) que permita agregar productos y visualizar la lista de productos agregados.

Esta práctica refuerza el uso de **componentes, props, eventos y comunicación entre componentes**.

---

## 🧩 Estructura del proyecto
src/
├── app/
│ ├── components/
│ │ ├── agregar/ → Formulario para agregar productos
│ │ └── cart/ → Lista de productos agregados
│ └── pages/
│ └── home/ → Componente principal que coordina todo
└── main.ts → Punto de arranque del proyecto

---

## 🧠 Flujo de funcionamiento

1. El usuario escribe el nombre de un producto en el formulario (componente **Agregar**).
2. Al hacer clic en “Agregar”, el componente **Agregar** envía el nombre del producto al componente **Home**.
3. **Home** guarda el producto en un arreglo (`productos[]`) y muestra el mensaje “Producto agregado”.
4. Al hacer clic en el botón 🛒 (flotante), **Home** envía la lista al componente **Cart** para mostrar los nombres.

---

## ⚙️ Requisitos previos

Para ejecutar el proyecto, necesitas tener instalado:

- **Node.js** v18 o superior → [https://nodejs.org/en/](https://nodejs.org/en/)
- **npm** (se instala con Node.js)
- **Angular CLI**

Instalar Angular CLI (si no la tienes):
```bash
npm install -g @angular/cli


📦 Instalación del proyecto

Clona o descarga este proyecto.

Abre la carpeta en VS Code.

En la terminal, ejecuta: npm install

Ejecución

Para iniciar la aplicación:

ng serve -o

Esto abrirá automáticamente el navegador en:
👉 http://localhost:4200

💡 Uso de la aplicación

Escribe un producto en el campo “Agregar producto”.

Presiona el botón Agregar → se mostrará el mensaje “Producto agregado”.

Presiona el botón 🛒 → se muestra/oculta el carrito con los nombres de los productos agregados.

📚 Conceptos aplicados

Componentes standalone

Comunicación entre componentes (@Input y @Output)

Manejo de estado local con arreglos

Eventos y binding ((click), (ngSubmit), [(ngModel)])

Separación de componentes para una arquitectura modular

Estilos CSS personalizados y diseño limpio

✨ Resultado esperado

✅ Al iniciar la app se muestra el formulario.
✅ Al agregar productos aparece “Producto agregado”.
✅ Al hacer clic en 🛒 se muestra/oculta el listado.
✅ Solo se muestran los nombres de los productos.

👨‍💻 Autor

Natán 
Octavo semestre – Ingeniería en Sistemas
Universidad del Valle de Guatemala