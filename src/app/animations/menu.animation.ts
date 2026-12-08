import { animate, state, style, transition, trigger } from '@angular/animations';

export const menuLateral = trigger('menuLateral', [
    state('cerrado', style({ transform: 'translateX(-100%)' })),
    state('abierto', style({ transform: 'translateX(0)' })),
    transition('cerrado <=> abierto', animate('250ms ease-in-out'))
]);