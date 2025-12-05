import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FilmsGridComponent } from '../films-grid/films-grid.component';
import { ActivatedRoute } from '@angular/router';
import { GetFilmsByGenreService } from '../../services/get-films-by-genre.service';
import { Films } from '../../interfaces/interfaces';
import { Subscription } from 'rxjs';
import { PaginationComponent } from '../pagination/pagination.component';

@Component({
  selector: 'app-search-by-genre',
  imports: [FilmsGridComponent, PaginationComponent],
  templateUrl: './search-by-genre.component.html',
  styleUrl: './search-by-genre.component.scss',
})
export class SearchByGenreComponent implements OnInit, OnDestroy {
  searchFilmsByGenre = inject(GetFilmsByGenreService);
  route = inject(ActivatedRoute);

  films: Films[] = [];
  genreId: number | null = null;
  currentPage = 1;
  totalPages = 1;

  routeSub?: Subscription;

  ngOnInit(): void {
    this.routeSub = this.route.queryParamMap.subscribe((params) => {
      const genreIdParam = params.get('genre');

      if (genreIdParam) {
        this.currentPage = 1;
        this.genreId = Number(genreIdParam);
        console.log(
          'Идет загрузка фильмов по жанру:',
          this.genreId,
          'Номер страницы',
          this.currentPage
        );
        this.loadFilms();
      }
    });
  }
  ngOnDestroy(): void {
    this.routeSub?.unsubscribe();
  }
  loadFilms(): void {
    if (this.genreId === null) {
      console.log('Выбран "нулевой" жанр');
      return;
    }
    this.searchFilmsByGenre
      .getFilmsByGenre(this.genreId, this.currentPage)
      .subscribe({
        next: (respones) => {
          console.log('Получены фильмы по жанру:', respones);
          this.films = respones.items;
          this.totalPages = respones.totalPages;
        },
        error: (error) => {
          console.log('Не удалось загрузить фильмы по жанру', error);
        },
      });
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadFilms();
  }
}
