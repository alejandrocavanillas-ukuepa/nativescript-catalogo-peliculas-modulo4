import { Component, OnInit, NgZone, ViewChild, ElementRef  } from '@angular/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Application, Page, Dialogs, isAndroid } from '@nativescript/core';
import { RouterExtensions } from '@nativescript/angular';
import { PeliculasService, Pelicula } from '../servicios/peliculas.services';

declare var android: any;

@Component({
  standalone: false,
  selector: 'ns-peliculas-list',
  templateUrl: './peliculas-list.component.html',
  styleUrls: ['./peliculas-list.component.css']
})
export class PeliculasListComponent implements OnInit {
  @ViewChild('listaPeliculas', { static: false }) listaPeliculas!: ElementRef<any>;

  peliculas: Pelicula[] = [];
  peliculasFiltradas: Pelicula[] = [];
  terminoBusqueda: string = '';

  constructor(
    private moviesService: PeliculasService,
    private routerExtensions: RouterExtensions,
    private page: Page,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    // Cargamos las peliculas existentes. Esta acción debería realizarse conectandose a una base de datos o un servicio API.
    this.cargarPeliculas();

    // Recarga todas las películas cada vez que vuelves a esta pantalla
    this.page.on(Page.navigatingToEvent, () => {
      this.cargarPeliculas();
    });
    }

  cargarPeliculas(): void {
    this.peliculas = this.moviesService.getPeliculas() || [];
    this.filtrarPeliculas(this.terminoBusqueda);
  }

 filtrarPeliculas(valor: any): void {
    const textoCrudo = typeof valor === 'string' ? valor : (valor?.value ?? this.terminoBusqueda ?? '');
    const tituloValidado = String(textoCrudo).trim().toLowerCase();

    if (tituloValidado === '') {
      this.peliculasFiltradas = [...this.peliculas];
    } else {
      this.peliculasFiltradas = this.peliculas.filter(p =>
        p.titulo.toLowerCase().includes(tituloValidado)
      );
    }

    // Forzamos el repintado nativo del ListView en Android
    if (this.listaPeliculas?.nativeElement) {
      this.listaPeliculas.nativeElement.refresh();
    }
  }

  onItemTap(pelicula: Pelicula): void {
    this.routerExtensions.navigate(['/peliculas/detalle', pelicula.id]);
  }

  // 2. Pull to Refresh: agrega una película nueva aleatoria desde el servicio
  onPullToRefresh(args: any): void {
    const pullRefresh = args.object;

    setTimeout(() => {
      this.zone.run(() => {
        const estrenos = [
          { titulo: 'Duna: Parte Dos', director: 'Denis Villeneuve', genero: 'Ciencia Ficción', anio: 2024, sinopsis: 'Paul Atreides se une a los Fremen en busca de venganza.', imagen: 'https://m.media-amazon.com/images/M/MV5BNWIyNmU5MGYtZDZmNi00ZjAwLWJlYjgtZTc0ZGIxMDE4ZGYwXkEyXkFqcGc@._V1_.jpg' },
          { titulo: 'Oppenheimer', director: 'Christopher Nolan', genero: 'Drama', anio: 2023, sinopsis: 'La historia del físico J. Robert Oppenheimer y el Proyecto Manhattan.', imagen: 'https://m.media-amazon.com/images/I/81brPaDt5uL._AC_UF894,1000_QL80_.jpg' },
          { titulo: 'Spider-Man: Across the Spider-Verse', director: 'Joaquim Dos Santos', genero: 'Animación', anio: 2023, sinopsis: 'Miles Morales viaja a través del multiverso.', imagen: 'https://m.media-amazon.com/images/M/MV5BNThiZjA3MjItZGY5Ni00ZmJhLWEwN2EtOTBlYTA4Y2E0M2ZmXkEyXkFqcGc@._V1_.jpg' },
        ];
        const aleatoria = estrenos[Math.floor(Math.random() * estrenos.length)];

        const nueva: Pelicula = {
          id: Date.now(),
          titulo: aleatoria.titulo,
          director: aleatoria.director,
          genero: aleatoria.genero,
          anio: aleatoria.anio,
          sinopsis: aleatoria.sinopsis,
          imagen: aleatoria.imagen
        };

        this.moviesService.agregarPelicula(nueva);

        const actuales = [...(this.moviesService.getPeliculas() || [])];
        this.peliculas = actuales;
        this.filtrarPeliculas(this.terminoBusqueda);

        this.mostrarToast(`Nueva película agregada: ${nueva.titulo}`);
        pullRefresh.refreshing = false;
        });
    }, 600);

    }

  // 3. Diálogo Action para modificar el atributo "genero" de la película
  cambiarGenero(pelicula: Pelicula): void {
    Dialogs.action({
      title: 'Cambiar género',
      message: `Selecciona el nuevo género para "${pelicula.titulo}":`,
      cancelButtonText: 'Cancelar',
      actions: ['Acción', 'Ciencia Ficción', 'Comedia', 'Drama', 'Terror', 'Animación']
    }).then((resultado: string) => {
      if (resultado && resultado !== 'Cancelar') {
        pelicula.genero = resultado;
        if (this.listaPeliculas?.nativeElement) {
          this.listaPeliculas.nativeElement.refresh();
        }
        this.mostrarToast(`Género actualizado a: ${resultado}`);
      }
    });
  }

  mostrarToast(mensaje: string): void {
    if (isAndroid) {
      const context = Application.android.context;
      android.widget.Toast.makeText(context, mensaje, android.widget.Toast.LENGTH_SHORT).show();
    }
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView();
    sideDrawer.showDrawer();
  }
}