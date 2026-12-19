import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { UsuarioService } from '../servicios/usuario.service';

@Component({
  standalone: false,
  selector: 'EditarUsuario',
  templateUrl: './editar-usuario.component.html',
})
export class EditarUsuarioComponent implements OnInit {
  nombre = '';

  constructor(
    private usuarioService: UsuarioService,
    public routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this.nombre = this.usuarioService.obtenerNombre();
  }

  guardar(): void {
    this.usuarioService.guardarNombre(this.nombre);
    this.routerExtensions.back();
  }
}