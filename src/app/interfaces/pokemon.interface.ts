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
    base_experience: number | null;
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
    abilities: {
        ability: { name: string; url: string };
        is_hidden: boolean;
        slot: number;
    }[];
    stats: {
        base_stat: number;
        effort: number;
        stat: { name: string; url: string };
    }[];
}

// Modelo limpio que usan la tarjeta y el detalle
export interface Pokemon {
    id: number;
    nombre: string;
    imagen: string;
    tipos: string[];
    altura: number;
    peso: number;
    experiencia: number | null;
    habilidades: { nombre: string; oculta: boolean }[];
    estadisticas: { nombre: string; valor: number }[];
}

// Página ya armada que entrega el servicio a la lista
export interface PaginaPokemon {
    total: number;
    siguiente: string | null;
    anterior: string | null;
    pokemones: Pokemon[];
}