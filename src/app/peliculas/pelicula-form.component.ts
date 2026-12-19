import * as camera from '@nativescript/camera';
import * as SocialShare from '@nativescript/social-share';
import { ImageSource } from '@nativescript/core';
import { Component } from "@angular/core";
import { RouterExtensions } from "@nativescript/angular";
import { isAndroid, Application } from "@nativescript/core";
import { PeliculasService, Pelicula } from "../servicios/peliculas.services";

declare var android: any;

@Component({
    selector: "ns-pelicula-form",
    standalone: false ,
    templateUrl: "./pelicula-form.component.html"
})
export class PeliculaFormComponent {
    nuevaPelicula: Pelicula = {
        id: 0,
        director: "",
        titulo: "",
        genero: "",
        anio: 2026,
        sinopsis: ""
    };

    constructor(
        private peliculasService: PeliculasService,
        private routerExtensions: RouterExtensions
    ) {}

    guardarPelicula(): void {
        this.nuevaPelicula.id = Date.now();
        this.peliculasService.agregarPelicula(this.nuevaPelicula); // Asegúrate de tener este método en tu servicio

        if (isAndroid) {
            const context = Application.android.context;
            android.widget.Toast.makeText(context, "Película guardada con éxito", android.widget.Toast.LENGTH_SHORT).show();
        }

        this.routerExtensions.back();
    }

    onBackTap(): void {
        this.routerExtensions.back();
    }

    fotoCapturada: ImageSource | null = null;

    async tomarFoto(): Promise<void> {
        try {
            await camera.requestPermissions();
            const imageAsset = await camera.takePicture({
                width: 800,
                height: 600,
                keepAspectRatio: true,
                saveToGallery: false
            });
            this.fotoCapturada = await ImageSource.fromAsset(imageAsset);
        } catch (error) {
            console.error('Error al capturar foto con cámara:', error);
        }
    }

    compartirImagen(): void {
        if (this.fotoCapturada) {
            SocialShare.shareImage(
                this.fotoCapturada,
                `Portada de ${this.nuevaPelicula?.titulo || 'Nueva Película'}`
            );
        }
    }
    
}