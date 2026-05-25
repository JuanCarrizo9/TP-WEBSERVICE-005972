import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class QrcodeService {
  private apiUrl = 'https://qr57.p.rapidapi.com/generate'
  private apiHost = 'qr57.p.rapidapi.com'
  private apiKey = '2ece34a321msh55a5ea93f2974a7p1810aajsna2ccdafafa06'

  constructor (private http: HttpClient){ }

  public generarQr(texto: string): Observable<any>{
    const headers = new HttpHeaders({
      'x-rapidapi-key': this.apiKey,
      'x-rapidapi-host': this.apiHost,
      'Content-Type': 'application/json'
    });

    const body = {
      text: texto,
      format: 'PNG',
      size: [300, 300]
    };
    return this.http.post(this.apiUrl, body, {headers})
  }
}
