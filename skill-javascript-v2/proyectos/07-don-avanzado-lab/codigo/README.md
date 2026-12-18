# DOM Lab – Proyecto integrador de DOM avanzado

Aplicación didáctica construida con HTML, CSS y JavaScript puro. Incluye gestión de estudiantes y demostraciones de manipulación, navegación y animación del DOM.

## Requisitos
- Navegador moderno.
- Python 3 instalado (solo para levantar un servidor local) o cualquier servidor estático.

## Ejecutar
Desde la carpeta `dom-lab`:

```bash
python3 -m http.server 8000
```

Abrir http://localhost:8000

También se puede abrir `index.html` directamente, aunque se recomienda usar servidor local.

## Archivos
- `index.html`: estructura de la aplicación.
- `css/styles.css`: diseño, transiciones, keyframes y accesibilidad de movimiento.
- `js/estudiantes.js`: datos iniciales.
- `js/manipulacion-dom.js`: creación, clonación, inserción, propiedades y eliminación.
- `js/navegacion-dom.js`: navegación, closest y delegación de eventos.
- `js/animaciones.js`: Web Animations API y requestAnimationFrame.
- `js/app.js`: inicialización y eventos de interfaz.

## Cobertura de contenidos
1. `createElement()` y `append()`.
2. `insertBefore()` y movimiento de nodos.
3. `cloneNode(true)`.
4. `replaceChildren()`, `remove()` y reemplazo.
5. `textContent`, `innerHTML` / `insertAdjacentHTML`.
6. Propiedades como `title`, `id`, `hidden`, `value`.
7. `href`, `src`, `dataset`, `setAttribute()`.
8. `style` y `getComputedStyle()`.
9. `before()`, `after()`, `insertAdjacentHTML()`.
10. `parentElement`, `children`, `firstElementChild`, hermanos.
11. `closest()`.
12. Recorrido con `querySelectorAll()`, copia con spread y `remove()`.
13. Transiciones CSS controladas con clases.
14. `Element.animate()` y objeto `Animation`.
15. `requestAnimationFrame()` y `cancelAnimationFrame()`.
16. `@keyframes` y `prefers-reduced-motion`.
17. Integración de las técnicas en una aplicación.

## Notas didácticas
- Los datos viven en memoria: al recargar la página vuelven los tres estudiantes iniciales.
- `cloneNode(true)` copia la estructura y atributos, pero no copia los listeners agregados con `addEventListener`; por eso la aplicación usa delegación de eventos.
- `innerHTML` se demuestra con una plantilla fija. Para datos ingresados por usuarios, se prefiere `textContent` y creación explícita de nodos.
- La animación de eliminación tiene un respaldo temporal por si no se dispara `transitionend`.
- `prefers-reduced-motion` reduce las animaciones cuando el sistema operativo así lo solicita.
