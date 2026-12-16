# Mini proyecto — Tienda (1 hora)

Una tienda por consola: registrar, listar, buscar, cambiar, eliminar y vender productos.

**Menú:** Registrar, Listar, Buscar, Cambiar precio, Eliminar, Vender, Salir.

**Reglas:** El precio es mayor que cero. No se repiten los códigos. No se vende más de lo que hay.

## Las capas

Cada carpeta hace un solo trabajo y le pide el resto a la siguiente.

```text
vista        habla con la persona
  ↓
controlador  recibe el pedido
  ↓
service      aplica las reglas
  ↓
repository   guarda y busca (en memoria o en MySQL)
```

## 1️⃣ Producto y errores (7 min)

El producto y sus dos errores posibles.

### `src/main/java/com/tienda/entity/Producto.java`

```java
package com.tienda.entity;

public class Producto {

    private final String codigo;
    private String nombre;
    private double precio;
    private int stock;

    public Producto(String codigo, String nombre, double precio, int stock) {
        if (codigo == null || codigo.trim().isEmpty()) {
            throw new IllegalArgumentException("El codigo no puede estar vacio");
        }
        if (nombre == null || nombre.trim().isEmpty()) {
            throw new IllegalArgumentException("El nombre no puede estar vacio");
        }
        this.codigo = codigo;
        this.nombre = nombre;
        setPrecio(precio);
        setStock(stock);
    }

    public void setPrecio(double precio) {
        if (precio <= 0) {
            throw new IllegalArgumentException("El precio debe ser mayor que cero");
        }
        this.precio = precio;
    }

    public void setStock(int stock) {
        if (stock < 0) {
            throw new IllegalArgumentException("El stock no puede ser negativo");
        }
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

    public int getStock() {
        return stock;
    }

    @Override
    public String toString() {
        return codigo + " - " + nombre + " | $" + precio + " | stock: " + stock;
    }
}
```

- No deja crear un producto con datos inválidos.

### `src/main/java/com/tienda/exception/ProductoNoEncontradoException.java`

```java
package com.tienda.exception;

public class ProductoNoEncontradoException extends Exception {

    public ProductoNoEncontradoException(String codigo) {
        super("No existe un producto con el codigo " + codigo);
    }
}
```

- El código no existe.

### `src/main/java/com/tienda/exception/StockInsuficienteException.java`

```java
package com.tienda.exception;

public class StockInsuficienteException extends Exception {

    public StockInsuficienteException(String nombre, int disponible) {
        super("No hay stock suficiente de " + nombre + ": quedan " + disponible);
    }
}
```

- Se quiere vender más de lo que hay.

## 2️⃣ Repositorio (7 min)

Dónde se guardan los productos. Por ahora, en memoria.

### `src/main/java/com/tienda/repository/RepositorioProductos.java`

```java
package com.tienda.repository;

import com.tienda.entity.Producto;
import java.util.List;

/** El contrato: que se puede hacer con los productos, sin decir como se guardan. */
public interface RepositorioProductos {

    void guardar(Producto producto);

    Producto buscarPorCodigo(String codigo);

    List<Producto> listarTodos();

    void actualizar(Producto producto);

    void eliminar(String codigo);
}
```

- La lista de operaciones (`interface`).

### `src/main/java/com/tienda/repository/RepositorioProductosMemoria.java`

```java
package com.tienda.repository;

import com.tienda.entity.Producto;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class RepositorioProductosMemoria implements RepositorioProductos {

    private final Map<String, Producto> productos = new LinkedHashMap<>();

    @Override
    public void guardar(Producto producto) {
        if (productos.containsKey(producto.getCodigo())) {
            throw new IllegalArgumentException("Ya existe un producto con el codigo " + producto.getCodigo());
        }
        productos.put(producto.getCodigo(), producto);
    }

    @Override
    public Producto buscarPorCodigo(String codigo) {
        return productos.get(codigo);
    }

    @Override
    public List<Producto> listarTodos() {
        return new ArrayList<>(productos.values());
    }

    @Override
    public void actualizar(Producto producto) {
        productos.put(producto.getCodigo(), producto);
    }

    @Override
    public void eliminar(String codigo) {
        productos.remove(codigo);
    }
}
```

- Guarda en un `Map`.

## 3️⃣ Servicio (10 min)

Las reglas: CRUD y vender.

### `src/main/java/com/tienda/service/ServicioProductos.java`

```java
package com.tienda.service;

import com.tienda.entity.Producto;
import com.tienda.exception.ProductoNoEncontradoException;
import com.tienda.exception.StockInsuficienteException;
import com.tienda.repository.RepositorioProductos;
import java.util.List;

public class ServicioProductos {

    private final RepositorioProductos repositorio;

    public ServicioProductos(RepositorioProductos repositorio) {
        this.repositorio = repositorio;
    }

    // ---- CRUD ----

    public void registrar(Producto producto) {
        repositorio.guardar(producto);
    }

    public List<Producto> listar() {
        return repositorio.listarTodos();
    }

    public Producto buscar(String codigo) throws ProductoNoEncontradoException {
        Producto producto = repositorio.buscarPorCodigo(codigo);
        if (producto == null) {
            throw new ProductoNoEncontradoException(codigo);
        }
        return producto;
    }

    public void cambiarPrecio(String codigo, double precio) throws ProductoNoEncontradoException {
        Producto producto = buscar(codigo);
        producto.setPrecio(precio);
        repositorio.actualizar(producto);
    }

    public void eliminar(String codigo) throws ProductoNoEncontradoException {
        buscar(codigo);
        repositorio.eliminar(codigo);
    }

    // ---- El servicio que no es CRUD: tiene una regla de negocio ----

    public double vender(String codigo, int cantidad)
            throws ProductoNoEncontradoException, StockInsuficienteException {
        if (cantidad <= 0) {
            throw new IllegalArgumentException("La cantidad debe ser mayor que cero");
        }
        Producto producto = buscar(codigo);
        if (cantidad > producto.getStock()) {
            throw new StockInsuficienteException(producto.getNombre(), producto.getStock());
        }
        producto.setStock(producto.getStock() - cantidad);
        repositorio.actualizar(producto);
        return producto.getPrecio() * cantidad;
    }
}
```

- `vender` revisa el stock, lo descuenta y devuelve el total.

## 4️⃣ Controlador (5 min)

Une el menú con el servicio.

### `src/main/java/com/tienda/controlador/ControladorTienda.java`

```java
package com.tienda.controlador;

import com.tienda.entity.Producto;
import com.tienda.exception.ProductoNoEncontradoException;
import com.tienda.exception.StockInsuficienteException;
import com.tienda.service.ServicioProductos;
import java.util.List;

public class ControladorTienda {

    private final ServicioProductos servicio;

    public ControladorTienda(ServicioProductos servicio) {
        this.servicio = servicio;
    }

    public void registrar(String codigo, String nombre, double precio, int stock) {
        servicio.registrar(new Producto(codigo, nombre, precio, stock));
    }

    public List<Producto> listar() {
        return servicio.listar();
    }

    public Producto buscar(String codigo) throws ProductoNoEncontradoException {
        return servicio.buscar(codigo);
    }

    public void cambiarPrecio(String codigo, double precio) throws ProductoNoEncontradoException {
        servicio.cambiarPrecio(codigo, precio);
    }

    public void eliminar(String codigo) throws ProductoNoEncontradoException {
        servicio.eliminar(codigo);
    }

    public double vender(String codigo, int cantidad)
            throws ProductoNoEncontradoException, StockInsuficienteException {
        return servicio.vender(codigo, cantidad);
    }
}
```

- Recibe el pedido y llama al servicio.

## 5️⃣ Menú (9 min)

Lee lo que escribes y muestra resultados.

### `src/main/java/com/tienda/vista/VistaConsola.java`

```java
package com.tienda.vista;

import com.tienda.controlador.ControladorTienda;
import com.tienda.entity.Producto;
import com.tienda.exception.ProductoNoEncontradoException;
import com.tienda.exception.StockInsuficienteException;
import java.util.Scanner;

public class VistaConsola {

    private final ControladorTienda controlador;
    private final Scanner lector = new Scanner(System.in);

    public VistaConsola(ControladorTienda controlador) {
        this.controlador = controlador;
    }

    public void mostrarMenu() {
        String opcion = "";
        while (!opcion.equals("7")) {
            System.out.println();
            System.out.println("=== Tienda ===");
            System.out.println("1. Registrar  2. Listar  3. Buscar  4. Cambiar precio");
            System.out.println("5. Eliminar   6. Vender  7. Salir");
            opcion = pedir("Opcion");
            try {
                ejecutar(opcion);
            } catch (NumberFormatException excepcion) {
                System.out.println("Escribe un numero valido");
            } catch (IllegalArgumentException | ProductoNoEncontradoException
                    | StockInsuficienteException excepcion) {
                System.out.println(excepcion.getMessage());
            }
        }
        System.out.println("Hasta pronto.");
    }

    private void ejecutar(String opcion) throws ProductoNoEncontradoException, StockInsuficienteException {
        switch (opcion) {
            case "1":
                controlador.registrar(pedir("Codigo"), pedir("Nombre"),
                        Double.parseDouble(pedir("Precio")), Integer.parseInt(pedir("Stock")));
                System.out.println("Producto registrado");
                break;
            case "2":
                if (controlador.listar().isEmpty()) {
                    System.out.println("No hay productos");
                }
                for (Producto producto : controlador.listar()) {
                    System.out.println(producto);
                }
                break;
            case "3":
                System.out.println(controlador.buscar(pedir("Codigo")));
                break;
            case "4":
                controlador.cambiarPrecio(pedir("Codigo"), Double.parseDouble(pedir("Nuevo precio")));
                System.out.println("Precio actualizado");
                break;
            case "5":
                controlador.eliminar(pedir("Codigo"));
                System.out.println("Producto eliminado");
                break;
            case "6":
                double total = controlador.vender(pedir("Codigo"), Integer.parseInt(pedir("Cantidad")));
                System.out.println("Venta realizada. Total: $" + total);
                break;
            case "7":
                break;
            default:
                System.out.println("Opcion no valida");
        }
    }

    private String pedir(String dato) {
        System.out.print(dato + ": ");
        return lector.nextLine();
    }
}
```

- El menú se repite hasta elegir 7.

## 6️⃣ Probar en memoria (4 min)

`Principal` conecta las piezas.

### `src/main/java/com/tienda/Principal.java`

```java
package com.tienda;

import com.tienda.controlador.ControladorTienda;
import com.tienda.repository.RepositorioProductos;
import com.tienda.repository.RepositorioProductosMemoria;
import com.tienda.service.ServicioProductos;
import com.tienda.vista.VistaConsola;

public class Principal {

    public static void main(String[] args) {
        // Aqui se decide donde se guardan los datos.
        RepositorioProductos repositorio = new RepositorioProductosMemoria();
        ServicioProductos servicio = new ServicioProductos(repositorio);
        ControladorTienda controlador = new ControladorTienda(servicio);
        new VistaConsola(controlador).mostrarMenu();
    }
}
```

- Crea cada pieza y se la pasa a la siguiente.

**Pulsa Run sobre main y escribe: registrar, vender y listar**

```text
1
P100
Regla
2.5
10
6
P100
5
2
7
```

✅ Total $12.5 y quedan 5. Al salir se pierden los datos.

## 7️⃣ MySQL con Docker (5 min)

Para que los datos no se pierdan.

### `sql/tienda.sql`

```sql
-- Base de datos del mini proyecto. Se puede ejecutar mas de una vez.
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS tienda CHARACTER SET utf8mb4;

USE tienda;

CREATE TABLE IF NOT EXISTS productos (
    codigo VARCHAR(20) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL
);

INSERT IGNORE INTO productos (codigo, nombre, precio, stock) VALUES
    ('P001', 'Cuaderno', 3.50, 20),
    ('P002', 'Lápiz', 0.80, 100),
    ('P003', 'Calculadora', 15.00, 5);
```

- Crea la base, la tabla y tres productos.

### `docker-compose.yml`

```yaml
# MySQL del mini proyecto. Usa el puerto 3307 para no chocar con el del proyecto final.
# `name` evita que Docker lo confunda con otra carpeta llamada igual.
name: tienda-mini

services:
  mysql:
    image: mysql:8.0
    container_name: tienda-mysql
    environment:
      MYSQL_ROOT_PASSWORD: root
    ports:
      - "3307:3306"
    volumes:
      - tienda-datos:/var/lib/mysql
      - ./sql:/docker-entrypoint-initdb.d:ro
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "127.0.0.1", "-uroot", "-proot"]
      interval: 5s
      timeout: 5s
      retries: 20

volumes:
  tienda-datos:
```

- Levanta MySQL en el puerto `3307`.

**Levantar MySQL**

```text
docker compose up -d
```

**Repite hasta ver (healthy)**

```text
docker compose ps
```

## 8️⃣ Usar MySQL (10 min)

Agregas el DAO y cambias una línea en `Principal`.

### `src/main/java/com/tienda/persistencia/jdbc/ConexionBD.java` (nuevo)

```java
package com.tienda.persistencia.jdbc;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public final class ConexionBD {

    private static final String URL = "jdbc:mysql://localhost:3307/tienda";
    private static final String USUARIO = "root";
    private static final String CLAVE = "root";

    private ConexionBD() {
    }

    public static Connection obtenerConexion() throws SQLException {
        return DriverManager.getConnection(URL, USUARIO, CLAVE);
    }
}
```

- Datos de conexión.

### `src/main/java/com/tienda/persistencia/jdbc/ProductoDAO.java` (nuevo)

```java
package com.tienda.persistencia.jdbc;

import com.tienda.entity.Producto;
import com.tienda.repository.RepositorioProductos;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.SQLIntegrityConstraintViolationException;
import java.util.ArrayList;
import java.util.List;

public class ProductoDAO implements RepositorioProductos {

    @Override
    public void guardar(Producto producto) {
        String sql = "INSERT INTO productos (codigo, nombre, precio, stock) VALUES (?, ?, ?, ?)";
        try (Connection conexion = ConexionBD.obtenerConexion();
             PreparedStatement sentencia = conexion.prepareStatement(sql)) {
            sentencia.setString(1, producto.getCodigo());
            sentencia.setString(2, producto.getNombre());
            sentencia.setDouble(3, producto.getPrecio());
            sentencia.setInt(4, producto.getStock());
            sentencia.executeUpdate();
        } catch (SQLIntegrityConstraintViolationException excepcion) {
            throw new IllegalArgumentException("Ya existe un producto con el codigo " + producto.getCodigo());
        } catch (SQLException excepcion) {
            throw new RuntimeException("No se pudo guardar el producto", excepcion);
        }
    }

    @Override
    public Producto buscarPorCodigo(String codigo) {
        String sql = "SELECT codigo, nombre, precio, stock FROM productos WHERE codigo = ?";
        try (Connection conexion = ConexionBD.obtenerConexion();
             PreparedStatement sentencia = conexion.prepareStatement(sql)) {
            sentencia.setString(1, codigo);
            try (ResultSet fila = sentencia.executeQuery()) {
                return fila.next() ? convertir(fila) : null;
            }
        } catch (SQLException excepcion) {
            throw new RuntimeException("No se pudo buscar el producto", excepcion);
        }
    }

    @Override
    public List<Producto> listarTodos() {
        String sql = "SELECT codigo, nombre, precio, stock FROM productos ORDER BY codigo";
        List<Producto> productos = new ArrayList<>();
        try (Connection conexion = ConexionBD.obtenerConexion();
             PreparedStatement sentencia = conexion.prepareStatement(sql);
             ResultSet fila = sentencia.executeQuery()) {
            while (fila.next()) {
                productos.add(convertir(fila));
            }
        } catch (SQLException excepcion) {
            throw new RuntimeException("No se pudo listar los productos", excepcion);
        }
        return productos;
    }

    @Override
    public void actualizar(Producto producto) {
        String sql = "UPDATE productos SET nombre = ?, precio = ?, stock = ? WHERE codigo = ?";
        try (Connection conexion = ConexionBD.obtenerConexion();
             PreparedStatement sentencia = conexion.prepareStatement(sql)) {
            sentencia.setString(1, producto.getNombre());
            sentencia.setDouble(2, producto.getPrecio());
            sentencia.setInt(3, producto.getStock());
            sentencia.setString(4, producto.getCodigo());
            sentencia.executeUpdate();
        } catch (SQLException excepcion) {
            throw new RuntimeException("No se pudo actualizar el producto", excepcion);
        }
    }

    @Override
    public void eliminar(String codigo) {
        String sql = "DELETE FROM productos WHERE codigo = ?";
        try (Connection conexion = ConexionBD.obtenerConexion();
             PreparedStatement sentencia = conexion.prepareStatement(sql)) {
            sentencia.setString(1, codigo);
            sentencia.executeUpdate();
        } catch (SQLException excepcion) {
            throw new RuntimeException("No se pudo eliminar el producto", excepcion);
        }
    }

    private Producto convertir(ResultSet fila) throws SQLException {
        return new Producto(fila.getString("codigo"), fila.getString("nombre"),
                fila.getDouble("precio"), fila.getInt("stock"));
    }
}
```

- Lo mismo que el repositorio en memoria, pero con SQL.

### `src/main/java/com/tienda/Principal.java` (se actualiza: reemplaza el anterior)

```java
package com.tienda;

import com.tienda.controlador.ControladorTienda;
import com.tienda.persistencia.jdbc.ProductoDAO;
import com.tienda.repository.RepositorioProductos;
import com.tienda.service.ServicioProductos;
import com.tienda.vista.VistaConsola;

public class Principal {

    public static void main(String[] args) {
        // Aqui se decide donde se guardan los datos.
        RepositorioProductos repositorio = new ProductoDAO();
        ServicioProductos servicio = new ServicioProductos(repositorio);
        ControladorTienda controlador = new ControladorTienda(servicio);
        new VistaConsola(controlador).mostrarMenu();
    }
}
```

- Ahora usa `ProductoDAO`.

### Opción A: descargar el conector

Descárgalo en la carpeta `lib`.

**Ubuntu, macOS o Git Bash**

```text
curl --create-dirs -o lib/mysql-connector-j-8.3.0.jar https://repo1.maven.org/maven2/com/mysql/mysql-connector-j/8.3.0/mysql-connector-j-8.3.0.jar
```

**Windows (PowerShell)**

```text
curl.exe --create-dirs -o lib/mysql-connector-j-8.3.0.jar https://repo1.maven.org/maven2/com/mysql/mysql-connector-j/8.3.0/mysql-connector-j-8.3.0.jar
```

### Opción B: con Maven

Crea `pom.xml` en `TiendaMini`. VS Code descarga el conector solo; no necesitas `lib`.

### `pom.xml` (nuevo)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.tienda</groupId>
    <artifactId>tienda-mini</artifactId>
    <version>1.0</version>

    <properties>
        <maven.compiler.release>17</maven.compiler.release>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>

    <dependencies>
        <!-- El conector de MySQL: Maven lo descarga solo -->
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
            <version>8.3.0</version>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-compiler-plugin</artifactId>
                <version>3.13.0</version>
            </plugin>
        </plugins>
    </build>
</project>
```

- Le dice a Maven qué conector necesita.

✅ Con cualquiera de las dos: pulsa Run, registra un producto, sal, vuelve a ejecutar y lista.

## 🧯 Si algo falla

Busca el mensaje que ves.

- `cannot find symbol`: falta un archivo de un paso anterior.
- `Communications link failure`: MySQL aún no está `(healthy)`.
- `No suitable driver found`: falta el conector en `lib` (opción A) o en `pom.xml` (opción B).

## ✅ Verificación final

- [ ] El menú funciona.
- [ ] Vender descuenta el stock.
- [ ] Con MySQL, los datos no se pierden.
