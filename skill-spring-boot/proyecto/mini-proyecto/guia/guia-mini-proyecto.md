# Mini proyecto — Tienda (1 hora)

Una API REST de una tienda: registrar, listar, buscar, cambiar, eliminar y vender productos.

Operaciones:

- `POST /api/productos` registrar
- `GET /api/productos` listar
- `GET /api/productos/{codigo}` buscar
- `PUT /api/productos/{codigo}/precio?precio=3` cambiar precio
- `DELETE /api/productos/{codigo}` eliminar
- `POST /api/productos/{codigo}/venta?cantidad=5` vender

Reglas: El precio es mayor que cero. No se repiten los códigos. No se vende más de lo que hay.

## Las capas

```text
controller   recibe la petición HTTP
  ↓
service      aplica las reglas
  ↓
repository   guarda y busca (H2 o PostgreSQL)
```

## 1️⃣ Crear el proyecto (8 min)

Elige una de las dos opciones.

### Opción A: Spring Initializr

En `start.spring.io` elige: Maven, Java 21, Spring Boot 4.x, group `com.tienda`, artifact `tienda`, package `com.tienda`, y las dependencias Spring Web, Spring Data JPA, H2 Database y PostgreSQL Driver. Descarga, descomprime y abre la carpeta en VS Code. Trae `pom.xml` y el `main`; deja `application.properties` así:

### `src/main/resources/application.properties`

```properties
spring.application.name=tienda
# Muestra en consola el SQL que genera JPA
spring.jpa.show-sql=true
```

- Con H2 no hace falta configurar la base de datos.

### Opción B: con pom.xml

En una carpeta `tienda` crea estos dos archivos y ábrela en VS Code. VS Code descarga las dependencias solo.

### `pom.xml`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0">
    <modelVersion>4.0.0</modelVersion>
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>4.1.2</version>
        <relativePath/>
    </parent>
    <groupId>com.tienda</groupId>
    <artifactId>tienda</artifactId>
    <version>0.0.1-SNAPSHOT</version>

    <properties>
        <java.version>21</java.version>
    </properties>

    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-webmvc</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>
        <dependency>
            <groupId>com.h2database</groupId>
            <artifactId>h2</artifactId>
            <scope>runtime</scope>
        </dependency>
        <dependency>
            <groupId>org.postgresql</groupId>
            <artifactId>postgresql</artifactId>
            <scope>runtime</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
        </plugins>
    </build>
</project>
```

- Las dependencias: web, JPA, H2 y el driver de PostgreSQL.

### `src/main/java/com/tienda/TiendaApplication.java`

```java
package com.tienda;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class TiendaApplication {

    public static void main(String[] args) {
        SpringApplication.run(TiendaApplication.class, args);
    }
}
```

- El `main` que arranca la aplicación.

### `src/main/resources/application.properties`

```properties
spring.application.name=tienda
# Muestra en consola el SQL que genera JPA
spring.jpa.show-sql=true
```

- Con H2 no hace falta configurar la base de datos.

## 2️⃣ Entidad y repositorio (7 min)

El producto y dónde se guarda.

### `src/main/java/com/tienda/entity/Producto.java`

```java
package com.tienda.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class Producto {

    @Id
    private String codigo;
    private String nombre;
    private double precio;
    private int stock;

    protected Producto() {
        // JPA necesita un constructor vacío
    }

    public Producto(String codigo, String nombre, double precio, int stock) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    public String getCodigo() {
        return codigo;
    }

    public String getNombre() {
        return nombre;
    }

    public double getPrecio() {
        return precio;
    }

    public void setPrecio(double precio) {
        this.precio = precio;
    }

    public int getStock() {
        return stock;
    }

    public void setStock(int stock) {
        this.stock = stock;
    }
}
```

- `@Entity`: cada producto es una fila de la tabla.
- `@Id`: el código no se repite.

### `src/main/java/com/tienda/repository/ProductoRepository.java`

```java
package com.tienda.repository;

import com.tienda.entity.Producto;
import org.springframework.data.jpa.repository.JpaRepository;

/** Spring escribe el SQL: guardar, buscar, listar y borrar ya vienen hechos. */
public interface ProductoRepository extends JpaRepository<Producto, String> {
}
```

- Al extender `JpaRepository` ya tienes `save`, `findById`, `findAll` y `delete`.

## 3️⃣ Errores (4 min)

Las dos cosas que pueden salir mal.

### `src/main/java/com/tienda/exception/ProductoNoEncontradoException.java`

```java
package com.tienda.exception;

public class ProductoNoEncontradoException extends RuntimeException {

    public ProductoNoEncontradoException(String codigo) {
        super("No existe un producto con el codigo " + codigo);
    }
}
```

- El código no existe.

### `src/main/java/com/tienda/exception/StockInsuficienteException.java`

```java
package com.tienda.exception;

public class StockInsuficienteException extends RuntimeException {

    public StockInsuficienteException(String nombre, int disponible) {
        super("No hay stock suficiente de " + nombre + ": quedan " + disponible);
    }
}
```

- Se quiere vender más de lo que hay.

## 4️⃣ Servicio (10 min)

Las reglas: CRUD y vender.

### `src/main/java/com/tienda/service/ProductoService.java`

```java
package com.tienda.service;

import com.tienda.entity.Producto;
import java.util.List;

public interface ProductoService {

    Producto registrar(Producto producto);

    List<Producto> listar();

    Producto buscar(String codigo);

    Producto cambiarPrecio(String codigo, double precio);

    void eliminar(String codigo);

    double vender(String codigo, int cantidad);
}
```

- La lista de operaciones (`interface`).

### `src/main/java/com/tienda/service/ProductoServiceImpl.java`

```java
package com.tienda.service;

import com.tienda.entity.Producto;
import com.tienda.exception.ProductoNoEncontradoException;
import com.tienda.exception.StockInsuficienteException;
import com.tienda.repository.ProductoRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class ProductoServiceImpl implements ProductoService {

    private final ProductoRepository repositorio;

    public ProductoServiceImpl(ProductoRepository repositorio) {
        this.repositorio = repositorio;
    }

    @Override
    public Producto registrar(Producto producto) {
        validarPrecio(producto.getPrecio());
        if (producto.getStock() < 0) {
            throw new IllegalArgumentException("El stock no puede ser negativo");
        }
        if (repositorio.existsById(producto.getCodigo())) {
            throw new IllegalArgumentException("Ya existe un producto con el codigo " + producto.getCodigo());
        }
        return repositorio.save(producto);
    }

    @Override
    public List<Producto> listar() {
        return repositorio.findAll();
    }

    @Override
    public Producto buscar(String codigo) {
        return repositorio.findById(codigo)
                .orElseThrow(() -> new ProductoNoEncontradoException(codigo));
    }

    @Override
    public Producto cambiarPrecio(String codigo, double precio) {
        validarPrecio(precio);
        Producto producto = buscar(codigo);
        producto.setPrecio(precio);
        return repositorio.save(producto);
    }

    @Override
    public void eliminar(String codigo) {
        repositorio.delete(buscar(codigo));
    }

    @Override
    public double vender(String codigo, int cantidad) {
        if (cantidad <= 0) {
            throw new IllegalArgumentException("La cantidad debe ser mayor que cero");
        }
        Producto producto = buscar(codigo);
        if (cantidad > producto.getStock()) {
            throw new StockInsuficienteException(producto.getNombre(), producto.getStock());
        }
        producto.setStock(producto.getStock() - cantidad);
        repositorio.save(producto);
        return producto.getPrecio() * cantidad;
    }

    private void validarPrecio(double precio) {
        if (precio <= 0) {
            throw new IllegalArgumentException("El precio debe ser mayor que cero");
        }
    }
}
```

- `vender` revisa el stock, lo descuenta y devuelve el total.

## 5️⃣ Controlador (8 min)

Las direcciones (URL) de la API.

### `src/main/java/com/tienda/controller/ProductoController.java`

```java
package com.tienda.controller;

import com.tienda.entity.Producto;
import com.tienda.service.ProductoService;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/productos")
public class ProductoController {

    private final ProductoService servicio;

    public ProductoController(ProductoService servicio) {
        this.servicio = servicio;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Producto registrar(@RequestBody Producto producto) {
        return servicio.registrar(producto);
    }

    @GetMapping
    public List<Producto> listar() {
        return servicio.listar();
    }

    @GetMapping("/{codigo}")
    public Producto buscar(@PathVariable String codigo) {
        return servicio.buscar(codigo);
    }

    @PutMapping("/{codigo}/precio")
    public Producto cambiarPrecio(@PathVariable String codigo, @RequestParam double precio) {
        return servicio.cambiarPrecio(codigo, precio);
    }

    @DeleteMapping("/{codigo}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable String codigo) {
        servicio.eliminar(codigo);
    }

    @PostMapping("/{codigo}/venta")
    public Map<String, Double> vender(@PathVariable String codigo, @RequestParam int cantidad) {
        return Map.of("total", servicio.vender(codigo, cantidad));
    }
}
```

- Recibe la petición y llama al servicio.

### `src/main/java/com/tienda/controller/ManejadorDeExcepciones.java`

```java
package com.tienda.controller;

import com.tienda.exception.ProductoNoEncontradoException;
import com.tienda.exception.StockInsuficienteException;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class ManejadorDeExcepciones {

    @ExceptionHandler(ProductoNoEncontradoException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public Map<String, String> noEncontrado(ProductoNoEncontradoException excepcion) {
        return Map.of("error", excepcion.getMessage());
    }

    @ExceptionHandler(StockInsuficienteException.class)
    @ResponseStatus(HttpStatus.CONFLICT)
    public Map<String, String> sinStock(StockInsuficienteException excepcion) {
        return Map.of("error", excepcion.getMessage());
    }

    @ExceptionHandler(IllegalArgumentException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public Map<String, String> datoInvalido(IllegalArgumentException excepcion) {
        return Map.of("error", excepcion.getMessage());
    }
}
```

- Convierte cada error en una respuesta: 404, 409 o 400.

## 6️⃣ Probar con H2 (8 min)

Pulsa Run sobre `TiendaApplication` y prueba en una terminal (Git Bash) o en Postman.

**Registrar**

```bash
curl -X POST http://localhost:8080/api/productos -H 'Content-Type: application/json' \
  -d '{"codigo":"P100","nombre":"Regla","precio":2.5,"stock":10}'
```

**Vender 5**

```bash
curl -X POST 'http://localhost:8080/api/productos/P100/venta?cantidad=5'
```

**Listar**

```bash
curl http://localhost:8080/api/productos
```

**Cambiar el precio**

```bash
curl -X PUT 'http://localhost:8080/api/productos/P100/precio?precio=3'
```

**Eliminar**

```bash
curl -X DELETE http://localhost:8080/api/productos/P100
```

✅ Vender devuelve `{"total":12.5}`. Con H2, al detener la aplicación se pierden los datos.

## 7️⃣ PostgreSQL con Docker (5 min)

Para que los datos no se pierdan.

### `docker-compose.yml`

```yaml
# PostgreSQL del mini proyecto, en el puerto 5433
name: tienda-spring

services:
  postgres:
    image: postgres:17
    container_name: tienda-spring-postgres
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: tienda
    ports:
      - "5433:5432"
    volumes:
      - tienda-datos-pg:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD", "pg_isready", "-h", "127.0.0.1", "-U", "postgres", "-d", "tienda"]
      interval: 5s
      timeout: 5s
      retries: 20

volumes:
  tienda-datos-pg:
```

- Levanta PostgreSQL en el puerto `5433` y crea la base `tienda`.

**Levantar PostgreSQL**

```bash
docker compose up -d
```

**Repite hasta ver (healthy)**

```bash
docker compose ps
```

## 8️⃣ Usar PostgreSQL (5 min)

Agrega la conexión y vuelve a pulsar Run.

### `src/main/resources/application.properties` (se actualiza: reemplaza el anterior)

```properties
spring.application.name=tienda
# Muestra en consola el SQL que genera JPA
spring.jpa.show-sql=true

# PostgreSQL (puerto 5433 del docker-compose)
spring.datasource.url=jdbc:postgresql://localhost:5433/tienda
spring.datasource.username=postgres
spring.datasource.password=postgres
# Crea o ajusta las tablas sin borrar los datos
spring.jpa.hibernate.ddl-auto=update
```

- Solo cambia la configuración: el código Java queda igual.

✅ Registra un producto, detén la aplicación, vuelve a ejecutar y lista: sigue ahí.

## 🧯 Si algo falla

Busca el mensaje que ves.

- `Port 8080 was already in use`: añade `server.port=8081` en `application.properties` y usa ese puerto.
- `Communications link failure`: PostgreSQL aún no está `(healthy)`.
- `Failed to configure a DataSource`: falta la dependencia de H2 en `pom.xml`.
- Respuesta `404` en todas las URL: tus clases deben estar dentro del paquete `com.tienda`.

## ✅ Verificación final

- [ ] Las seis operaciones responden.
- [ ] Vender descuenta el stock.
- [ ] Con PostgreSQL, los datos no se pierden.
