// Servicio para el manejo de las películas

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { API_CONFIG } from '../config/api.config';

export interface Pelicula {
  id: number;
  titulo: string;
  director: string;
  anio: number;
  genero: string;
  sinopsis: string;
  imagen?: string;
}

@Injectable({
  providedIn: 'root'
})
export class PeliculasService {
  private peliculas: Pelicula[] = [
    {
      id: 1,
      titulo: 'Los juegos del hambre: amanecer en la cosecha',
      director: 'Francis Lawrence',
      anio: 2026,
      genero: 'Ciencia Ficción',
      sinopsis: 'Sigue a un joven Haymitch Abernathy (16 años) del Distrito 12 durante los 50º Juegos del Hambre (el Segundo Vasallaje de los Veinticinco), ambientada 24 años antes de la historia de Katniss Everdeen.',
      imagen: 'https://pimcore-content.cinepolis.com/assets/Mexico/Tickets/Movies/LosJuegosDelHambreAmanecerEnLaCosecha/Es/720X1022_5.jpg'
    },
    {
      id: 2,
      titulo: 'Robot Salvaje',
      director: 'Chris Sanders',
      anio: 2024,
      genero: 'Animación / Aventura',
      sinopsis: 'Un robot llamado Roz naufraga en una isla deshabitada y debe aprender a adaptarse al entorno y cuidar a un ganso huérfano.',
      imagen: 'https://m.media-amazon.com/images/M/MV5BNTMwYzNhZTUtYWYyNy00NWVjLTg2NjItMzQ3YzlkYjM1NjQ4XkEyXkFqcGc@._V1_.jpg'
    },
    {
      id: 3,
      titulo: 'Interestelar',
      director: 'Christopher Nolan',
      anio: 2014,
      genero: 'Ciencia Ficción / Drama',
      sinopsis: 'Un grupo de exploradores viaja a través de un agujero de gusano en el espacio para asegurar la supervivencia de la humanidad.',
      imagen: 'https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_.jpg'
    }
  ];

  // Estado reactivo para los Favoritos
  private favoritosSubject = new BehaviorSubject<Pelicula[]>([]);
  favoritos$ = this.favoritosSubject.asObservable();

  constructor(private http: HttpClient) {}

  // Consulta HTTP GET con querystring hacia Ngrok -> Express
  buscarPeliculas(query: string = ''): Observable<Pelicula[]> {
    const headers = new HttpHeaders({ 'ngrok-skip-browser-warning': 'true' });
    let params = new HttpParams();
    if (query.trim()) {
      params = params.set('q', query.trim());
    }
    return this.http.get<Pelicula[]>(`${API_CONFIG.ngrokUrl}/peliculas`, { headers, params });
  }

  // Gestión de Favoritos
  agregarFavorito(pelicula: Pelicula): void {
    const actuales = this.favoritosSubject.value;
    if (!actuales.some(p => p.id === pelicula.id)) {
      this.favoritosSubject.next([...actuales, pelicula]);
    }
  }

  esFavorito(id: number): boolean {
    return this.favoritosSubject.value.some(p => p.id === id);
  }

  // Métodos originales conservados para no romper el resto de tu app
  getPeliculas(): Pelicula[] {
    return this.peliculas;
  }

  getPeliculaById(id: number): Pelicula | undefined {
    return this.peliculas.find(m => m.id === id);
  }

  agregarPelicula(pelicula: Pelicula): void {
    this.peliculas.unshift(pelicula);
  }
}