import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  nombre = 'hola mundo';
  nNombre= 'LEONARDO';
  nombrePersonalizado= 'pipes personalizado'
  precio = 1500.75;
  fecha = new Date('12-10-2025');
  porcentaje = 0.05;

  estudiante = [
    {nombre: 'Ariana', aprobado: true},
    {nombre: 'Luis', aprobado: true},
    {nombre: 'Maria', aprobado: true}
  ]

}
