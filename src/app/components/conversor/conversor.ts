import { Component, inject, OnInit, signal } from '@angular/core';
import { ConversorService } from '../../services/conversor-service';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-conversor',
  imports: [DecimalPipe],
  templateUrl: './conversor.html',
  styleUrl: './conversor.css',
})
export class Conversor implements OnInit{

  listaMonedas = signal<string[]>([]);
  cargandoMonedas = signal<boolean>(true);

  cantidad = signal<number>(1);
  monedaOrigen = signal<string>('USD');
  monedaDestino = signal<string>('ARS');

  resultado = signal<number | null>(null);
  cargandoConversion = signal<boolean>(false);

  constructor(private conversorService: ConversorService){}

  ngOnInit(): void {
      this.conversorService.getListMonedas().subscribe({
        next: (data) => {
          if (data && data.currencies) {
            const codigosMonedas = Object.keys(data.currencies);

            this.listaMonedas.set(codigosMonedas);
          }
          this.cargandoMonedas.set(false);
        },
        error: (error) => {
          console.error('Error cargando la lista de monedas:', error);
          this.cargandoMonedas.set(false);
        }
      })
  }

  realizarConversion(){
    this.cargandoConversion.set(true);

    this.conversorService.getRequest(this.monedaOrigen(), this.monedaDestino(), this.cantidad())
    .subscribe({
      next: (data) => {
        if(data && data.result) {
          this.resultado.set(data.result);
        }
        this.cargandoConversion.set(false);
      },
      error: (error) => {
        console.error('Error en la conversion:', error);
        this.cargandoConversion.set(false);
      }
    })
  }
}
