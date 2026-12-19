import { Component, OnInit } from '@angular/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Application } from '@nativescript/core';
import { RouterExtensions } from '@nativescript/angular';
import { PeliculasService, Pelicula } from '../servicios/peliculas.services';

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {
  terminoBusqueda = '';
  peliculas: Pelicula[] = [];
  mensajeEstado = '';

  constructor(
    private peliculasService: PeliculasService,
    public routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this.buscar();
  }

  buscar(): void {
    this.mensajeEstado = 'Buscando en servidor...';
    this.peliculasService.buscarPeliculas(this.terminoBusqueda).subscribe({
      next: (resultados) => {
        this.peliculas = resultados;
        this.mensajeEstado = resultados.length === 0 ? 'No se encontraron películas.' : '';
      },
      error: (err) => {
        console.error('Error HTTP al consultar Express/Ngrok:', err);
        this.mensajeEstado = 'Error de conexión con el servidor (revisa Ngrok/Express).';
      },
    });
  }

  guardarFavorito(pelicula: Pelicula): void {
    this.peliculasService.agregarFavorito(pelicula);
  }

  esFavorito(id: number): boolean {
    return this.peliculasService.esFavorito(id);
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView();
    sideDrawer.showDrawer();
  }
}