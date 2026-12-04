import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private clave = 'pokecatalogo-sesion';

    isLoggedIn = signal(localStorage.getItem(this.clave) === 'true');

    login(usuario: string, password: string): boolean {
        const ok = usuario.trim() === 'admin' && password === '1234';
        if (ok) {
            localStorage.setItem(this.clave, 'true');
            this.isLoggedIn.set(true);
        }
        return ok;
    }

    logout(): void {
        localStorage.removeItem(this.clave);
        this.isLoggedIn.set(false);
    }
}