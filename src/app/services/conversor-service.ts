import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ConversorService {

  private baseUrl = 'https://api.apilayer.com/currency_data/';
  private apiKey = '9OYKGXkWZ0oniRVUES45UXwl7FuIdVQw';

  constructor(private http: HttpClient){};
  
  public getRequest(monedaOrigen: string, monedaDestino: string, cantidad: number): Observable<any>{
    const headers = new HttpHeaders({
      'apikey': this.apiKey
    });
    return this.http.get(`${this.baseUrl}convert?to=${monedaDestino}&from=${monedaOrigen}&amount=${cantidad}`, {headers}
  )}
    
  public getListMonedas(): Observable<any> {
    const headers = new HttpHeaders({
      'apikey': this.apiKey
    })
    return this.http.get(`${this.baseUrl}list`, {headers});
  }
  


}
