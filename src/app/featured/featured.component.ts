import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { RouterExtensions } from '@nativescript/angular';
import { PeliculasService, Pelicula } from '../servicios/peliculas.services';
import { agregarLeerAhora } from '../store/leer-ahora.reducer';

@Component({
  standalone: false,
  selector: 'Featured',
  templateUrl: './featured.component.html',
})
export class FeaturedComponent {
  favoritos$ = this.peliculasService.favoritos$;

  constructor(
    private peliculasService: PeliculasService,
    private store: Store<{ leerAhora: Pelicula[] }>,
    public routerExtensions: RouterExtensions
  ) {}

  leerAhora(pelicula: Pelicula): void {
    this.store.dispatch(agregarLeerAhora({ pelicula }));
  }

}