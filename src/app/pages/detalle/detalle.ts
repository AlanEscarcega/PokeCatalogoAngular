import { Component, DestroyRef, effect, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DecimalPipe, TitleCasePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Pokemon } from '../../interfaces/pokemon.interface';


const NOMBRES_STAT: Record<string, string> = {
  hp: 'PS',
  attack: 'Ataque',
  defense: 'Defensa',
  'special-attack': 'At. especial',
  'special-defense': 'Def. especial',
  speed: 'Velocidad'
};

@Component({
  selector: 'app-detalle',
  imports: [DecimalPipe, TitleCasePipe, RouterLink],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css'
})
export class Detalle {
  private api = inject(ApiService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  // Llega desde la ruta /catalogo/:id gracias a withComponentInputBinding()
  id = input.required<string>();

  pokemon = signal<Pokemon | null>(null);
  cargando = signal(true);
  error = signal<string | null>(null);

  constructor() {
    // Se vuelve a ejecutar cada vez que cambia el id (por ejemplo, con los botones anterior/siguiente)
    effect(() => {
      const numero = +this.id();
      this.cargar(numero);
    });
  }

  private cargar(numero: number): void {
    this.cargando.set(true);
    this.error.set(null);
    this.pokemon.set(null);

    if (!Number.isInteger(numero) || numero <= 0) {
      this.error.set('El identificador de la URL no es válido.');
      this.cargando.set(false);
      return;
    }

    this.api.getById(numero).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: p => {
        this.pokemon.set(p);
        this.cargando.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.cargando.set(false);
      }
    });
  }

  nombreStat(nombre: string): string {
    return NOMBRES_STAT[nombre] ?? nombre;
  }

  porcentaje(valor: number): number {
    return Math.min(100, Math.round((valor / 255) * 100));
  }

  volver(): void {
    this.router.navigate(['/catalogo']);
  }
}