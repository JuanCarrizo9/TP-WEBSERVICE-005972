import { Component, signal } from '@angular/core';
import { QrcodeService } from '../../services/qrcode-service';

@Component({
  selector: 'app-generar-qr',
  imports: [],
  templateUrl: './generar-qr.html',
  styleUrl: './generar-qr.css',
})
export class GenerarQr {

  texto = signal<string>('https://github.com/JuanCarrizo9');
  qrBase64 = signal<string | null>(null);
  cargando = signal<boolean>(false);

  constructor(private qrService: QrcodeService){ }

  crearQr(){
    this.cargando.set(true);

    this.qrService.generarQr(this.texto()).subscribe({
      next: (respuesta) => {
        console.log('Respuesta de la API:', respuesta)
        if(respuesta && respuesta.data_url) {
          this.qrBase64.set(respuesta.data_url);
        }
        this.cargando.set(false);
      },
      error: (err) => {
        console.error('Error generando QR: ', err);
        this.cargando.set(false)
      }
    })
  }
}
