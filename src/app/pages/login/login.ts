import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);

  error = signal('');

  entrar(usuario: string, password: string): void {
    if (this.auth.login(usuario, password)) {
      this.error.set('');
      this.router.navigate(['/admin']);
    } else {
      this.error.set('Usuario o contraseña incorrectos.');
    }
  }
}