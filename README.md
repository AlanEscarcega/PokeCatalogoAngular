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

## Actividad 4.5 — Interfaz con Bootstrap y animaciones

Rama: `actividad-5` · Tag: `v3.0`

### Instalación

Comandos: `ng add @ng-bootstrap/ng-bootstrap` y `npm i @angular/animations@21`.

Archivos modificados por `ng add`: `package.json`, `package-lock.json`, `angular.json` (agrega `bootstrap.min.css` en `styles`), `src/main.ts` (importa `@angular/localize/init`), `tsconfig.app.json` y `tsconfig.spec.json`. También se instalaron `bootstrap`, `@popperjs/core` y `@angular/localize`.

### Diseño responsivo

| Móvil (375 px) | Tablet (768 px) | Escritorio (1280 px) |
|---|---|---|
| ![375](capturas/actividad-5/movil-375.png) | ![768](capturas/actividad-5/tablet-768.png) | ![1280](capturas/actividad-5/escritorio-1280.png) |

El catálogo usa `row g-3` con `col-12 col-sm-6 col-md-4 col-lg-3`. El badge de cada tarjeta indica el estado según la experiencia base del Pokémon: verde = Novato (menos de 100), amarillo = Veterano (100 o más), rojo = Élite (200 o más).

### Directivas de ng-bootstrap

| Directiva / componente | Dónde se usa |
|---|---|
| `ngbCollapse` | `App`: menú hamburguesa de la navbar |
| `ngbDropdown`, `ngbDropdownToggle`, `ngbDropdownMenu`, `ngbDropdownItem` | `App`: menú de usuario con "Cerrar sesión" |
| `NgbModal` / `NgbActiveModal` | `App` y `ModalConfirmar`: confirmación de cierre de sesión |
| `ngb-pagination` | `Lista`: paginación del catálogo |
| `ngbTooltip` | `Tarjeta`: botón "Quitar" |

### Animaciones

| Qué se anima | Técnica | Componente |
|---|---|---|
| Entrada escalonada de tarjetas | `@angular/animations`: trigger `listaAnimacion` con `query(':enter')` y `stagger(80)` | `Lista` |
| Salida de una tarjeta ("Quitar") | `@angular/animations`: trigger `salidaTarjeta` con `transition(':leave')` | `Lista` |
| Menú lateral deslizable | `@angular/animations`: trigger `menuLateral` con estados `cerrado` / `abierto` | `App` |
| Transición entre páginas | View Transitions (`withViewTransitions()`) + keyframes `desvanecer` y `aparecer` en `styles.css` | Global (router) |
| Alertas y registros nuevos | CSS nativo: `animate.enter="entrar"` | `Login`, `Admin` |
| Salida de un registro ("Quitar") | CSS nativo: `animate.leave="salir"` | `Admin` |
| Reducción de movimiento | Media query `prefers-reduced-motion` + `provideAnimationsAsync('noop')` | Global |

### Comparativo: `@angular/animations` vs CSS nativo (`animate.enter` / `animate.leave`)

| Criterio | `@angular/animations` (`:leave`) | CSS nativo (`animate.leave`) |
|---|---|---|
| Líneas de código | Unas 10: trigger en un archivo TS, import, `animations: [...]` en el componente y `@salidaTarjeta` en la plantilla | Unas 5: keyframes y una clase en CSS, y un atributo en la plantilla |
| Facilidad | Requiere aprender `trigger`, `transition`, `style` y `animate`; ofrece estados y secuencias complejas | Solo CSS que ya se conoce; menos pasos |
| Rendimiento | Agrega la librería al bundle (carga diferida con `provideAnimationsAsync`) y la animación la controla JavaScript | Sin librería extra; el navegador anima directamente con CSS |
| Limitación | Está deprecada desde Angular 20.2 y no se puede combinar con `animate.enter/leave` en el mismo componente (error NG2027) | Más limitada para coreografías complejas (por ejemplo, `stagger` entre elementos) |
| Cuándo usarlo | Animaciones con estados o secuencias, como el menú lateral o la entrada escalonada | Entradas y salidas simples en proyectos nuevos, que es la opción recomendada hoy |

## Actividad 4.5 — Interfaz con Bootstrap y animaciones

Rama: `actividad-5` · Tag: `v3.0`

### Instalación

Comandos: `ng add @ng-bootstrap/ng-bootstrap` y `npm i @angular/animations@21`.

Archivos modificados por `ng add`: `package.json`, `package-lock.json`, `angular.json` (agrega `bootstrap.min.css` en `styles`), `src/main.ts`, `tsconfig.app.json` y `tsconfig.spec.json`. También se instalaron `bootstrap`, `@popperjs/core` y `@angular/localize`.

### Diseño responsivo

| Móvil (375 px) | Tablet (768 px) | Escritorio (1280 px) |
|---|---|---|
| ![375](capturas/actividad-5/movil-375.png) | ![768](capturas/actividad-5/tablet-768.png) | ![1280](capturas/actividad-5/escritorio-1280.png) |

El catálogo usa `row g-3` con `col-12 col-sm-6 col-md-4 col-lg-3`. El badge de cada tarjeta indica el estado según la experiencia base del Pokémon: verde = Novato (menos de 100), amarillo = Veterano (100 o más), rojo = Élite (200 o más).

### Directivas de ng-bootstrap

| Directiva / componente | Dónde se usa |
|---|---|
| `ngbCollapse` | `App`: menú hamburguesa de la navbar |
| `ngbDropdown`, `ngbDropdownToggle`, `ngbDropdownMenu`, `ngbDropdownItem` | `App`: menú de usuario con "Cerrar sesión" |
| `NgbModal` / `NgbActiveModal` | `App` y `ModalConfirmar`: confirmación de cierre de sesión |
| `ngb-pagination` | `Lista`: paginación del catálogo |
| `ngbTooltip` | `Tarjeta`: botón "Quitar" |

### Animaciones

| Qué se anima | Técnica | Componente |
|---|---|---|
| Entrada escalonada de tarjetas | `@angular/animations`: trigger `listaAnimacion` con `query(':enter')` y `stagger(80)` | `Lista` |
| Salida de una tarjeta ("Quitar") | `@angular/animations`: trigger `salidaTarjeta` con `transition(':leave')` | `Lista` |
| Menú lateral deslizable | `@angular/animations`: trigger `menuLateral` con estados `cerrado` / `abierto` | `App` |
| Transición entre páginas | View Transitions (`withViewTransitions()`) + keyframes `desvanecer` y `aparecer` en `styles.css` | Global (router) |
| Alertas y registros nuevos | CSS nativo: `animate.enter="entrar"` | `Login`, `Admin` |
| Salida de un registro ("Quitar") | CSS nativo: `animate.leave="salir"` | `Admin` |
| Reducción de movimiento | Media query `prefers-reduced-motion` + `provideAnimationsAsync('noop')` | Global |

### Comparativo: `@angular/animations` vs CSS nativo (`animate.enter` / `animate.leave`)

| Criterio | `@angular/animations` (`:leave`) | CSS nativo (`animate.leave`) |
|---|---|---|
| Líneas de código | Unas 10: trigger en un archivo TS, import, `animations: [...]` en el componente y `@salidaTarjeta` en la plantilla | Unas 5: keyframes y una clase en CSS, y un atributo en la plantilla |
| Facilidad | Requiere aprender `trigger`, `transition`, `style` y `animate`; ofrece estados y secuencias complejas | Solo CSS que ya se conoce; menos pasos |
| Rendimiento | Agrega la librería al bundle (carga diferida con `provideAnimationsAsync`) y la animación la controla JavaScript | Sin librería extra; el navegador anima directamente con CSS |
| Limitación | Está deprecada desde Angular 20.2 y no se puede combinar con `animate.enter/leave` en el mismo componente (error NG2027) | Más limitada para coreografías complejas (por ejemplo, `stagger` entre elementos) |
| Cuándo usarlo | Animaciones con estados o secuencias, como el menú lateral o la entrada escalonada | Entradas y salidas simples en proyectos nuevos, que es la opción recomendada hoy |