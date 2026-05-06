import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-ajout',
  imports: [FormsModule, CommonModule],
  templateUrl: './ajout.html',
  styleUrl: './ajout.css'
})
export class Ajout {

  design = '';
  prix: number | null = null;
  quantite: number | null = null;

  message = '';
  messageType: 'succes' | 'erreur' | '' = '';
  chargement = false;

  private apiUrl = 'http://localhost:3000/produits';

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  soumettre() {
    if (!this.design.trim() || this.prix === null || this.quantite === null) {
      this.message = 'Veuillez remplir tous les champs.';
      this.messageType = 'erreur';
      return;
    }
    if (this.prix <= 0) {
      this.message = 'Le prix doit être supérieur à 0.';
      this.messageType = 'erreur';
      return;
    }
    if (this.quantite < 0) {
      this.message = 'La quantité ne peut pas être négative.';
      this.messageType = 'erreur';
      return;
    }

    this.chargement = true;
    this.message = '';
    this.cdr.detectChanges();

    this.http.post<any>(this.apiUrl, {
      design: this.design.trim(),
      prix: this.prix,
      quantite: this.quantite
    }, { headers: this.getHeaders() }).subscribe({
      next: (res) => {
        console.log('Réponse ajout:', res);
        this.chargement = false;
        if (res?.success === true) {
          this.message = 'Insertion réussie';
          this.messageType = 'succes';
          this.reinitialiser();
        } else {
          this.message = res?.message || 'Insertion échouée';
          this.messageType = 'erreur';
        }
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Erreur ajout:', err);
        this.chargement = false;
        this.message = 'Insertion échouée';
        this.messageType = 'erreur';
        this.cdr.detectChanges();
      }
    });
  }

  reinitialiser() {
    this.design = '';
    this.prix = null;
    this.quantite = null;
  }
}