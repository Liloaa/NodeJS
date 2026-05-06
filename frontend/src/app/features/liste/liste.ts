import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-liste',
  imports: [FormsModule, CommonModule],
  templateUrl: './liste.html',
  styleUrl: './liste.css'
})
export class Liste implements OnInit {

  produits: any[] = [];
  message = '';
  messageType: 'succes' | 'erreur' | '' = '';
  chargement = false;
  recherche = '';
  triActuel = '';

  enEdition: string | null = null;
  editDesign = '';
  editPrix: number | null = null;
  editQuantite: number | null = null;

  private apiUrl = 'http://localhost:3000/produits';

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  ngOnInit() {
    this.chargerProduits();
  }

  chargerProduits() {
    this.chargement = true;
    this.cdr.detectChanges();
    const url = this.triActuel ? `${this.apiUrl}?tri=${this.triActuel}` : this.apiUrl;

    this.http.get<any>(url, { headers: this.getHeaders() }).subscribe({
      next: (res) => {
        console.log('Réponse liste:', res);
        this.produits = res?.data || [];
        this.chargement = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Erreur liste:', err);
        this.chargement = false;
        this.afficherMessage('Erreur de connexion au serveur', 'erreur');
        this.cdr.detectChanges();
      }
    });
  }

  changerTri(tri: string) {
    this.triActuel = tri;
    this.chargerProduits();
  }

  rechercherProduits() {
    if (!this.recherche.trim()) {
      this.chargerProduits();
      return;
    }
    this.chargement = true;
    this.http.get<any>(`${this.apiUrl}/search?q=${this.recherche.trim()}`, { headers: this.getHeaders() }).subscribe({
      next: (res) => {
        this.produits = res?.data || [];
        this.chargement = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.chargement = false;
        this.cdr.detectChanges();
      }
    });
  }

  activerEdition(produit: any) {
    this.enEdition = produit.numProduit;
    this.editDesign = produit.design;
    this.editPrix = produit.prix;
    this.editQuantite = produit.quantite;
    this.message = '';
  }

  annulerEdition() {
    this.enEdition = null;
    this.editDesign = '';
    this.editPrix = null;
    this.editQuantite = null;
  }

  sauvegarderEdition(numProduit: string) {
    if (!this.editDesign.trim() || this.editPrix === null || this.editQuantite === null) {
      this.afficherMessage('Tous les champs sont obligatoires.', 'erreur');
      return;
    }
    if (this.editPrix <= 0) {
      this.afficherMessage('Le prix doit être supérieur à 0.', 'erreur');
      return;
    }
    if (this.editQuantite < 0) {
      this.afficherMessage('La quantité ne peut pas être négative.', 'erreur');
      return;
    }

    this.http.put<any>(`${this.apiUrl}/${numProduit}`, {
      design: this.editDesign.trim(),
      prix: this.editPrix,
      quantite: this.editQuantite
    }, { headers: this.getHeaders() }).subscribe({
      next: (res) => {
        if (res?.success === true) {
          this.afficherMessage('Modification réussie', 'succes');
          this.annulerEdition();
          this.chargerProduits();
        } else {
          this.afficherMessage(res?.message || 'Modification échouée', 'erreur');
        }
        this.cdr.detectChanges();
      },
      error: () => {
        this.afficherMessage('Modification échouée', 'erreur');
        this.cdr.detectChanges();
      }
    });
  }

  supprimerProduit(numProduit: string, design: string) {
    if (!confirm(`Voulez-vous vraiment supprimer "${design}" ?`)) return;

    this.http.delete<any>(`${this.apiUrl}/${numProduit}`, { headers: this.getHeaders() }).subscribe({
      next: (res) => {
        if (res?.success === true) {
          this.afficherMessage('Suppression réussie', 'succes');
          this.chargerProduits();
        } else {
          this.afficherMessage(res?.message || 'Suppression échouée', 'erreur');
        }
        this.cdr.detectChanges();
      },
      error: () => {
        this.afficherMessage('Suppression échouée', 'erreur');
        this.cdr.detectChanges();
      }
    });
  }

  afficherMessage(msg: string, type: 'succes' | 'erreur') {
    this.message = msg;
    this.messageType = type;
    this.cdr.detectChanges();
    setTimeout(() => {
      this.message = '';
      this.messageType = '';
      this.cdr.detectChanges();
    }, 5000);
  }

  get montantTotal(): number {
    return this.produits.reduce((acc, p) => acc + (p.montant || 0), 0);
  }
}