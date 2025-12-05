import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { Films, FilmsCollectionResponse } from '../interfaces/interfaces';

@Injectable({
  providedIn: 'root',
})
export class GetFilmsService {
  http = inject(HttpClient);
  API_URL = environment.API_URL;

  headers = new HttpHeaders({
    'X-API-KEY': environment.API_KEY,
    accept: 'application/json',
  });

  getObjectCollection(page: number = 1): Observable<FilmsCollectionResponse> {
    return this.http
      .get<FilmsCollectionResponse>(
        `${this.API_URL}/v2.2/films/collections?type=TOP_250_MOVIES&page=${page}`,
        { headers: this.headers }
      )
      .pipe(
        catchError((error) => {
          console.error('Фильмы не получены', error);
          return of({ total: 0, totalPages: 0, items: [] });
        })
      );
  }

  getFilmsCollection(page: number = 1): Observable<Films[]> {
    return this.getObjectCollection().pipe(map((response) => response.items));
  }
}
