import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../services/api.service';
import { PaginaPokemon, Pokemon } from '../../interfaces/pokemon.interface';
import { Tarjeta } from '../tarjeta/tarjeta';
import { listaAnimacion, salidaTarjeta } from '../../animations/lista.animation';

@Component({
  selector: 'app-lista',
  imports: [Tarjeta, NgbPagination],
  templateUrl: './lista.html',
  animations: [listaAnimacion, salidaTarjeta]
})
export class Lista implements OnInit {
  private api = inject(ApiService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private destroyRef = inject(DestroyRef);

  readonly porPagina = 20;

  pokemones = signal<Pokemon[]>([]);
  cargando = signal(true);
  error = signal<string | null>(null);

  pagina = signal(1);
  total = signal(0);
  totalPaginas = computed(() => Math.ceil(this.total() / this.porPagina));

  busqueda = signal('');
  modoBusqueda = signal(false);
  filtrados = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();
    if (!texto) return this.pokemones();
    return this.pokemones().filter(p => p.nombre.includes(texto) || String(p.id) === texto);
  });

  ngOnInit(): void {
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
      const numero = Math.max(1, Number(params.get('pagina')) || 1);
      this.cargarPagina(this.api.getAll(numero), numero);
    });
  }

  private cargarPagina(fuente$: Observable<PaginaPokemon>, numero: number): void {
    this.cargando.set(true);
    this.error.set(null);
    this.modoBusqueda.set(false);

    fuente$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: datos => {
        this.pokemones.set(datos.pokemones);
        this.total.set(datos.total);
        this.pagina.set(numero);
        this.cargando.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.cargando.set(false);
      }
    });
  }

  irAPagina(n: number): void {
    this.router.navigate([], { queryParams: { pagina: n }, queryParamsHandling: 'merge' });
  }

  quitar(id: number): void {
    this.pokemones.update(lista => lista.filter(p => p.id !== id));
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