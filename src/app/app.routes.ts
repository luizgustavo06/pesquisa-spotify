import { Routes } from '@angular/router';
import { Search } from './pages/search/search';
import { AlbumDetail } from './pages/album-detail/album-detail';
import { ArtistDetail } from './pages/artist-detail/artist-detail';


export const routes: Routes = [
    {
        path: '',//rota principal
        component: Search
    },
    {
        path: 'artist/:id', // Rota para detalhes do artista
        component: ArtistDetail
    },
    {
        path: 'album/:id', // Rota para detalhes do álbum
        component: AlbumDetail
    }
];