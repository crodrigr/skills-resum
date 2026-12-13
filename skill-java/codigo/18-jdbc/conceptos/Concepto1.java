import java.sql.*;

public class Concepto1 {
    static final String URL = "jdbc:mysql://localhost:3306/medisalud";

    public static void main(String[] args) throws Exception {
        try (Connection c = DriverManager.getConnection(URL, "root", "curso_java_root")) {
            System.out.println("Conectado a " + c.getCatalog());
            System.out.println("Motor: " + c.getMetaData().getDatabaseProductName());
        }
    }
}
