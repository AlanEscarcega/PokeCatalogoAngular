import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {
  NgbCollapse,
  NgbDropdown,
  NgbDropdownItem,
  NgbDropdownMenu,
  NgbDropdownToggle,
  NgbModal
} from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from './services/auth.service';
import { ModalConfirmar } from './components/modal-confirmar/modal-confirmar';
import { menuLateral } from './animations/menu.animation';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet, RouterLink, RouterLinkActive,
    NgbCollapse, NgbDropdown, NgbDropdownToggle, NgbDropdownMenu, NgbDropdownItem
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
  animations: [menuLateral]
})
export class App {
  auth = inject(AuthService);
  private router = inject(Router);
  private modal = inject(NgbModal);

  menuCerrado = true;
  lateralAbierto = signal(false);

  cerrarMenu(): void {
    this.menuCerrado = true;
  }

  cerrarLateral(): void {
    this.lateralAbierto.set(false);
  }

  confirmarCierre(): void {
    const ref = this.modal.open(ModalConfirmar, { centered: true });
    ref.componentInstance.titulo = 'Cerrar sesión';
    ref.componentInstance.mensaje = '¿Seguro que quieres cerrar tu sesión?';
    ref.componentInstance.textoBoton = 'Cerrar sesión';

    ref.result.then(
      () => {
        this.auth.logout();
        this.cerrarMenu();
        this.cerrarLateral();
        this.router.navigate(['/inicio']);
      },
      () => { } // canceló
    );
  }
}