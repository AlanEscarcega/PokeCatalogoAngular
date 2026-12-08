import { Component, computed, input, output } from '@angular/core';
import { DecimalPipe, TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap';
import { Pokemon } from '../../interfaces/pokemon.interface';

const COLORES_TIPO: Record<string, string> = {
  normal: '#A8A77A', fire: '#EE8130', water: '#6390F0', electric: '#F7D02C',
  grass: '#7AC74C', ice: '#96D9D6', fighting: '#C22E28', poison: '#A33EA1',
  ground: '#E2BF65', flying: '#A98FF3', psychic: '#F95587', bug: '#A6B91A',
  rock: '#B6A136', ghost: '#735797', dragon: '#6F35FC', dark: '#705746',
  steel: '#B7B7CE', fairy: '#D685AD'
};

@Component({
  selector: 'app-tarjeta',
  imports: [DecimalPipe, TitleCasePipe, RouterLink, NgbTooltip],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css'
})
export class Tarjeta {
  pokemon = input.required<Pokemon>();
  quitar = output<number>();

  numero = computed(() => '#' + String(this.pokemon().id).padStart(4, '0'));
  colorPrincipal = computed(() => this.colorDe(this.pokemon().tipos[0]));

  // Estado según la experiencia base
  estado = computed(() => {
    const exp = this.pokemon().experiencia;
    if (exp === null) return { texto: 'Sin datos', clase: 'text-bg-secondary' };
    if (exp >= 200) return { texto: 'Élite', clase: 'text-bg-danger' };
    if (exp >= 100) return { texto: 'Veterano', clase: 'text-bg-warning' };
    return { texto: 'Novato', clase: 'text-bg-success' };
  });

  colorDe(tipo: string): string {
    return COLORES_TIPO[tipo] ?? '#8a8a8a';
  }
}