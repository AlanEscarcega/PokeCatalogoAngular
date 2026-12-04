import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, forkJoin, map, of, switchMap, throwError } from 'rxjs';
import {
    PaginaPokemon,
    Pokemon,
    PokemonDetalle,
    RespuestaLista
} from '../interfaces/pokemon.interface';

@Injectable({ providedIn: 'root' })
export class ApiService {
    private http = inject(HttpClient);
    private url = 'https://pokeapi.co/api/v2/pokemon';
    private porPagina = 20;

    // Lista por número de página (1, 2, 3...)
    getAll(pagina = 1): Observable<PaginaPokemon> {
        const offset = (pagina - 1) * this.porPagina;
        return this.getPagina(`${this.url}?limit=${this.porPagina}&offset=${offset}`);
    }

    // Lista a partir de un enlace completo (next / previous de la API)
    getPagina(enlace: string): Observable<PaginaPokemon> {
        return this.http.get<RespuestaLista>(enlace).pipe(
            switchMap(resp => {
                const peticiones = resp.results.map(p => this.http.get<PokemonDetalle>(p.url));
                const detalles$ = peticiones.length ? forkJoin(peticiones) : of([] as PokemonDetalle[]);

                return detalles$.pipe(
                    map(detalles => ({
                        total: resp.count,
                        siguiente: resp.next,
                        anterior: resp.previous,
                        pokemones: detalles.map(d => this.transformar(d))
                    }))
                );
            }),
            catchError(err => this.manejarError(err))
        );
    }

    // Un Pokémon por id o por nombre
    getById(idONombre: number | string): Observable<Pokemon> {
        const clave = String(idONombre).trim().toLowerCase();
        return this.http.get<PokemonDetalle>(`${this.url}/${clave}`).pipe(
            map(d => this.transformar(d)),
            catchError(err => this.manejarError(err))
        );
    }

    // Convierte la respuesta cruda de la API al modelo de la tarjeta
    private transformar(d: PokemonDetalle): Pokemon {
        return {
            id: d.id,
            nombre: d.name,
            imagen: d.sprites.other['official-artwork'].front_default ?? d.sprites.front_default ?? '',
            tipos: d.types.map(t => t.type.name),
            altura: d.height / 10,
            peso: d.weight / 10,
            experiencia: d.base_experience,
            habilidades: d.abilities.map(a => ({ nombre: a.ability.name, oculta: a.is_hidden })),
            estadisticas: d.stats.map(s => ({ nombre: s.stat.name, valor: s.base_stat }))
        };
    }

    private manejarError(err: HttpErrorResponse) {
        console.error(err);
        const mensaje = err.status === 404
            ? 'No se encontró ningún Pokémon con ese dato.'
            : 'No se pudo obtener la información de la PokéAPI. Intenta de nuevo más tarde.';
        return throwError(() => new Error(mensaje));
    }
}