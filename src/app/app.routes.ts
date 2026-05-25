import { Routes } from '@angular/router';
import { Peliculas } from './components/peliculas/peliculas';
import { Inicio } from './components/inicio/inicio';
import { Autos } from './components/autos/autos';
import { Conversor } from './components/conversor/conversor';
import { Translate } from './components/translate/translate';
import { GenerarQr } from './components/generar-qr/generar-qr';

export const routes: Routes = [
    { path: '', component: Inicio, },
    { path: 'peliculas', component: Peliculas } ,
    { path: 'autos', component: Autos},
    { path: 'conversor', component: Conversor},
    { path: 'transcripcion', component: Translate},
    { path: 'generarQrs', component: GenerarQr}
];