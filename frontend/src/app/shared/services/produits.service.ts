import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProduitsService {

  private apiUrl = 'http://localhost:3000/produits';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  ajouterProduit(data: { design: string; prix: number; quantite: number }): Observable<any> {
    return this.http.post(this.apiUrl, data, { headers: this.getHeaders() });
  }

  listerProduits(tri?: string): Observable<any> {
    const url = tri ? `${this.apiUrl}?tri=${tri}` : this.apiUrl;
    return this.http.get(url, { headers: this.getHeaders() });
  }

  modifierProduit(numProduit: string, data: { design?: string; prix?: number; quantite?: number }): Observable<any> {
    return this.http.put(`${this.apiUrl}/${numProduit}`, data, { headers: this.getHeaders() });
  }

  supprimerProduit(numProduit: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${numProduit}`, { headers: this.getHeaders() });
  }

  rechercherProduits(q: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/search?q=${q}`, { headers: this.getHeaders() });
  }
}