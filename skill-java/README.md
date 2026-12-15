# ☕ Resumen práctico del curso de Java

Las 20 unidades en formato corto: **mapa mental**, ideas clave, **un ejemplo**, **un ejercicio**, los **ejercicios propuestos** y un **taller** (con la solución oculta) y una sección de **❓ Preguntas** (278 de los quizzes: por tema, al azar o todas, cada una con su respuesta).

## Cómo usarlo

- **Interactivo:** abre `index.html` con doble clic (no necesita servidor ni Internet).
- **Código:** cada carpeta de `codigo/` tiene `Ejemplo.java`, `Ejercicio.java`, la solución y `conceptos/` con un mini ejemplo por rama del mapa.
- **Ejecutar:** `java Ejemplo.java` (JDK 17 o superior). La unidad 18 necesita MySQL.

![Mapa del curso](mapas/00-mapa-del-curso.svg)

## ☕ 1. Introducción a Java

> Escribes código una vez y la máquina virtual (JVM) lo ejecuta en cualquier sistema.

![Mapa de la unidad 1](mapas/01-introduccion.svg)

**Ejemplo:** [Ejemplo.java](codigo/01-introduccion/Ejemplo.java)

**Por concepto:** [Cómo funciona](codigo/01-introduccion/conceptos/Concepto1.java) · [Herramientas](codigo/01-introduccion/conceptos/Concepto2.java) · [Datos](codigo/01-introduccion/conceptos/Concepto3.java) · [Programa](codigo/01-introduccion/conceptos/Concepto4.java) · [Cambia o no](codigo/01-introduccion/conceptos/Concepto5.java)

**Ejercicio:** Muestra tu ficha: una constante `CURSO` con el texto `Java`, una variable `nombre` con `Ana` y una variable `horas` con `10`. Imprime los tres datos, luego suma 5 a `horas` y vuelve a imprimirla. → [Ejercicio.java](codigo/01-introduccion/Ejercicio.java)

## 🔀 2. Operadores y estructuras de decisión

> El programa compara valores y elige qué camino seguir.

![Mapa de la unidad 2](mapas/02-operadores-y-decisiones.svg)

**Ejemplo:** [Ejemplo.java](codigo/02-operadores-y-decisiones/Ejemplo.java)

**Por concepto:** [Aritméticos](codigo/02-operadores-y-decisiones/conceptos/Concepto1.java) · [Comparar y unir](codigo/02-operadores-y-decisiones/conceptos/Concepto2.java) · [if / else](codigo/02-operadores-y-decisiones/conceptos/Concepto3.java) · [switch](codigo/02-operadores-y-decisiones/conceptos/Concepto4.java) · [Ternario](codigo/02-operadores-y-decisiones/conceptos/Concepto5.java)

**Ejercicio:** Con `int nota = 85;` imprime `Excelente` si es 90 o más, `Aprobado` si es 60 o más y `Reprobado` en otro caso. Después imprime `Par` o `Impar` usando el operador ternario. → [Ejercicio.java](codigo/02-operadores-y-decisiones/Ejercicio.java)

## 🔁 3. Estructuras repetitivas

> Un bloque se repite mientras una condición sea verdadera.

![Mapa de la unidad 3](mapas/03-estructuras-repetitivas.svg)

**Ejemplo:** [Ejemplo.java](codigo/03-estructuras-repetitivas/Ejemplo.java)

**Por concepto:** [for](codigo/03-estructuras-repetitivas/conceptos/Concepto1.java) · [while](codigo/03-estructuras-repetitivas/conceptos/Concepto2.java) · [do-while](codigo/03-estructuras-repetitivas/conceptos/Concepto3.java) · [Control](codigo/03-estructuras-repetitivas/conceptos/Concepto4.java) · [Patrones](codigo/03-estructuras-repetitivas/conceptos/Concepto5.java)

**Ejercicio:** Imprime la tabla de multiplicar del 4 del 1 al 5 con `for`, y al final la suma de esos cinco resultados. → [Ejercicio.java](codigo/03-estructuras-repetitivas/Ejercicio.java)

## 🔤 4. Cadenas y conversiones

> `String` guarda texto y no cambia; para pasar de un tipo a otro hay que convertir.

![Mapa de la unidad 4](mapas/04-cadenas-y-conversiones.svg)

**Ejemplo:** [Ejemplo.java](codigo/04-cadenas-y-conversiones/Ejemplo.java)

**Por concepto:** [Consultar](codigo/04-cadenas-y-conversiones/conceptos/Concepto1.java) · [Comparar](codigo/04-cadenas-y-conversiones/conceptos/Concepto2.java) · [Conversión](codigo/04-cadenas-y-conversiones/conceptos/Concepto3.java) · [Wrappers](codigo/04-cadenas-y-conversiones/conceptos/Concepto4.java) · [Mutabilidad](codigo/04-cadenas-y-conversiones/conceptos/Concepto5.java)

**Ejercicio:** Con `String correo = "luis@medisalud.com";` imprime el usuario (antes de `@`), el dominio (después de `@`) y la cantidad de caracteres. Luego suma los textos `"10"` y `"20"` como números. → [Ejercicio.java](codigo/04-cadenas-y-conversiones/Ejercicio.java)

## 🧱 5. Programación orientada a objetos

> Una clase es el molde; cada objeto es una pieza con sus propios datos.

![Mapa de la unidad 5](mapas/05-programacion-orientada-a-objetos.svg)

**Ejemplo:** [Ejemplo.java](codigo/05-programacion-orientada-a-objetos/Ejemplo.java)

**Por concepto:** [Clase](codigo/05-programacion-orientada-a-objetos/conceptos/Concepto1.java) · [Objeto](codigo/05-programacion-orientada-a-objetos/conceptos/Concepto2.java) · [Constructor](codigo/05-programacion-orientada-a-objetos/conceptos/Concepto3.java) · [Métodos](codigo/05-programacion-orientada-a-objetos/conceptos/Concepto4.java)

**Ejercicio:** Crea la clase `Libro` con `titulo` y `paginas`, un constructor y un método `describir()` que imprima `titulo (paginas pags)`. Crea dos libros: `El Quijote` (863) y `Momo` (240). → [Ejercicio.java](codigo/05-programacion-orientada-a-objetos/Ejercicio.java)

### Diagramas de clases

**Clase**

![Clase](diagramas/05-1.svg)

**Objeto**

![Objeto](diagramas/05-2.svg)

**Constructor**

![Constructor](diagramas/05-3.svg)

**Métodos**

![Métodos](diagramas/05-4.svg)

**Ejemplo completo**

![Ejemplo completo](diagramas/05-ejemplo.svg)

## 🔒 6. Encapsulamiento

> Los datos se esconden (`private`) y se accede a ellos por métodos que los protegen.

![Mapa de la unidad 6](mapas/06-encapsulamiento.svg)

**Ejemplo:** [Ejemplo.java](codigo/06-encapsulamiento/Ejemplo.java)

**Por concepto:** [private](codigo/06-encapsulamiento/conceptos/Concepto1.java) · [por defecto](codigo/06-encapsulamiento/conceptos/Concepto2.java) · [protected](codigo/06-encapsulamiento/conceptos/Concepto3.java) · [public](codigo/06-encapsulamiento/conceptos/Concepto4.java) · [get / set](codigo/06-encapsulamiento/conceptos/Concepto5.java)

**Ejercicio:** Crea la clase `Termometro` con `private double temperatura`. El `set` solo acepta valores entre 30 y 45; si no, imprime `Valor invalido`. Prueba con `36.5` y con `80`, imprimiendo la temperatura después de cada intento. → [Ejercicio.java](codigo/06-encapsulamiento/Ejercicio.java)

### Diagramas de clases

**private**

![private](diagramas/06-1.svg)

**por defecto**

![por defecto](diagramas/06-2.svg)

**protected**

![protected](diagramas/06-3.svg)

**public**

![public](diagramas/06-4.svg)

**get / set**

![get / set](diagramas/06-5.svg)

**Ejemplo completo**

![Ejemplo completo](diagramas/06-ejemplo.svg)

## 🧬 7. Herencia y polimorfismo

> Una clase hereda de otra y cada hija responde a su manera al mismo mensaje.

![Mapa de la unidad 7](mapas/07-herencia-y-polimorfismo.svg)

**Ejemplo:** [Ejemplo.java](codigo/07-herencia-y-polimorfismo/Ejemplo.java)

**Por concepto:** [Herencia](codigo/07-herencia-y-polimorfismo/conceptos/Concepto1.java) · [Polimorfismo](codigo/07-herencia-y-polimorfismo/conceptos/Concepto2.java) · [Métodos](codigo/07-herencia-y-polimorfismo/conceptos/Concepto3.java) · [Abstractas](codigo/07-herencia-y-polimorfismo/conceptos/Concepto4.java) · [Interfaces](codigo/07-herencia-y-polimorfismo/conceptos/Concepto5.java)

**Ejercicio:** Crea una interfaz `Figura` con `double area();`, y las clases `Cuadrado` (lado) y `Rectangulo` (base, altura). Guárdalas en un arreglo `Figura[]` e imprime el área de un cuadrado de lado 3 y un rectángulo de 4 x 5. → [Ejercicio.java](codigo/07-herencia-y-polimorfismo/Ejercicio.java)

### Diagramas de clases

**Herencia**

![Herencia](diagramas/07-1.svg)

**Polimorfismo**

![Polimorfismo](diagramas/07-2.svg)

**Métodos**

![Métodos](diagramas/07-3.svg)

**Abstractas**

![Abstractas](diagramas/07-4.svg)

**Interfaces**

![Interfaces](diagramas/07-5.svg)

**Ejemplo completo**

![Ejemplo completo](diagramas/07-ejemplo.svg)

## 📚 8. Arreglos, listas y genéricos

> Para guardar muchos datos: arreglo si el tamaño es fijo, lista si va a crecer.

![Mapa de la unidad 8](mapas/08-arreglos-listas-genericas.svg)

**Ejemplo:** [Ejemplo.java](codigo/08-arreglos-listas-genericas/Ejemplo.java)

**Por concepto:** [Arreglo](codigo/08-arreglos-listas-genericas/conceptos/Concepto1.java) · [Matrices](codigo/08-arreglos-listas-genericas/conceptos/Concepto2.java) · [ArrayList](codigo/08-arreglos-listas-genericas/conceptos/Concepto3.java) · [LinkedList](codigo/08-arreglos-listas-genericas/conceptos/Concepto4.java) · [Genéricos](codigo/08-arreglos-listas-genericas/conceptos/Concepto5.java)

**Ejercicio:** Con el arreglo `{12, 7, 25, 3}` calcula e imprime el mayor. Luego copia a un `ArrayList` solo los números mayores que 10 e imprímelo. → [Ejercicio.java](codigo/08-arreglos-listas-genericas/Ejercicio.java)

### Diagramas de clases

**ArrayList**

![ArrayList](diagramas/08-3.svg)

**LinkedList**

![LinkedList](diagramas/08-4.svg)

**Genéricos**

![Genéricos](diagramas/08-5.svg)

## 🔗 9. Relaciones entre clases

> Los objetos colaboran: usan, contienen o están formados por otros objetos.

![Mapa de la unidad 9](mapas/09-relaciones-entre-clases.svg)

**Ejemplo:** [Ejemplo.java](codigo/09-relaciones-entre-clases/Ejemplo.java)

**Por concepto:** [Asociación](codigo/09-relaciones-entre-clases/conceptos/Concepto1.java) · [Agregación](codigo/09-relaciones-entre-clases/conceptos/Concepto2.java) · [Composición](codigo/09-relaciones-entre-clases/conceptos/Concepto3.java) · [Multiplicidad](codigo/09-relaciones-entre-clases/conceptos/Concepto4.java)

**Ejercicio:** Crea `Playlist` (todo) que reciba objetos `Cancion` ya creados (agregación). Agrega `Sol` y `Mar`, imprime cuántas tiene y los títulos. → [Ejercicio.java](codigo/09-relaciones-entre-clases/Ejercicio.java)

### Diagramas de clases

**Asociación**

![Asociación](diagramas/09-1.svg)

**Agregación**

![Agregación](diagramas/09-2.svg)

**Composición**

![Composición](diagramas/09-3.svg)

**Multiplicidad**

![Multiplicidad](diagramas/09-4.svg)

**Ejemplo completo**

![Ejemplo completo](diagramas/09-ejemplo.svg)

## 🗂️ 10. Conjuntos, mapas, enumeraciones y excepciones

> Set evita repetidos, Map relaciona clave y valor, enum fija opciones y try-catch atrapa errores.

![Mapa de la unidad 10](mapas/10-conjuntos-mapas-enumeraciones-excepciones.svg)

**Ejemplo:** [Ejemplo.java](codigo/10-conjuntos-mapas-enumeraciones-excepciones/Ejemplo.java)

**Por concepto:** [Set](codigo/10-conjuntos-mapas-enumeraciones-excepciones/conceptos/Concepto1.java) · [Map](codigo/10-conjuntos-mapas-enumeraciones-excepciones/conceptos/Concepto2.java) · [enum](codigo/10-conjuntos-mapas-enumeraciones-excepciones/conceptos/Concepto3.java) · [Excepciones](codigo/10-conjuntos-mapas-enumeraciones-excepciones/conceptos/Concepto4.java) · [Propias](codigo/10-conjuntos-mapas-enumeraciones-excepciones/conceptos/Concepto5.java)

**Ejercicio:** Guarda en un `TreeMap` el inventario `manzana=3`, `pera=0`. Recorre las claves y, si el stock es 0, lanza y atrapa una `IllegalStateException` con el mensaje `sin stock de pera`. → [Ejercicio.java](codigo/10-conjuntos-mapas-enumeraciones-excepciones/Ejercicio.java)

### Diagramas de clases

**Propias**

![Propias](diagramas/10-5.svg)

## 🏛️ 11. Principios SOLID

> SOLID son las iniciales de cinco principios para cambiar el código sin romper lo demás.

- **S · SRP** — Principio de responsabilidad única (*Single Responsibility Principle*)
- **O · OCP** — Principio abierto/cerrado (*Open/Closed Principle*)
- **L · LSP** — Principio de sustitución de Liskov (*Liskov Substitution Principle*)
- **I · ISP** — Principio de segregación de interfaces (*Interface Segregation Principle*)
- **D · DIP** — Principio de inversión de dependencias (*Dependency Inversion Principle*)

![Mapa de la unidad 11](mapas/11-principios-solid.svg)

**Ejemplo:** [Ejemplo.java](codigo/11-principios-solid/Ejemplo.java)

**Por concepto:** [S · SRP](codigo/11-principios-solid/conceptos/Concepto1.java) · [O · OCP](codigo/11-principios-solid/conceptos/Concepto2.java) · [L · LSP](codigo/11-principios-solid/conceptos/Concepto3.java) · [I · ISP](codigo/11-principios-solid/conceptos/Concepto4.java) · [D · DIP](codigo/11-principios-solid/conceptos/Concepto5.java)

**Ejercicio:** Crea la interfaz `Descuento` con `int aplicar(int precio);` y dos clases: `SinDescuento` y `Estudiante` (resta 20). Una clase `Caja` recibe el descuento por constructor. Cobra un precio de 100 con cada una. → [Ejercicio.java](codigo/11-principios-solid/Ejercicio.java)

### Diagramas de clases

**S · SRP ❌ no cumple**

![S · SRP ❌ no cumple](diagramas/11-1-no-cumple.svg)

**S · SRP**

![S · SRP](diagramas/11-1.svg)

**O · OCP ❌ no cumple**

![O · OCP ❌ no cumple](diagramas/11-2-no-cumple.svg)

**O · OCP**

![O · OCP](diagramas/11-2.svg)

**L · LSP ❌ no cumple**

![L · LSP ❌ no cumple](diagramas/11-3-no-cumple.svg)

**L · LSP**

![L · LSP](diagramas/11-3.svg)

**I · ISP ❌ no cumple**

![I · ISP ❌ no cumple](diagramas/11-4-no-cumple.svg)

**I · ISP**

![I · ISP](diagramas/11-4.svg)

**D · DIP ❌ no cumple**

![D · DIP ❌ no cumple](diagramas/11-5-no-cumple.svg)

**D · DIP**

![D · DIP](diagramas/11-5.svg)

**Ejemplo completo**

![Ejemplo completo](diagramas/11-ejemplo.svg)

## 🏭 12. Patrones creacionales

> Formas probadas de crear objetos sin amarrar el código a clases concretas.

![Mapa de la unidad 12](mapas/12-patrones-creacionales.svg)

**Ejemplo:** [Ejemplo.java](codigo/12-patrones-creacionales/Ejemplo.java)

**Por concepto:** [Singleton](codigo/12-patrones-creacionales/conceptos/Concepto1.java) · [Factory Method](codigo/12-patrones-creacionales/conceptos/Concepto2.java) · [Abstract Factory](codigo/12-patrones-creacionales/conceptos/Concepto3.java) · [Builder](codigo/12-patrones-creacionales/conceptos/Concepto4.java) · [Prototype](codigo/12-patrones-creacionales/conceptos/Concepto5.java)

**Ejercicio:** Crea una fábrica `Figuras.crear(String tipo)` que devuelva un `Figura` cuyo método `nombre()` responda `Circulo` o `Cuadrado`. Imprime ambos. → [Ejercicio.java](codigo/12-patrones-creacionales/Ejercicio.java)

### Diagramas de clases

**Singleton**

![Singleton](diagramas/12-1.svg)

**Factory Method**

![Factory Method](diagramas/12-2.svg)

**Abstract Factory**

![Abstract Factory](diagramas/12-3.svg)

**Builder**

![Builder](diagramas/12-4.svg)

**Prototype**

![Prototype](diagramas/12-5.svg)

**Ejemplo completo**

![Ejemplo completo](diagramas/12-ejemplo.svg)

## 🧩 13. Patrones estructurales

> Cómo unir clases y objetos para formar estructuras más grandes sin complicarlas.

![Mapa de la unidad 13](mapas/13-patrones-estructurales.svg)

**Ejemplo:** [Ejemplo.java](codigo/13-patrones-estructurales/Ejemplo.java)

**Por concepto:** [Adapter](codigo/13-patrones-estructurales/conceptos/Concepto1.java) · [Decorator](codigo/13-patrones-estructurales/conceptos/Concepto2.java) · [Facade](codigo/13-patrones-estructurales/conceptos/Concepto3.java) · [Composite y Proxy](codigo/13-patrones-estructurales/conceptos/Concepto4.java) · [Bridge y Flyweight](codigo/13-patrones-estructurales/conceptos/Concepto5.java)

**Ejercicio:** Usa Decorator: interfaz `Mensaje` con `String texto();`, clase `Simple` (`Hola`) y decoradores `Signos` (agrega `¡` y `!`) y `Mayusculas`. Imprime las dos capas combinadas. → [Ejercicio.java](codigo/13-patrones-estructurales/Ejercicio.java)

### Diagramas de clases

**Adapter**

![Adapter](diagramas/13-1.svg)

**Decorator**

![Decorator](diagramas/13-2.svg)

**Facade**

![Facade](diagramas/13-3.svg)

**Composite y Proxy**

![Composite y Proxy](diagramas/13-4.svg)

**Bridge y Flyweight**

![Bridge y Flyweight](diagramas/13-5.svg)

**Ejemplo completo**

![Ejemplo completo](diagramas/13-ejemplo.svg)

## 🤝 14. Patrones de comportamiento

> Cómo se comunican los objetos y cómo se reparten las responsabilidades.

![Mapa de la unidad 14](mapas/14-patrones-comportamiento.svg)

**Ejemplo:** [Ejemplo.java](codigo/14-patrones-comportamiento/Ejemplo.java)

**Por concepto:** [Avisar](codigo/14-patrones-comportamiento/conceptos/Concepto1.java) · [Cambiar conducta](codigo/14-patrones-comportamiento/conceptos/Concepto2.java) · [Peticiones](codigo/14-patrones-comportamiento/conceptos/Concepto3.java) · [Recorrer y guardar](codigo/14-patrones-comportamiento/conceptos/Concepto4.java)

**Ejercicio:** Con Command: interfaz `Comando` con `void ejecutar();`. Guarda en una lista dos comandos, `Encender luz` y `Abrir puerta`, y ejecútalos en orden. → [Ejercicio.java](codigo/14-patrones-comportamiento/Ejercicio.java)

### Diagramas de clases

**Cambiar conducta**

![Cambiar conducta](diagramas/14-2.svg)

**Peticiones**

![Peticiones](diagramas/14-3.svg)

**Ejemplo completo**

![Ejemplo completo](diagramas/14-ejemplo.svg)

## 🧵 15. Introducción a la concurrencia

> Varios hilos avanzan a la vez dentro del mismo programa.

![Mapa de la unidad 15](mapas/15-introduccion-concurrencia.svg)

**Ejemplo:** [Ejemplo.java](codigo/15-introduccion-concurrencia/Ejemplo.java)

**Por concepto:** [Crear](codigo/15-introduccion-concurrencia/conceptos/Concepto1.java) · [Arrancar](codigo/15-introduccion-concurrencia/conceptos/Concepto2.java) · [Esperar](codigo/15-introduccion-concurrencia/conceptos/Concepto3.java) · [Detener](codigo/15-introduccion-concurrencia/conceptos/Concepto4.java)

**Ejercicio:** Crea un hilo que imprima del 1 al 3. `main` debe esperarlo con `join()` y después imprimir `Fin`. → [Ejercicio.java](codigo/15-introduccion-concurrencia/Ejercicio.java)

## 🚦 16. Sincronización y atómicos

> Cuando varios hilos tocan el mismo dato, hay que protegerlo.

![Mapa de la unidad 16](mapas/16-sincronizacion-hilos-atomicos.svg)

**Ejemplo:** [Ejemplo.java](codigo/16-sincronizacion-hilos-atomicos/Ejemplo.java)

**Por concepto:** [Problema](codigo/16-sincronizacion-hilos-atomicos/conceptos/Concepto1.java) · [synchronized](codigo/16-sincronizacion-hilos-atomicos/conceptos/Concepto2.java) · [Atómicos](codigo/16-sincronizacion-hilos-atomicos/conceptos/Concepto3.java) · [Interbloqueo](codigo/16-sincronizacion-hilos-atomicos/conceptos/Concepto4.java)

**Ejercicio:** Tres hilos venden entradas: cada uno suma 1000 a un `AtomicInteger vendidas`. Imprime el total al final. → [Ejercicio.java](codigo/16-sincronizacion-hilos-atomicos/Ejercicio.java)

## 💾 17. Manejo de archivos

> Guardar datos en disco para que sigan ahí cuando el programa termina.

![Mapa de la unidad 17](mapas/17-manejo-archivos.svg)

**Ejemplo:** [Ejemplo.java](codigo/17-manejo-archivos/Ejemplo.java)

**Por concepto:** [File](codigo/17-manejo-archivos/conceptos/Concepto1.java) · [Escribir](codigo/17-manejo-archivos/conceptos/Concepto2.java) · [Leer](codigo/17-manejo-archivos/conceptos/Concepto3.java) · [Objetos](codigo/17-manejo-archivos/conceptos/Concepto4.java) · [Seguro](codigo/17-manejo-archivos/conceptos/Concepto5.java)

**Ejercicio:** Guarda en `notas.txt` tres números (8, 9, 10), uno por línea; léelos, súmalos e imprime `Promedio: 9.0`. Al final borra el archivo. → [Ejercicio.java](codigo/17-manejo-archivos/Ejercicio.java)

## 🗄️ 18. Java Database Connectivity (JDBC)

> El puente para que Java consulte y modifique una base de datos.

![Mapa de la unidad 18](mapas/18-jdbc.svg)

**Ejemplo:** [Ejemplo.java](codigo/18-jdbc/Ejemplo.java)

**Por concepto:** [Conexión](codigo/18-jdbc/conceptos/Concepto1.java) · [Consultar](codigo/18-jdbc/conceptos/Concepto2.java) · [Modificar](codigo/18-jdbc/conceptos/Concepto3.java) · [Seguridad](codigo/18-jdbc/conceptos/Concepto4.java) · [MVC](codigo/18-jdbc/conceptos/Concepto5.java)

**Ejercicio:** Crea la tabla `libros (titulo, precio)`, inserta `Momo` (20) y `Ulises` (35) con `PreparedStatement` y lista solo los de precio mayor que 25. → [Ejercicio.java](codigo/18-jdbc/Ejercicio.java)

### Diagramas de clases

**MVC**

![MVC](diagramas/18-5.svg)

Antes de ejecutar: levanta MySQL con `docker run -d --name medisalud -e MYSQL_ROOT_PASSWORD=curso_java_root -e MYSQL_DATABASE=medisalud -p 3306:3306 mysql:8.4`, descarga el controlador `mysql-connector-j` (.jar) a la carpeta del ejemplo y ejecuta `java -cp mysql-connector-j.jar Ejemplo.java` (usa el nombre real del .jar).

## ⚡ 19. Expresiones lambda

> Una función corta, sin nombre, que se pasa como si fuera un dato.

![Mapa de la unidad 19](mapas/19-expresiones-lambda.svg)

**Ejemplo:** [Ejemplo.java](codigo/19-expresiones-lambda/Ejemplo.java)

**Por concepto:** [Forma](codigo/19-expresiones-lambda/conceptos/Concepto1.java) · [Consumer](codigo/19-expresiones-lambda/conceptos/Concepto2.java) · [Supplier](codigo/19-expresiones-lambda/conceptos/Concepto3.java) · [Function](codigo/19-expresiones-lambda/conceptos/Concepto4.java) · [Predicate](codigo/19-expresiones-lambda/conceptos/Concepto5.java)

**Ejercicio:** Define un `Predicate<Integer> esPar` y una `Function<Integer, Integer> cuadrado`. Recorre del 1 al 6 e imprime el cuadrado solo de los pares. → [Ejercicio.java](codigo/19-expresiones-lambda/Ejercicio.java)

## 🌊 20. Stream API

> Procesar colecciones como una cinta: filtrar, transformar y recoger.

![Mapa de la unidad 20](mapas/20-stream-api.svg)

**Ejemplo:** [Ejemplo.java](codigo/20-stream-api/Ejemplo.java)

**Por concepto:** [Crear](codigo/20-stream-api/conceptos/Concepto1.java) · [Intermedios](codigo/20-stream-api/conceptos/Concepto2.java) · [Finales](codigo/20-stream-api/conceptos/Concepto3.java) · [Claves](codigo/20-stream-api/conceptos/Concepto4.java)

**Ejercicio:** Con `List.of("mesa", "sol", "ventana", "pan")` obtén las palabras de más de 3 letras, en mayúsculas, e imprímelas. Indica además si alguna empieza con `p`. → [Ejercicio.java](codigo/20-stream-api/Ejercicio.java)
