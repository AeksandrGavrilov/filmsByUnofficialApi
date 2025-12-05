import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { Films, FilmsCollectionResponse } from '../interfaces/interfaces';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class GetFilmsByGenreService {
  http = inject(HttpClient);
  API_URL = environment.API_URL;

  headers = new HttpHeaders({
    'X-API-KEY': environment.API_KEY,
    accept: 'application/json',
  });

  getFilmsByGenre(
    genreId: number,
    page: number = 1
  ): Observable<FilmsCollectionResponse> {
    return this.http
      .get<FilmsCollectionResponse>(
        `${this.API_URL}/v2.2/films?genres=${genreId}&order=RATING&type=ALL&ratingFrom=0&ratingTo=10&yearFrom=1000&yearTo=3000&page=${page}`,
        { headers: this.headers }
      )
      .pipe(
        tap((response) => {
          console.log(`Получена коллекция по жанру ${genreId}`, response);
        }),
        catchError((error) => {
          console.log('Поиск по жанрам не удался', error);
          return of({ total: 0, totalPages: 0, items: [] });
        })
      );
  }
  getFilmsCollection(genreId: number, page: number = 1): Observable<Films[]> {
    return this.getFilmsByGenre(genreId).pipe(
      map((respones) => {
        return respones.items;
      })
    );
  }
}
