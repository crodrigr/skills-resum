import java.sql.*;

public class Ejemplo {
    static final String URL = "jdbc:mysql://localhost:3306/medisalud";

    public static void main(String[] args) throws SQLException {
        try (Connection c = DriverManager.getConnection(URL, "root", "curso_java_root");
             Statement s = c.createStatement()) {

            s.executeUpdate("DROP TABLE IF EXISTS pacientes");
            s.executeUpdate("CREATE TABLE pacientes (nombre VARCHAR(50), edad INT)");

            try (PreparedStatement ps =
                    c.prepareStatement("INSERT INTO pacientes VALUES (?, ?)")) {
                ps.setString(1, "Ana");
                ps.setInt(2, 34);
                System.out.println("Filas insertadas: " + ps.executeUpdate());
            }

            try (ResultSet r = s.executeQuery("SELECT nombre, edad FROM pacientes")) {
                while (r.next()) {
                    System.out.println(r.getString("nombre") + " - " + r.getInt("edad"));
                }
            }
        }
    }
}
