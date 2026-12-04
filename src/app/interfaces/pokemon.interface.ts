// Elemento de la lista que regresa /pokemon?limit=&offset=
export interface PokemonResumen {
    name: string;
    url: string;
}

// Respuesta del endpoint de lista
export interface RespuestaLista {
    count: number;
    next: string | null;
    previous: string | null;
    results: PokemonResumen[];
}

// Respuesta del endpoint de detalle /pokemon/{id}
export interface PokemonDetalle {
    id: number;
    name: string;
    height: number;
    weight: number;
    sprites: {
        front_default: string | null;
        other: {
            'official-artwork': {
                front_default: string | null;
            };
        };
    };
    types: {
        slot: number;
        type: { name: string; url: string };
    }[];
}

// Modelo limpio que usa la tarjeta
export interface Pokemon {
    id: number;
    nombre: string;
    imagen: string;
    tipos: string[];
    altura: number;
    peso: number;
}

// Página ya armada que entrega el servicio a la lista
export interface PaginaPokemon {
    total: number;
    siguiente: string | null;
    anterior: string | null;
    pokemones: Pokemon[];
}