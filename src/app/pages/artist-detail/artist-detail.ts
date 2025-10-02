import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { DecimalPipe } from '@angular/common'; 
import { SpotifyService } from '../../core/services/spotify';

@Component({
  selector: 'app-artist-detail',
  standalone: true,
  imports: [RouterLink, DecimalPipe], 
  templateUrl: './artist-detail.html', 
  styleUrl: './artist-detail.scss' 
})
export class ArtistDetail implements OnInit { 
  private route = inject(ActivatedRoute);
  private spotifyService = inject(SpotifyService);

  // Signals para o estado do componente
  public artist = signal<any | null>(null);
  public albums = signal<any[]>([]);
  public isLoading = signal(true);
  public errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    // Pega o 'id' da URL
    const artistId = this.route.snapshot.paramMap.get('id');

    if (artistId) {
      // Usa forkJoin para fazer as duas chamadas de API em paralelo
      forkJoin({
        artistDetails: this.spotifyService.getArtist(artistId),
        artistAlbums: this.spotifyService.getArtistAlbums(artistId)
      }).subscribe({
        next: ({ artistDetails, artistAlbums }) => {
          this.artist.set(artistDetails);
          this.albums.set(artistAlbums);
          this.isLoading.set(false);
        },
        error: (err) => {
          console.error(err);
          this.errorMessage.set('Não foi possível carregar os detalhes do artista.');
          this.isLoading.set(false);
        }
      });
    }
  }
}