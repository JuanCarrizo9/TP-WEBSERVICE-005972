import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AutosCard {

  private baseUrl = 'https://car-specs.p.rapidapi.com/v2/cars'; 
  private apiKey = '2ece34a321msh55a5ea93f2974a7p1810aajsna2ccdafafa06'; // Es la misma clave que usaste en IMDb
  private apiHost = 'car-specs.p.rapidapi.com';

  constructor(private http: HttpClient){}

  private getRequest(endpoint: string): Observable<any>{
    const headers = new HttpHeaders({
      'x-rapidapi-key': this.apiKey,
      'x-rapidapi-host': this.apiHost
    });
    return this.http.get(`${this.baseUrl}/${endpoint}`,{headers});
  }

  getMarcas(): Observable<any>{
    return this.getRequest('makes');
  }

  getModelosPorMarca(marcaId: string | number):Observable<any>{
    return this.getRequest(`makes/${marcaId}/models`);
  }
}
