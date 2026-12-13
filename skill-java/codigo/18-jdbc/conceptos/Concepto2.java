import java.sql.*;

public class Concepto2 {
    static final String URL = "jdbc:mysql://localhost:3306/medisalud";

    public static void main(String[] args) throws Exception {
        try (Connection c = DriverManager.getConnection(URL, "root", "curso_java_root");
             Statement s = c.createStatement();
             ResultSet r = s.executeQuery("SELECT 'Ana' AS nombre UNION SELECT 'Luis'")) {
            while (r.next()) {                       // fila por fila
                System.out.println(r.getString("nombre"));
            }
        }
    }
}
