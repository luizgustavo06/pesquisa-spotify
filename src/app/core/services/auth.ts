import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { tap, map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

// Interface para tipar a resposta da API de token
interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private token: string | null = null; // Aqui guardaremos o token

  private clientId = environment.spotify.clientId;
  private clientSecret = environment.spotify.clientSecret;

  public getToken(): Observable<string | null> {
    // Se já temos o token, retorna ele dentro de um Observable usando 'of'
    if (this.token) {
      return of(this.token);
    }

    const tokenUrl = 'https://accounts.spotify.com/api/token';
    const body = new HttpParams()
      .set('grant_type', 'client_credentials')
      .set('client_id', this.clientId)
      .set('client_secret', this.clientSecret);
    const headers = new HttpHeaders()
      .set('Content-Type', 'application/x-www-form-urlencoded');

    // Se não temos o token, faz a chamada HTTP
    return this.http.post<TokenResponse>(tokenUrl, body.toString(), { headers }).pipe(
      // O 'tap' nos permite executar um "efeito colateral", como guardar o token
      tap(response => {
        if (response) {
          this.token = response.access_token;
        }
      }),
      // O 'map' transforma o resultado para retornar APENAS a string do token
      map(response => response?.access_token || null)
    );
  }
}