import { Injectable } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private readonly KEY_USUARIO = 'usuario de prueba';

  obtenerNombre(): string {
    return ApplicationSettings.getString(this.KEY_USUARIO, 'Usuario Invitado');
  }

  guardarNombre(nuevoNombre: string): void {
    ApplicationSettings.setString(this.KEY_USUARIO, nuevoNombre.trim() || 'Usuario Invitado');
  }
}