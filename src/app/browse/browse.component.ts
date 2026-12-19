import { Component, OnInit } from "@angular/core";
import { RadSideDrawer } from "nativescript-ui-sidedrawer";
import { Application } from "@nativescript/core";
import { registerElement } from "@nativescript/angular";
import { GoogleMap, MapReadyEvent, MapView, MarkerOptions } from "@nativescript/google-maps";

registerElement("MapView", () => MapView);

@Component({
    selector: "Browse",
    standalone: false,
    templateUrl: "./browse.component.html"
})
export class BrowseComponent implements OnInit {
    ngOnInit(): void {}

    onDrawerButtonTap(): void {
        const sideDrawer = <RadSideDrawer>Application.getRootView();
        sideDrawer.showDrawer();
    }

    onMapReady(event: any): void {
        const map: GoogleMap = event.map;

        const markerOptions: MarkerOptions = {
            position: { lat: 25.7904, lng: -108.9859 },
            title: "Cine Principal - Los Mochis",
            snippet: "Cartelera de estrenos disponible"
        };

        map.addMarker(markerOptions);
    }
}