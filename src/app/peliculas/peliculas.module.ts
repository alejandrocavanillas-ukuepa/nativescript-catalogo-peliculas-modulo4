import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptFormsModule, registerElement } from "@nativescript/angular";
import { PeliculasRoutingModule } from './peliculas-routing.module';
import { PeliculasListComponent } from './peliculas-list.component';
import { PeliculaDetailComponent } from './pelicula-detail.component';
import { PeliculaFormComponent } from "./pelicula-form.component";
import { TituloValidoDirective } from "./validadores/titulo-valido.directive";

registerElement("PullToRefresh", () => require("@nativescript-community/ui-pulltorefresh").PullToRefresh);

@NgModule({
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule,
    PeliculasRoutingModule
  ],
  declarations: [
    PeliculasListComponent,
    PeliculaDetailComponent,
    PeliculaFormComponent,
    TituloValidoDirective
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class PeliculasModule {}