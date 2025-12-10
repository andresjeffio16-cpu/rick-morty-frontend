import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Character } from './models';

@Injectable({
  providedIn: 'root'
})
export class RickMortyService {
  private apiUrl = 'http://localhost:8080/api/characters';

  constructor(private http: HttpClient) { }

  getCharacters(name: string = ''): Observable<Character[]> {
    const url = name ? `${this.apiUrl}?name=${name}` : this.apiUrl;
    return this.http.get<Character[]>(url);
  }
}
