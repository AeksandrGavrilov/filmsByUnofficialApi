import { Routes } from '@angular/router';
import { SearchTopFilmsComponent } from './components/search-top-films/search-top-films.component';
import { SearchByGenreComponent } from './components/search-by-genre/search-by-genre.component';

export const routes: Routes = [
  {
    path: 'top250',
    component: SearchTopFilmsComponent,
  },
  {
    path: 'search',
    component: SearchByGenreComponent,
  },
];
