import { Component } from '@angular/core';
import serviceBase64 from '../../service/service.base64';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent {

  constructor(private _serviceBase64: serviceBase64) {}

  public archivoSeleccionado: File | null = null;

  onFileSelected(event: any): void {
    this.archivoSeleccionado = event.target.files[0] || null;
  }

  enviarArchivo(): void {
  if (this.archivoSeleccionado) {
    const nombreReal = this.archivoSeleccionado.name;
    this._serviceBase64.convertirArchivoBase64(this.archivoSeleccionado)
      .then((base64String: string) => {
        return this._serviceBase64.enviarArchivoBase64(nombreReal, base64String);
      })
      .then(() => {
        alert('Archivo enviado exitosamente.');
      })
      .catch((error: any) => {
        console.error('Error al enviar el archivo:', error);
        alert('Error al enviar el archivo. Por favor, inténtalo de nuevo.');
      });
  }
}

}
