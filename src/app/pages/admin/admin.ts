import { Component, signal } from '@angular/core';

interface RegistroEntrenador {
  entrenador: string;
  favorito: string;
  region: string;
  notas: string;
}

@Component({
  selector: 'app-admin',
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {
  hayCambios = false;

  registros = signal<RegistroEntrenador[]>([]);
  mensaje = signal('');

  marcarCambios(): void {
    this.hayCambios = true;
    this.mensaje.set('');
  }

  guardar(form: HTMLFormElement): void {
    const datos = new FormData(form);
    const registro: RegistroEntrenador = {
      entrenador: String(datos.get('entrenador') ?? '').trim(),
      favorito: String(datos.get('favorito') ?? '').trim(),
      region: String(datos.get('region') ?? ''),
      notas: String(datos.get('notas') ?? '').trim()
    };

    if (!registro.entrenador || !registro.favorito) {
      this.mensaje.set('Completa el nombre del entrenador y su Pokémon favorito.');
      return;
    }

    this.registros.update(lista => [registro, ...lista]);
    form.reset();
    this.hayCambios = false;
    this.mensaje.set('Registro guardado correctamente.');
  }
}