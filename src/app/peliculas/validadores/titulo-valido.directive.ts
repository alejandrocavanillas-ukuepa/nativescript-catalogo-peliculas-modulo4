import { Directive, Input } from "@angular/core";
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from "@angular/forms";

@Directive({
    selector: "[tituloValido]",
    standalone: false,
    providers: [
        {
            provide: NG_VALIDATORS,
            useExisting: TituloValidoDirective,
            multi: true
        }
    ]
})
export class TituloValidoDirective implements Validator {
    @Input("tituloValido") minLength: number = 4;

    validate(control: AbstractControl): ValidationErrors | null {
        const valor = (control.value || "").toString().trim();

        if (valor.length > 0 && valor.length < this.minLength) {
            return {
                tituloCorto: {
                    requerido: this.minLength,
                    actual: valor.length
                }
            };
        }

        return null; // Válido
    }
}