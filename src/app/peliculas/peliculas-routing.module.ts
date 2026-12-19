import { NgModule } from "@angular/core";
import { Routes } from "@angular/router";
import { NativeScriptRouterModule } from "@nativescript/angular";
import { PeliculasListComponent } from "./peliculas-list.component";
import { PeliculaDetailComponent } from "./pelicula-detail.component";
import { PeliculaFormComponent } from "./pelicula-form.component";

const routes: Routes = [
    { path: "", component: PeliculasListComponent },
    { path: "agregar", component: PeliculaFormComponent },
    { path: "detalle/:id", component: PeliculaDetailComponent }
];

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule]
})
export class PeliculasRoutingModule {}