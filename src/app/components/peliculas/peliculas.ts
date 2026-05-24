import { Component, OnInit, inject, signal } from '@angular/core';
import { Peliculas as PeliculasService } from '../../services/peliculas'

@Component({
  selector: 'app-peliculas',
  imports: [],
  templateUrl: './peliculas.html',
  styleUrl: './peliculas.css',
})
export class Peliculas implements OnInit {

  private peliculasService = inject(PeliculasService);

  peliculasLista = signal<any[]>([])
  cargando = signal(false);

  ngOnInit() {
      this.realizarBusqueda('Batman');
  }

  realizarBusqueda(termino: string) {
    if(!termino) return;

    this.cargando.set(true);

    this.peliculasService.buscarPeliculas(termino).subscribe({
      next: (data) => {
        console.log('Respuesta de IMDb: ', data);

        this.peliculasLista.set(data.results || data);

        this.cargando.set(false);
      },
      error: (err) => {
        console.error('Error al traer los datos: ', err)
        this.cargando.set(false);
      }
    })
  }
}
