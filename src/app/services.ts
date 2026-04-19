import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Character } from './character.model';

@Injectable({
  providedIn: 'root',
})
export class CharacterService {
API_URL = 'https://69e51432cfa9394db8daaf9d.mockapi.io/roles/list';
 constructor(private http: HttpClient) {}

getCharacters(): Observable<Character[]> {
    return this.http.get<Character[]>(this.API_URL);
  }
}
