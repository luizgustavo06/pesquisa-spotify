import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SpotifyService } from '../../core/services/spotify';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [FormsModule, RouterLink], // Importamos FormsModule para usar o ngModel
  templateUrl: './search.html',
  styleUrl: './search.scss'
})
export class Search {
  private spotifyService = inject(SpotifyService);

  // --- Signals para gerenciar o estado do componente ---

  // Signal para o campo de busca (ligado ao input com ngModel)
  public searchQuery = signal('');

  // Signal para armazenar os resultados da busca
  public searchResults = signal<any[]>([]);

  // Signal para controlar o estado de carregamento (loading)
  public isLoading = signal(false);

  // Signal para mensagens de erro
  public errorMessage = signal<string | null>(null);

  // --- Métodos do Componente ---

  public onSearch(): void {
    // Não faz a busca se o campo estiver vazio
    if (this.searchQuery().trim() === '') {
      this.searchResults.set([]);
      return;
    }

    // Ativa o estado de carregamento e limpa resultados/erros anteriores
    this.isLoading.set(true);
    this.searchResults.set([]);
    this.errorMessage.set(null);

    // Chama o serviço para buscar os artistas
    this.spotifyService.searchArtists(this.searchQuery()).subscribe({
      next: (results) => {
        this.searchResults.set(results); // Sucesso: atualiza o signal de resultados
        this.isLoading.set(false); // Desativa o carregamento
      },
      error: (err) => {
        console.error('Erro ao buscar artistas:', err);
        this.errorMessage.set('Erro ao buscar artistas. Tente novamente mais tarde.');
        this.isLoading.set(false); // Desativa o carregamento
      }
    });
  }
}