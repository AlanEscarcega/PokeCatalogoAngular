import { animate, query, stagger, style, transition, trigger } from '@angular/animations';

// Entrada escalonada de las tarjetas
export const listaAnimacion = trigger('listaAnimacion', [
    transition('* => *', [
        query(
            ':enter',
            [
                style({ opacity: 0, transform: 'translateY(20px)' }),
                stagger(80, animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })))
            ],
            { optional: true }
        )
    ])
]);

// Salida al presionar "Quitar": se desvanece y se reduce
export const salidaTarjeta = trigger('salidaTarjeta', [
    transition(':leave', [
        animate('250ms ease-in', style({ opacity: 0, transform: 'scale(0.8)' }))
    ])
]);