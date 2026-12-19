import '@angular/compiler';
import { leerAhoraReducer, initialState, agregarLeerAhora } from '../app/store/leer-ahora.reducer';
import { Pelicula } from '../app/servicios/peliculas.services';

describe('LeerAhora Reducer (Redux)', () => {
  const peliculaMock: Pelicula = {
    id: 1,
    titulo: 'Dune: Parte Dos',
    director: 'Denis Villeneuve',
    anio: 2024,
    genero: 'Ciencia Ficción',
    sinopsis: 'Paul Atreides se une a Chani y los Fremen.',
    imagen: 'https://ejemplo.com'
  } as Pelicula;

  it('debe devolver el estado inicial vacío ante una acción desconocida', () => {
    const accionDesconocida = { type: '[Test] Accion Desconocida' } as any;
    const estado = leerAhoraReducer(undefined, accionDesconocida);

    expect(estado).toEqual(initialState);
    expect(estado.length).toBe(0);
  });

  it('debe agregar una película nueva a la lista de Leer Ahora', () => {
    const accion = agregarLeerAhora({ pelicula: peliculaMock });
    const estado = leerAhoraReducer(initialState, accion);

    expect(estado.length).toBe(1);
    expect(estado[0].id).toBe(1);
    expect(estado[0].titulo).toEqual('Dune: Parte Dos');
  });

  it('no debe duplicar una película si ya existe en el estado', () => {
    const estadoConPelicula: Pelicula[] = [peliculaMock];
    const accion = agregarLeerAhora({ pelicula: peliculaMock });
    const estado = leerAhoraReducer(estadoConPelicula, accion);

    expect(estado.length).toBe(1);
  });
});