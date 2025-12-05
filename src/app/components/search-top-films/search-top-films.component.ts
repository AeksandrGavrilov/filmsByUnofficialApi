import { Component, inject, OnInit } from '@angular/core';
import { FilmsGridComponent } from '../films-grid/films-grid.component';
import { GetFilmsService } from '../../services/get-films.service';
import { Films, FilmsCollectionResponse } from '../../interfaces/interfaces';
import { CdkContextMenuTrigger } from '@angular/cdk/menu';
import { PaginationComponent } from '../pagination/pagination.component';

@Component({
  selector: 'app-search-top-films',
  imports: [FilmsGridComponent, CdkContextMenuTrigger, PaginationComponent],
  standalone: true,
  templateUrl: './search-top-films.component.html',
  styleUrl: './search-top-films.component.scss',
})
export class SearchTopFilmsComponent implements OnInit {
  films250Service = inject(GetFilmsService);

  films: Films[] = [];
  currentPage = 1;
  totalPages = 1;

  ngOnInit(): void {
    console.log('Нажата кнопка "Получить фильмы"');
    this.loadFilms(this.currentPage);
  }

  loadFilms(page: number): void {
    this.films250Service.getObjectCollection(page).subscribe({
      next: (response: FilmsCollectionResponse) => {
        console.log('Получена коллекция фильмов', response);
        this.films = response.items;
        this.totalPages = response.totalPages;
        this.currentPage = page;
      },
      error: (error) => {
        console.error('Ошибка загрузки фильмов', error);
      },
    });
  }

  onPageChanges(page: number): void {
    this.loadFilms(page);
  }
}
