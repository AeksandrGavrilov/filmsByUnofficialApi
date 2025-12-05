import { Component, inject, OnInit } from '@angular/core';
import {
  CdkConnectedOverlay,
  CdkOverlayOrigin,
  Overlay,
} from '@angular/cdk/overlay';
import { CdkMenu, CdkMenuItem } from '@angular/cdk/menu';
import { GetGenresApiService } from '../../services/get-genres-api.service';
import { GenreInterface } from '../../interfaces/interfaces';
import { catchError, of } from 'rxjs';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { GetFilmsService } from '../../services/get-films.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [
    CdkMenu,
    CdkMenuItem,
    CdkConnectedOverlay,
    CdkOverlayOrigin,
    DialogModule,
    ButtonModule,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  standalone: true,
})
export class HeaderComponent implements OnInit {
  isModalvisible: boolean = false;
  cdkOverlay = inject(Overlay);
  genresService = inject(GetGenresApiService);
  films250Service = inject(GetFilmsService);
  router = inject(Router);
  menuItems: GenreInterface[] = [];

  ngOnInit(): void {
    this.loadGenres();
  }
  toggleMenu(): void {
    this.isModalvisible = !this.isModalvisible;
  }
  closeMenu(): void {
    this.isModalvisible = false;
  }
  loadGenres(): void {
    this.genresService
      .getGenres()
      .pipe(
        catchError((error) => {
          console.error('Жанры не загружены', error);
          return of([]);
        })
      )
      .subscribe((genres) => {
        this.menuItems = genres;
      });
  }
  selectGenre(genre: GenreInterface): void {
    console.log('Выбран жанр', genre.genre);
    this.closeMenu();
    this.router.navigate(['/search'], {
      queryParams: { genre: genre.id },
    });
  }

  getFilms(): void {
    console.log('Навигация на /top250');
    this.router.navigate(['/top250']).then((success) => {
      console.log('Навигация успешна:', success);
    });
  }
}
