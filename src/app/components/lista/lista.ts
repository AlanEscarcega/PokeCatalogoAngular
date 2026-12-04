import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Observable } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { PaginaPokemon, Pokemon } from '../../interfaces/pokemon.interface';
import { Tarjeta } from '../tarjeta/tarjeta';

@Component({
  selector: 'app-lista',
  imports: [Tarjeta],
  templateUrl: './lista.html',
  styleUrl: './lista.css'
})
export class Lista implements OnInit {
  private api = inject(ApiService);
  private destroyRef = inject(DestroyRef);
  private porPagina = 20;

  // Estados principales
  pokemones = signal<Pokemon[]>([]);
  cargando = signal(true);
  error = signal<string | null>(null);

  // Paginación
  pagina = signal(1);
  total = signal(0);
  siguiente = signal<string | null>(null);
  anterior = signal<string | null>(null);
  totalPaginas = computed(() => Math.ceil(this.total() / this.porPagina));

  // Buscador
  busqueda = signal('');
  modoBusqueda = signal(false);
  filtrados = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();
    if (!texto) return this.pokemones();
    return this.pokemones().filter(p => p.nombre.includes(texto) || String(p.id) === texto);
  });

  ngOnInit(): void {
    this.cargarPagina(this.api.getAll(1), 1);
  }

  private cargarPagina(fuente$: Observable<PaginaPokemon>, numero: number): void {
    this.cargando.set(true);
    this.error.set(null);
    this.modoBusqueda.set(false);

    fuente$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: datos => {
        this.pokemones.set(datos.pokemones);
        this.total.set(datos.total);
        this.siguiente.set(datos.siguiente);
        this.anterior.set(datos.anterior);
        this.pagina.set(numero);
        this.cargando.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.cargando.set(false);
      }
    });
  }

  irSiguiente(): void {
    const enlace = this.siguiente();
    if (enlace) this.cargarPagina(this.api.getPagina(enlace), this.pagina() + 1);
  }

  irAnterior(): void {
    const enlace = this.anterior();
    if (enlace) this.cargarPagina(this.api.getPagina(enlace), this.pagina() - 1);
  }

  actualizarBusqueda(evento: Event): void {
    this.busqueda.set((evento.target as HTMLInputElement).value);
  }

  buscarEnApi(): void {
    const texto = this.busqueda().trim();
    if (!texto) return;

    this.cargando.set(true);
    this.error.set(null);

    this.api.getById(texto).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: pokemon => {
        this.pokemones.set([pokemon]);
        this.modoBusqueda.set(true);
        this.cargando.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.cargando.set(false);
      }
    });
  }

  volverAlCatalogo(): void {
    this.busqueda.set('');
    this.cargarPagina(this.api.getAll(this.pagina()), this.pagina());
  }
}