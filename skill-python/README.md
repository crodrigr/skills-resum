# 🐍 Resumen práctico del curso de Python

Las 6 unidades en formato corto: **mapa mental**, **un ejemplo**, **un ejercicio**, ejercicios propuestos, taller, preguntas y 36 algoritmos clásicos (⭐ los imprescindibles).

## Cómo usarlo

- **Interactivo:** abre `index.html` con doble clic (no necesita servidor ni Internet).
- **Código:** cada carpeta de `codigo/` tiene `ejemplo.py`, `ejercicio.py`, la solución y `conceptos/` con un programa por rama del mapa.
- **Ejecutar:** `python3 ejemplo.py` (Python 3.10 o superior).

![Mapa del curso](mapas/00-mapa-del-curso.svg)

## 🐍 1. Fundamentos: del algoritmo al programa

> Un programa recibe datos, los procesa y muestra un resultado.

![Mapa de la unidad 1](mapas/01-fundamentos.svg)

**Ejemplo:** [ejemplo.py](codigo/01-fundamentos/ejemplo.py)

**Por concepto:** [Variables y tipos](codigo/01-fundamentos/conceptos/1/concepto1.py) · [Operadores](codigo/01-fundamentos/conceptos/2/concepto2.py) · [Entrada y salida](codigo/01-fundamentos/conceptos/3/concepto3.py) · [Decisiones](codigo/01-fundamentos/conceptos/4/concepto4.py) · [Ciclo for](codigo/01-fundamentos/conceptos/5/concepto5.py) · [Ciclo while](codigo/01-fundamentos/conceptos/6/concepto6.py)

**Ejercicio:** Con `precio = 12000` y `cantidad = 3`: calcula el subtotal; si es 30000 o más, aplica 10 % de descuento. Imprime `Subtotal`, `Descuento` y `Total` sin decimales. → [ejercicio.py](codigo/01-fundamentos/ejercicio.py)

## 🧩 2. Funciones

> Una función es un bloque con nombre que se escribe una vez y se usa muchas.

![Mapa de la unidad 2](mapas/02-funciones.svg)

**Ejemplo:** [ejemplo.py](codigo/02-funciones/ejemplo.py)

**Por concepto:** [Definir y llamar](codigo/02-funciones/conceptos/1/concepto1.py) · [Parámetros](codigo/02-funciones/conceptos/2/concepto2.py) · [Retorno](codigo/02-funciones/conceptos/3/concepto3.py) · [Valores por defecto](codigo/02-funciones/conceptos/4/concepto4.py) · [Composición](codigo/02-funciones/conceptos/5/concepto5.py) · [Refactorizar](codigo/02-funciones/conceptos/6/concepto6.py)

**Ejercicio:** Crea `es_par(n)` que devuelva `True` o `False`, y `describir(n)` que use `es_par` y devuelva `"7 es impar"`. Imprime la descripción de 4 y de 7. → [ejercicio.py](codigo/02-funciones/ejercicio.py)

## 📋 3. Estructuras lineales y ordenamiento

> Una lista guarda muchos datos en orden bajo un solo nombre.

![Mapa de la unidad 3](mapas/03-listas.svg)

**Ejemplo:** [ejemplo.py](codigo/03-listas/ejemplo.py)

**Por concepto:** [Listas y rebanadas](codigo/03-listas/conceptos/1/concepto1.py) · [Agregar y quitar](codigo/03-listas/conceptos/2/concepto2.py) · [Recorrer](codigo/03-listas/conceptos/3/concepto3.py) · [Ordenar](codigo/03-listas/conceptos/4/concepto4.py) · [Buscar y contar](codigo/03-listas/conceptos/5/concepto5.py) · [Tuplas y conjuntos](codigo/03-listas/conceptos/6/concepto6.py)

**Ejercicio:** Con `precios = [3200, 1500, 4800, 900]`: agrega `2500`, imprime la lista ordenada de menor a mayor, el más caro y cuántos cuestan más de 2000. → [ejercicio.py](codigo/03-listas/ejercicio.py)

## 🗂️ 4. Diccionarios

> Un diccionario guarda pares clave: valor y encuentra cada valor por su nombre.

![Mapa de la unidad 4](mapas/04-diccionarios.svg)

**Ejemplo:** [ejemplo.py](codigo/04-diccionarios/ejemplo.py)

**Por concepto:** [Crear y consultar](codigo/04-diccionarios/conceptos/1/concepto1.py) · [Agregar y modificar](codigo/04-diccionarios/conceptos/2/concepto2.py) · [Eliminar](codigo/04-diccionarios/conceptos/3/concepto3.py) · [Recorrer](codigo/04-diccionarios/conceptos/4/concepto4.py) · [Combinar](codigo/04-diccionarios/conceptos/5/concepto5.py) · [Contar](codigo/04-diccionarios/conceptos/6/concepto6.py)

**Ejercicio:** Con `votos = ["rojo", "azul", "rojo", "verde", "rojo", "azul"]`: cuenta los votos en un diccionario e imprime cada color con su total (orden alfabético) y el ganador. → [ejercicio.py](codigo/04-diccionarios/ejercicio.py)

## 📄 5. Archivos de texto

> Un archivo guarda datos que siguen ahí cuando el programa termina.

![Mapa de la unidad 5](mapas/05-archivos.svg)

**Ejemplo:** [ejemplo.py](codigo/05-archivos/ejemplo.py)

**Por concepto:** [Leer completo](codigo/05-archivos/conceptos/1/concepto1.py) · [Línea a línea](codigo/05-archivos/conceptos/2/concepto2.py) · [Escribir](codigo/05-archivos/conceptos/3/concepto3.py) · [Agregar](codigo/05-archivos/conceptos/4/concepto4.py) · [Procesar y guardar](codigo/05-archivos/conceptos/5/concepto5.py) · [Archivo que no existe](codigo/05-archivos/conceptos/6/concepto6.py)

**Ejercicio:** Escribe en `puntos.txt` las líneas `ana,30` y `luis,45`; agrega `sara,50`; léelo e imprime el nombre con más puntos y el total. → [ejercicio.py](codigo/05-archivos/ejercicio.py)

## 🧰 6. Módulos y excepciones

> Los módulos organizan el código y las excepciones evitan que un error detenga el programa.

![Mapa de la unidad 6](mapas/06-modulos-excepciones.svg)

**Ejemplo:** [ejemplo.py](codigo/06-modulos-excepciones/ejemplo.py)

**Por concepto:** [Módulo propio](codigo/06-modulos-excepciones/conceptos/1/concepto1.py) · [Importar](codigo/06-modulos-excepciones/conceptos/2/concepto2.py) · [Collections](codigo/06-modulos-excepciones/conceptos/3/concepto3.py) · [Iteradores](codigo/06-modulos-excepciones/conceptos/4/concepto4.py) · [Excepciones](codigo/06-modulos-excepciones/conceptos/5/concepto5.py) · [else y finally](codigo/06-modulos-excepciones/conceptos/6/concepto6.py)

**Ejercicio:** Crea `leer_edad(texto)` que devuelva el número, o `-1` si no es válido o es negativo. Pruébala con `"20"`, `"veinte"` y `"-3"`. → [ejercicio.py](codigo/06-modulos-excepciones/ejercicio.py)
