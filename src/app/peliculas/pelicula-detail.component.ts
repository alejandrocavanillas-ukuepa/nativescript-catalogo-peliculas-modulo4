import { Component, ElementRef, OnInit, ViewChild } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { RouterExtensions } from "@nativescript/angular";
import { GestureEventData, View, Color, isAndroid, Application, ImageSource } from "@nativescript/core";
import * as camera from "@nativescript/camera";
import * as SocialShare from "@nativescript/social-share";
import { PeliculasService, Pelicula } from "../servicios/peliculas.services";

declare var android: any;

@Component({
    selector: "ns-pelicula-detail",
    standalone: false,
    templateUrl: "./pelicula-detail.component.html"
})
export class PeliculaDetailComponent implements OnInit {
    @ViewChild("iconoFavorito", { static: false }) iconoFavorito!: ElementRef;
    pelicula: Pelicula | undefined;
    esFavorita: boolean = false;
    fotoCapturada: ImageSource | null = null;

    constructor(
        private route: ActivatedRoute,
        private peliculasService: PeliculasService,
        private routerExtensions: RouterExtensions
    ) {}

    ngOnInit(): void {
        const id = +this.route.snapshot.params.id;
        this.pelicula = this.peliculasService.getPeliculaById(id);
    }

    onBackTap(): void {
        this.routerExtensions.back();
    }

    // 1. Social Share: Compartir contenido de tipo TEXTO
    compartirTexto(): void {
        const titulo = this.pelicula?.titulo || "esta película";
        const mensaje = `¡Te recomiendo ver "${titulo}" desde mi Catálogo de Películas en NativeScript!`;
        SocialShare.shareText(mensaje, "Compartir Película");
    }

    // 2. Camera: Tomar fotografía con la cámara del dispositivo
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
            this.mostrarToast("Foto capturada correctamente");
        } catch (error) {
            console.error("Error al usar la cámara:", error);
            this.mostrarToast("No se pudo capturar la foto");
        }
    }

    // 3. Social Share: Compartir contenido de tipo IMAGEN (la foto tomada por la cámara)
    compartirImagenCamara(): void {
        if (this.fotoCapturada) {
            SocialShare.shareImage(this.fotoCapturada, `Reseña fotográfica de ${this.pelicula?.titulo || "Película"}`);
        } else {
            this.mostrarToast("Primero toma una foto con la cámara");
        }
    }

    onDoubleTapFavorito(args: any): void {
        this.esFavorita = !this.esFavorita;
        const vista = args.object as View;

        vista.animate({
            rotate: this.esFavorita ? 360 : 0,
            scale: { x: 1.4, y: 1.4 },
            backgroundColor: new Color(this.esFavorita ? "#FFF8DC" : "#FFFFFF"),
            duration: 400
        }).then(() => {
            return vista.animate({
                scale: { x: 1.0, y: 1.0 },
                duration: 200
            });
        });

        this.mostrarToast(this.esFavorita ? "¡Agregada a Favoritos!" : "Quitada de Favoritos");
    }

    onLongPressFavorito(args: any): void {
        const vista = args.object as View;
        vista.animate({
            rotate: 20,
            duration: 100
        }).then(() => vista.animate({ rotate: -20, duration: 100 }))
          .then(() => vista.animate({ rotate: 0, duration: 100 }));

        this.mostrarToast("Gesto Long Press detectado en la estrella");
    }

    mostrarToast(mensaje: string): void {
        if (isAndroid) {
            const context = Application.android.context;
            android.widget.Toast.makeText(context, mensaje, android.widget.Toast.LENGTH_SHORT).show();
        }
    }
}