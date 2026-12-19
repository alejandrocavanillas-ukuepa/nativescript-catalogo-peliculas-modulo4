import { Component, OnInit } from '@angular/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Application, Page } from '@nativescript/core';
import { RouterExtensions } from '@nativescript/angular';
import { UsuarioService } from '../servicios/usuario.service';

@Component({
  standalone: false,
  selector: 'Settings',
  templateUrl: './settings.component.html',
})
export class SettingsComponent implements OnInit {
  nombreUsuario = '';

  constructor(
    private usuarioService: UsuarioService,
    public  routerExtensions: RouterExtensions,
    private page: Page
  ) {
    this.page.on('navigatedTo', () => {
      this.cargarUsuario();
    });
  }

  ngOnInit(): void {
    this.cargarUsuario();
  }

  cargarUsuario(): void {
    this.nombreUsuario = this.usuarioService.obtenerNombre();
  }

  irAEditar(): void {
    this.routerExtensions.navigate(['/settings/editar']);
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView();
    sideDrawer.showDrawer();
  }
}