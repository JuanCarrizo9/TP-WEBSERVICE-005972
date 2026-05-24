import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TranslateService {

  private apiUrl = 'https://open-ai-text-to-speech1.p.rapidapi.com/';
  private apiKey = '2ece34a321msh55a5ea93f2974a7p1810aajsna2ccdafafa06';
  private apiHost = 'open-ai-text-to-speech1.p.rapidapi.com'

  constructor(private http: HttpClient){ }

  public convertirTexto(texto: string, voz: string): Observable<Blob> {
    const headers = new HttpHeaders({
      'x-rapidapi-key':  this.apiKey,
      'x-rapidapi-host': this.apiHost,
      'Content-Type': 'application/json'
    });

    const body = {
      model: 'tts-1',
      input: texto,
      voice: voz
    }

    return this.http.post(this.apiUrl, body, { headers, responseType: 'blob'})
  }
}
