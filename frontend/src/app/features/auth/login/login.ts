import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email = '';
  password = '';
  message = '';

  constructor(private http: HttpClient, private router: Router) {}

  seConnecter() {
    this.http.post<any>('http://localhost:3000/auth/login', {
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res) => {
        if (res.success) {
          // Sauvegarder le token
          localStorage.setItem('token', res.access_token);
          // Vérifier que le token est bien sauvegardé avant de naviguer
          const tokenVerif = localStorage.getItem('token');
          console.log('Token sauvegardé:', tokenVerif ? 'OUI' : 'NON');
          // Naviguer vers ajout après confirmation
          this.router.navigate(['/ajout']);
        } else {
          this.message = res.message;
        }
      },
      error: () => {
        this.message = 'Erreur de connexion au serveur';
      }
    });
  }
}