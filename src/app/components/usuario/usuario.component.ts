import { Component } from '@angular/core';
import { UsuariosService } from '../../services/usuarios.service';

@Component({
  selector: 'app-usuario',
  templateUrl: './usuario.component.html',
  styleUrl: './usuario.component.css'
})
export class UsuarioComponent {

  usuarios: any[] = []
  error = ''
  cargando = false

  constructor(private usuarioService: UsuariosService){}

  ngOnInit(): void {
    this.obtenerUsuario();
  }

  obtenerUsuario(){
    this.cargando = true;
    this.usuarioService.obtenerUsuario().subscribe({
      next: (data) => {
        this.usuarios = data;
        this.cargando = false;
      },
      error: (err) => {
        this.error= 'Error al cargar usuarios';
        this.cargando = false;
      }
    })
  }

  eliminarUsuario(id: number) {
    this.usuarioService.eliminarUsuario(id).subscribe(() => {
      this.usuarios = this.usuarios.filter((u) => u.id !== id)
    })
  }

}
