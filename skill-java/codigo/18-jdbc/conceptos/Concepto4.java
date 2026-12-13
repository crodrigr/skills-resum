import java.sql.*;

public class Concepto4 {
    static final String URL = "jdbc:mysql://localhost:3306/medisalud";

    public static void main(String[] args) throws Exception {
        String malicioso = "' OR '1'='1";
        try (Connection c = DriverManager.getConnection(URL, "root", "curso_java_root");
             PreparedStatement ps = c.prepareStatement(
                     "SELECT COUNT(*) FROM (SELECT 'Ana' AS nombre) t WHERE nombre = ?")) {
            ps.setString(1, malicioso);              // viaja como dato
            try (ResultSet r = ps.executeQuery()) {
                r.next();
                System.out.println("Filas robadas: " + r.getInt(1));
            }
        }
    }
}
