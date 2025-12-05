import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import {
  FilterApiResponseInterface,
  GenreInterface,
} from '../interfaces/interfaces';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class GetGenresApiService {
  apiUrl = environment.API_URL;
  http = inject(HttpClient);

  headers = new HttpHeaders({
    'X-API-KEY': environment.API_KEY,
    accept: 'application/json',
  });

  getGenres(): Observable<GenreInterface[]> {
    return this.http
      .get<FilterApiResponseInterface>(`${this.apiUrl}/v2.2/films/filters`, {
        headers: this.headers,
      })
      .pipe(
        map((response: FilterApiResponseInterface) => response.genres),
        catchError((error) => {
          console.error('Жанры не получены', error);
          return of([]);
        })
      );
  }
}
