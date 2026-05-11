import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Categorie } from '../models/livre.model';

@Injectable({ providedIn: 'root' })
export class CategorieService {
  private apiUrl = 'http://localhost:5000/api/categories';

  constructor(private http: HttpClient) {}

  getCategories(): Observable<Categorie[]> {
    return this.http.get<Categorie[]>(this.apiUrl);
  }

  createCategorie(cat: any): Observable<Categorie> {
    return this.http.post<Categorie>(this.apiUrl, cat);
  }

  updateCategorie(id: string, cat: any): Observable<Categorie> {
    return this.http.put<Categorie>(`${this.apiUrl}/${id}`, cat);
  }

  deleteCategorie(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}