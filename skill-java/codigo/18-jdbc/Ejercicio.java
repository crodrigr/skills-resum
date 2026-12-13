import java.sql.*;

public class Ejercicio {
    static final String URL = "jdbc:mysql://localhost:3306/medisalud";

    public static void main(String[] args) throws SQLException {
        try (Connection c = DriverManager.getConnection(URL, "root", "curso_java_root");
             Statement s = c.createStatement()) {
            // TODO 1: crea la tabla libros
            // TODO 2: inserta dos libros con PreparedStatement
            // TODO 3: consulta los de precio mayor que 25
        }
    }
}
