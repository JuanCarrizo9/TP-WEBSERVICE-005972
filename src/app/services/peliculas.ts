import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Peliculas {

  private baseUrl = 'https://imdb236.p.rapidapi.com/api/imdb';
  private apiKey = '2ece34a321msh55a5ea93f2974a7p1810aajsna2ccdafafa06';
  private apiHost = 'imdb236.p.rapidapi.com';

  constructor(private http: HttpClient){}

  private getRequest(endpoint: string): Observable<any>{
    const headers = new HttpHeaders({
      'x-rapidapi-key': this.apiKey,
      'x-rapidapi-host': this.apiHost
    });

    return this.http.get(`${this.baseUrl}/${endpoint}`,{ headers });
  }

  buscarPeliculas(nombre: string): Observable<any> {
    return this.getRequest(`search?originalTitle=${nombre}`)
  }

  getDetallesPelicula(id: string): Observable<any>{
    return this.getRequest(`title/${id}`);
  }
}
