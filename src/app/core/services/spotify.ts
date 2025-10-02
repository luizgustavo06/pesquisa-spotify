import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { switchMap, map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { AuthService } from './auth';

const SPOTIFY_API_URL = 'https://api.spotify.com/v1';

@Injectable({
  providedIn: 'root',
})
export class SpotifyService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  searchArtists(query: string) {
    return this.authService.getToken().pipe(
      switchMap((token) => {
        // Agora 'token' é uma string ou nulo
        if (!token) {
          // Se não conseguiu obter o token, retorna um array vazio
          return of([]);
        }

        const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
        const url = `${SPOTIFY_API_URL}/search?q=${query}&type=artist&limit=10`;

        return this.http.get(url, { headers });
      }),
      map((res: any) => res?.artists?.items || []),
      catchError((err) => {
        console.error('Erro no SpotifyService:', err);
        // Em caso de erro, retorna um array vazio para não quebrar a aplicação
        return of([]);
      })
    );
  }
  getArtist(id: string) {
    return this.authService.getToken().pipe(
      switchMap((token) => {
        if (!token) return of(null);

        const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
        const url = `${SPOTIFY_API_URL}/artists/${id}`;

        return this.http.get(url, { headers });
      })
    );
  }

  getArtistAlbums(id: string) {
    return this.authService.getToken().pipe(
      switchMap((token) => {
        if (!token) return of(null);

        const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
        const url = `${SPOTIFY_API_URL}/artists/${id}/albums?limit=20`;

        return this.http.get(url, { headers });
      }),
      map((res: any) => res?.items || [])
    );
  }

getAlbum(id: string) {
  return this.authService.getToken().pipe(
    switchMap(token => {
      if (!token) return of(null);

      const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
      const url = `${SPOTIFY_API_URL}/albums/${id}`;

      return this.http.get(url, { headers });
    })
  );
}
}
