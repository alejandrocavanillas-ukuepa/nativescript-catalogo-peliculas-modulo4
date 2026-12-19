import { createAction, createReducer, on, props } from '@ngrx/store';
import { Pelicula } from '../servicios/peliculas.services';

export const agregarLeerAhora = createAction(
  '[Favoritos] Agregar a Leer Ahora',
  props<{ pelicula: Pelicula }>()
);

export const initialState: Pelicula[] = [];

export const leerAhoraReducer = createReducer(
  initialState,
  on(agregarLeerAhora, (state, { pelicula }) => {
    const existe = state.some(p => p.id === pelicula.id);
    return existe ? state : [...state, pelicula];
  })
);
