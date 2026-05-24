import { Component, signal } from '@angular/core';
import { TranslateService } from '../../services/translate-service';
import { text } from 'stream/consumers';

@Component({
  selector: 'app-translate',
  imports: [],
  templateUrl: './translate.html',
  styleUrl: './translate.css',
})
export class Translate {

  texto = signal<string>('Mensaje por defecto al cargar la pagina. Por favor ingrese una oracion');
  vozElegida = signal<string>('alloy')

  audioUrl = signal<string | null>(null);
  cargando = signal<boolean>(false);

  constructor(private ttsService: TranslateService){ }

  generarAudio(){
    this.cargando.set(true);

    if(this.audioUrl()) {
      URL.revokeObjectURL(this.audioUrl()!);
    }

    this.ttsService.convertirTexto(this.texto(), this.vozElegida()).subscribe({
      next: (blob) => {
        const urlTemporal = URL.createObjectURL(blob);
        this.audioUrl.set(urlTemporal);
        this.cargando.set(false);
      },
      error: (err) => {
        console.error('Error generando el audio', err);
        this.cargando.set(false);
      }
    })
  }

}
