# PokéCatálogo Angular

Aplicación en Angular que consume la PokéAPI con `HttpClient`, modela los datos con interfaces y maneja los estados de carga, error y lista vacía.

## API utilizada

**PokéAPI** — https://pokeapi.co

API pública y gratuita con información de Pokémon. No requiere llave ni autenticación.

## Endpoints

| Método | Endpoint | Uso |
|--------|----------|-----|
| GET | `https://pokeapi.co/api/v2/pokemon?limit=20&offset={n}` | Obtiene la lista paginada de Pokémon (`count`, `next`, `previous`, `results`). |
| GET | `https://pokeapi.co/api/v2/pokemon/{id o nombre}` | Obtiene el detalle de un Pokémon para mostrar su tarjeta. |

## Campos que se muestran

| Campo en la API | Se muestra como |
|-----------------|-----------------|
| `id` | Número de Pokédex |
| `name` | Nombre |
| `sprites.other["official-artwork"].front_default` | Imagen |
| `types[].type.name` | Tipo(s) |
| `height` | Altura (convertida de decímetros a metros) |
| `weight` | Peso (convertido de hectogramos a kilogramos) |

## Estructura del proyecto

```
src/app/
 ├─ interfaces/pokemon.interface.ts
 ├─ services/api.service.ts
 ├─ components/lista/
 └─ components/tarjeta/
```

## Cómo ejecutar el proyecto

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/AlanEscarcega/PokeCatalogoAngular.git
   cd PokeCatalogoAngular
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Levantar el servidor de desarrollo:
   ```bash
   ng serve
   ```
4. Abrir `http://localhost:4200` en el navegador.

## Extras implementados

- **Paginación:** botones "Anterior" y "Siguiente" usando los campos `next` y `previous` de la respuesta de la API.
- **Buscador:** filtro por nombre o número con `computed()` sobre la página actual, y búsqueda en toda la Pokédex con el endpoint `/pokemon/{nombre o id}` al presionar Enter o el botón.

## Capturas

### Lista de Pokémon
![Lista](capturas/lista.png)

### Estado de carga
![Cargando](capturas/cargando.png)

### Estado de error
![Error](capturas/error.png)