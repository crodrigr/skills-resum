# Mini proyecto — Tienda (1 hora)

Una tienda por consola para practicar en una hora las mismas capas del proyecto final: registrar, listar, buscar, cambiar y eliminar productos, y venderlos.

**Menú:** Registrar, Listar, Buscar, Cambiar precio, Eliminar, Vender, Salir.

**Reglas:** El precio es mayor que cero y el stock no puede ser negativo. No se repiten los códigos. No se puede vender más de lo que hay.

## Las capas

Una capa es una carpeta con clases que hacen **un mismo tipo de trabajo**. Cada una hace lo suyo y
le pide el resto a otra. Así encuentras rápido un error, puedes cambiar una parte (memoria por MySQL)
sin tocar las demás y no repites reglas.

```text
vista          VistaConsola                 habla con la persona
  |  pide una acción
controlador    ControladorTienda            recibe la petición
  |  delega
service        ServicioProductos            aplica las reglas
  |  pide guardar o buscar
repository     RepositorioProductos         el contrato (interface)
  ^  lo cumplen
memoria        RepositorioProductosMemoria  guarda en un Map
persistencia   ProductoDAO                  guarda en MySQL
```

`entity` (`Producto`) es el dato que viaja entre las capas.

| Capa | Sí hace | No hace |
|---|---|---|
| vista | Preguntar, leer, imprimir, mostrar errores | Decidir reglas ni escribir SQL |
| controlador | Coordinar una petición | Leer el teclado ni imprimir |
| service | Validar, calcular, cambiar el stock | Saber si hay MySQL o memoria |
| repository | Declarar qué se puede guardar y buscar | Decir cómo se guarda (la interface) |
| persistencia | Cumplir el contrato con SQL | Decidir si una venta está permitida |
| entity | Cuidar sus propios datos | Saber de menús o bases de datos |

**Cómo se unen:** una capa no crea a la de abajo, **la recibe por el constructor**. `Principal`
decide qué clase cumple el contrato.

**Un viaje completo, «Vender»:** la vista pide código y cantidad → el controlador llama a `vender` →
el servicio busca el producto, comprueba el stock y lo descuenta → `actualizar` del repositorio →
el DAO hace el `UPDATE` → el total vuelve hasta la vista. Si falta stock, sube una excepción y la
vista muestra el mensaje.

## 🧰 Antes de empezar: carpetas (3 min)

Necesitas el JDK 17 o superior. Docker solo hace falta desde el paso 7.

**Ubuntu, macOS o Git Bash**

```text
mkdir -p TiendaMini/sql TiendaMini/lib
cd TiendaMini
mkdir -p src/main/java/com/tienda/entity src/main/java/com/tienda/exception src/main/java/com/tienda/repository src/main/java/com/tienda/service src/main/java/com/tienda/controlador src/main/java/com/tienda/vista src/main/java/com/tienda/persistencia/jdbc
```

**Windows (PowerShell)**

```text
mkdir TiendaMini
cd TiendaMini
mkdir sql, lib
mkdir src/main/java/com/tienda/entity, src/main/java/com/tienda/exception, src/main/java/com/tienda/repository, src/main/java/com/tienda/service, src/main/java/com/tienda/controlador, src/main/java/com/tienda/vista, src/main/java/com/tienda/persistencia/jdbc
```

✅ Todas las rutas de los pasos siguientes se cuentan desde `TiendaMini`.

## 1️⃣ Entidad y excepciones (7 min)

El dato del negocio, con sus reglas propias, y dos errores con nombre.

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

- El dato que viaja entre las capas.
- El constructor y los `set` impiden un producto inválido.
- `codigo` es `final`: no cambia nunca.

### `src/main/java/com/tienda/exception/ProductoNoEncontradoException.java`

```java
package com.tienda.exception;

public class ProductoNoEncontradoException extends Exception {

    public ProductoNoEncontradoException(String codigo) {
        super("No existe un producto con el codigo " + codigo);
    }
}
```

- Se lanza cuando el código no existe.
- `extends Exception`: quien llama debe tratarla.

### `src/main/java/com/tienda/exception/StockInsuficienteException.java`

```java
package com.tienda.exception;

public class StockInsuficienteException extends Exception {

    public StockInsuficienteException(String nombre, int disponible) {
        super("No hay stock suficiente de " + nombre + ": quedan " + disponible);
    }
}
```

- Se lanza al vender más de lo que hay.

**Ubuntu, macOS o Git Bash: compilar**

```text
javac -d out $(find src/main/java -name "*.java")
```

**Windows (PowerShell): compilar**

```text
javac -d out (Get-ChildItem -Recurse -Filter *.java src/main/java).FullName
```

✅ Compila: si no aparece ningún mensaje, está bien.

## 2️⃣ Repositorio: contrato y memoria (7 min)

Primero qué se puede hacer con los productos; después una forma de hacerlo.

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

- Las cinco operaciones que necesita el CRUD.
- Es una `interface`: no dice dónde se guarda.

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

- Cumple el contrato con un `Map`.
- No permite dos productos con el mismo código.
- Los datos se pierden al salir.

**Ubuntu, macOS o Git Bash: compilar**

```text
javac -d out $(find src/main/java -name "*.java")
```

**Windows (PowerShell): compilar**

```text
javac -d out (Get-ChildItem -Recurse -Filter *.java src/main/java).FullName
```

✅ Compila: si no aparece ningún mensaje, está bien.

## 3️⃣ Servicio: CRUD y vender (10 min)

Las reglas del negocio. `vender` es el servicio que no es CRUD.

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

- Recibe el contrato por el constructor, no una clase concreta.
- `buscar`: si no existe, lanza la excepción; los demás lo reutilizan.
- `vender`: valida la cantidad y el stock, descuenta, guarda y devuelve el total.

**Ubuntu, macOS o Git Bash: compilar**

```text
javac -d out $(find src/main/java -name "*.java")
```

**Windows (PowerShell): compilar**

```text
javac -d out (Get-ChildItem -Recurse -Filter *.java src/main/java).FullName
```

✅ Compila: si no aparece ningún mensaje, está bien.

## 4️⃣ Controlador (5 min)

El intermediario entre el menú y el servicio.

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

- Recibe lo que pide la vista y llama al servicio.
- Crea el `Producto` a partir de los datos.
- No lee del teclado ni imprime.

**Ubuntu, macOS o Git Bash: compilar**

```text
javac -d out $(find src/main/java -name "*.java")
```

**Windows (PowerShell): compilar**

```text
javac -d out (Get-ChildItem -Recurse -Filter *.java src/main/java).FullName
```

✅ Compila: si no aparece ningún mensaje, está bien.

## 5️⃣ Vista: el menú (9 min)

La única capa que habla con la persona.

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

- El bucle repite el menú hasta elegir 7.
- Cada opción pide datos y llama al controlador.
- Los `catch` muestran el mensaje y el programa sigue.

**Ubuntu, macOS o Git Bash: compilar**

```text
javac -d out $(find src/main/java -name "*.java")
```

**Windows (PowerShell): compilar**

```text
javac -d out (Get-ChildItem -Recurse -Filter *.java src/main/java).FullName
```

✅ Compila: si no aparece ningún mensaje, está bien.

## 6️⃣ Principal: unir y probar en memoria (4 min)

`Principal` crea las piezas y las conecta. Todavía no hace falta base de datos.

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

- Crea repositorio, servicio, controlador y vista.
- Cada uno recibe al anterior por el constructor.

**Ubuntu, macOS o Git Bash: compilar**

```text
javac -d out $(find src/main/java -name "*.java")
```

**Windows (PowerShell): compilar**

```text
javac -d out (Get-ChildItem -Recurse -Filter *.java src/main/java).FullName
```

**Ejecutar**

```text
java -cp out com.tienda.Principal
```

**Prueba: registrar, vender y listar**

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

✅ La venta suma $12.5 y el producto queda con stock 5. Al salir, los datos se pierden: eso lo arregla el paso 8.

## 7️⃣ MySQL con Docker (5 min)

Abre Docker y crea el script de la base y el archivo que levanta MySQL.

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
- `SET NAMES utf8mb4` conserva las tildes.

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
- Ejecuta los `.sql` de la carpeta `sql` en el primer arranque.

**Levantar MySQL**

```text
docker compose up -d
```

**Repite hasta ver (healthy)**

```text
docker compose ps
```

## 8️⃣ Cambiar a MySQL (10 min)

Se crea el DAO y en `Principal` cambia una línea de decisión. Vista, controlador y servicio no se tocan.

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

- Los datos de conexión en un solo lugar.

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

- Cumple el mismo contrato que la versión en memoria.
- Los `?` evitan la inyección SQL.
- `convertir` pasa una fila a un `Producto`.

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

- Cambia qué clase cumple el contrato: `ProductoDAO` en vez de la de memoria.

**Descargar el conector en lib (Ubuntu, macOS o Git Bash)**

```text
curl -o lib/mysql-connector-j-8.3.0.jar https://repo1.maven.org/maven2/com/mysql/mysql-connector-j/8.3.0/mysql-connector-j-8.3.0.jar
```

**Descargar el conector en lib (Windows PowerShell)**

```text
curl.exe -o lib/mysql-connector-j-8.3.0.jar https://repo1.maven.org/maven2/com/mysql/mysql-connector-j/8.3.0/mysql-connector-j-8.3.0.jar
```

**Ubuntu, macOS o Git Bash: compilar**

```text
javac -d out $(find src/main/java -name "*.java")
```

**Windows (PowerShell): compilar**

```text
javac -d out (Get-ChildItem -Recurse -Filter *.java src/main/java).FullName
```

**Ubuntu, macOS o Git Bash: ejecutar**

```text
java -cp "out:lib/mysql-connector-j-8.3.0.jar" com.tienda.Principal
```

**Windows: ejecutar**

```text
java -cp "out;lib/mysql-connector-j-8.3.0.jar" com.tienda.Principal
```

**Prueba: registrar y vender**

```text
1
P100
Regla
2.5
10
6
P100
5
7
```

**Prueba: ejecuta otra vez y lista**

```text
2
7
```

✅ En la segunda ejecución `P100` sigue ahí con stock 5: ahora los datos se guardan.

## 🏁 Y ahora, el proyecto final

Ya usaste las mismas piezas. El proyecto final tiene más clases de cada una.

- `Producto` → `Paciente`, `Medico`, `Cita` y `Factura`.
- `ServicioProductos` → un servicio por cada dato: `ServicioCitas`, `ServicioFacturacion`...
- `vender` → `atenderCita` y `facturarCita`: servicios con reglas.
- `RepositorioProductos` y `ProductoDAO` → un contrato y un DAO por dato.
- `ControladorTienda` y `VistaConsola` → la misma idea, con un menú más grande.
- Se suman patrones: State, Observer, Strategy, Decorator, Facade, Builder y Singleton, y un hilo para los avisos.

## 🧯 Si algo falla

Busca lo que ves en la pantalla.

- `cannot find symbol`: falta un archivo de un paso anterior o su nombre no coincide.
- `Communications link failure`: MySQL aún no está `(healthy)`.
- `No suitable driver found`: el conector no está en `lib` o falta en `-cp`.
- `port is already allocated`: otro programa usa el puerto 3307.
- `Table ... doesn't exist`: ejecuta `docker compose down -v` (borra los datos) y `docker compose up -d`.

## ✅ Verificación final

- [ ] El programa compila y muestra el menú.
- [ ] Puedo registrar, listar, buscar, cambiar el precio y eliminar.
- [ ] Vender descuenta el stock y muestra el total.
- [ ] Vender más de lo que hay muestra un mensaje.
- [ ] Con MySQL, los datos siguen ahí al volver a ejecutar.
- [ ] Sé decir qué hace cada capa y a cuál llama.
