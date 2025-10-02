import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { SpotifyService } from '../../core/services/spotify';

@Component({
  selector: 'app-album-detail',
  standalone: true,
  imports: [RouterLink, DatePipe], // Importa o DatePipe para formatar datas e durações
  templateUrl: './album-detail.html',
  styleUrl: './album-detail.scss'
})
export class AlbumDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private spotifyService = inject(SpotifyService);

  // Signals
  public album = signal<any | null>(null);
  public isLoading = signal(true);
  public errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    const albumId = this.route.snapshot.paramMap.get('id');

    if (albumId) {
      this.spotifyService.getAlbum(albumId).subscribe({
        next: (albumDetails) => {
          this.album.set(albumDetails);
          this.isLoading.set(false);
        },
        error: (err) => {
          console.error(err);
          this.errorMessage.set('Não foi possível carregar os detalhes do álbum.');
          this.isLoading.set(false);
        }
      });
    }
  }
}