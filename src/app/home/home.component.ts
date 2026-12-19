import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Application } from '@nativescript/core';
import { RouterExtensions } from '@nativescript/angular';
import { Pelicula } from '../servicios/peliculas.services';

@Component({
  standalone: false,
  selector: 'Home',
  templateUrl: './home.component.html',
})
export class HomeComponent {
  leerAhora$: Observable<Pelicula[]>;

  constructor(
    private store: Store<{ leerAhora: Pelicula[] }>,
    private routerExtensions: RouterExtensions
  ) {
    this.leerAhora$ = this.store.select('leerAhora');
  }

  irA(ruta: string): void {
    this.routerExtensions.navigate([ruta]);
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView();
    sideDrawer.showDrawer();
  }
}