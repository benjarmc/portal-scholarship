import { Component } from '@angular/core';
import { MatSpinner } from '@angular/material/progress-spinner';
@Component({
  selector: 'app-loader',
  imports: [
    MatSpinner
  ],
  standalone: true,
  template: `
    <div class="loader-container">
      <mat-spinner class="black" diameter="80"></mat-spinner>
      <p class="loader-text">{{ message }}</p>
    </div>
  `,
  styles: [
    `
      .loader-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
      }
      .loader-text {
        margin-top: 16px;
        font-size: 25px;
        color:rgb(255, 255, 255);
      }

      
    `,
  ],
})
export class LoaderComponent {
  message: string = 'Procesando...'; // Texto por defecto
  spinnerColor: string = 'primary'
}