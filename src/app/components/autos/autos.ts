import { Component, inject, OnInit, signal } from '@angular/core';
import { AutosCard } from '../../services/autos-card';

@Component({
  selector: 'app-autos',
  imports: [],
  templateUrl: './autos.html',
  styleUrl: './autos.css',
})
export class Autos implements OnInit {

  private autosService = inject(AutosCard)

  listaMarcas = signal<any[]>([]);
  modelosActuales = signal<any[]>([]);
  marcaSeleccionadaNombre = signal<string>('');
  cargandoModelos = signal<boolean>(false);

  private cacheModelos = new Map<string | number, any[]>();

  ngOnInit(): void {
      this.cargarMarcas()
  }

  cargarMarcas(){
    this.autosService.getMarcas().subscribe({
      next : (data) => {
        this.listaMarcas.set(data.data || data);
      },
      error: (err) => console.log('Error cargando marcas', err)
    });
  }

  abrirModalModelos(marcaId: string | number, marcaNombre: string) {
    this.marcaSeleccionadaNombre.set(marcaNombre);
    this.modelosActuales.set([]);

    if(this.cacheModelos.has(marcaId)) {
      console.log(`Modelos de ${marcaNombre} cargados desde la CACHE`);

      this.modelosActuales.set(this.cacheModelos.get(marcaId) || []);
      return;
    }

    console.log(`Consultado a la API los modelos de ${marcaNombre}...`)
    this.cargandoModelos.set(true);

    this.autosService.getModelosPorMarca(`${marcaId}`).subscribe({
      next: (data) => {
        const modelos = data.data || data;

        this.modelosActuales.set(modelos);

        this.cacheModelos.set(marcaId, modelos);

        this.cargandoModelos.set(false);
      },
      error: (err) => {
        console.error('Error cargando modelos ',err);
        this.cargandoModelos.set(false);
      }
    });
  }
}
