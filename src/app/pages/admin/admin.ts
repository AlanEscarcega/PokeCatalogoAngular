import { Component, signal } from '@angular/core';

interface RegistroEntrenador {
  id: number;
  entrenador: string;
  favorito: string;
  region: string;
  notas: string;
}

interface Aviso {
  texto: string;
  tipo: 'success' | 'danger';
}

@Component({
  selector: 'app-admin',
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {
  hayCambios = false;

  registros = signal<RegistroEntrenador[]>([]);
  aviso = signal<Aviso | null>(null);

  marcarCambios(): void {
    this.hayCambios = true;
    this.aviso.set(null);
  }

  guardar(form: HTMLFormElement): void {
    const datos = new FormData(form);
    const registro: RegistroEntrenador = {
      id: Date.now(),
      entrenador: String(datos.get('entrenador') ?? '').trim(),
      favorito: String(datos.get('favorito') ?? '').trim(),
      region: String(datos.get('region') ?? ''),
      notas: String(datos.get('notas') ?? '').trim()
    };

    if (!registro.entrenador || !registro.favorito) {
      this.aviso.set({ texto: 'Completa el nombre del entrenador y su Pokémon favorito.', tipo: 'danger' });
      return;
    }

    this.registros.update(lista => [registro, ...lista]);
    form.reset();
    this.hayCambios = false;
    this.aviso.set({ texto: 'Registro guardado correctamente.', tipo: 'success' });
  }

  quitar(id: number): void {
    this.registros.update(lista => lista.filter(r => r.id !== id));
  }
}