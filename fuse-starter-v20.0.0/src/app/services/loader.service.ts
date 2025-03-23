import { Injectable, TemplateRef } from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { LoaderComponent } from '../modules/common/loader/loader.component';

@Injectable({
  providedIn: 'root',
})
export class LoaderService {
  private overlayRef: OverlayRef;
  private componentRef: any;

  constructor(
    private overlay: Overlay
  ) {}

  show(message: string = 'Procesando...') {
    if (!this.overlayRef) {
      this.overlayRef = this.overlay.create({
        hasBackdrop: true,
        backdropClass: 'bg-black/50',
        positionStrategy: this.overlay
          .position()
          .global()
          .centerHorizontally()
          .centerVertically(),
      });
    }

    // Crea un portal para el componente LoaderComponent
    const loaderPortal = new ComponentPortal(LoaderComponent);

    // Adjunta el portal al overlay
    this.componentRef = this.overlayRef.attach(loaderPortal);

    // Pasa el mensaje al componente
    this.componentRef.instance.message = message;

  }

  changeMessage(message: string){
    this.componentRef.instance.message = message;
  }

  hide() {
    if (this.overlayRef) {
      this.overlayRef.detach(); // Oculta el loader
    }
  }
}