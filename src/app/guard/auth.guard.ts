import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard {
  private isLoggedIn = true;

  constructor(private router: Router) {}

  canActivate(): boolean {
    if (this.isLoggedIn) {
      return true;
    } else {
      alert('No tienes acceso, inicie sesión primero');
      this.router.navigate(['/home']);
      return false;
    }
  }

  canLoad(): boolean {
    if (this.isLoggedIn) {
      return true;
    } else {
      alert('El modulo no puede cargarse sin iniciar sesión');
      this.router.navigate(['/home'])
      return false;
    }
  }
}
