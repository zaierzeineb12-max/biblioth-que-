import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Livre } from '../models/livre.model';

@Injectable({ providedIn: 'root' })
export class LivreService {
  private apiUrl = 'http://localhost:5000/api/livres';

  constructor(private http: HttpClient) {}

  getLivres(search?: string, categorie?: string): Observable<Livre[]> {
    let params = new HttpParams();
    if (search) params = params.set('search', search);
    if (categorie) params = params.set('categorie', categorie);
    return this.http.get<Livre[]>(this.apiUrl, { params });
  }

  getLivreById(id: string): Observable<Livre> {
    return this.http.get<Livre>(`${this.apiUrl}/${id}`);
  }

  createLivre(livre: any): Observable<Livre> {
    return this.http.post<Livre>(this.apiUrl, livre);
  }

  updateLivre(id: string, livre: any): Observable<Livre> {
    return this.http.put<Livre>(`${this.apiUrl}/${id}`, livre);
  }

  deleteLivre(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}