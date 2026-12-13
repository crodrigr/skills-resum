import java.sql.*;

public class Solucion {
    static final String URL = "jdbc:mysql://localhost:3306/medisalud";

    public static void main(String[] args) throws SQLException {
        try (Connection c = DriverManager.getConnection(URL, "root", "curso_java_root");
             Statement s = c.createStatement()) {
            s.executeUpdate("DROP TABLE IF EXISTS libros");
            s.executeUpdate("CREATE TABLE libros (titulo VARCHAR(50), precio INT)");

            try (PreparedStatement ps = c.prepareStatement("INSERT INTO libros VALUES (?, ?)")) {
                ps.setString(1, "Momo");
                ps.setInt(2, 20);
                ps.executeUpdate();
                ps.setString(1, "Ulises");
                ps.setInt(2, 35);
                ps.executeUpdate();
            }

            try (PreparedStatement ps =
                    c.prepareStatement("SELECT titulo FROM libros WHERE precio > ?")) {
                ps.setInt(1, 25);
                try (ResultSet r = ps.executeQuery()) {
                    while (r.next()) System.out.println(r.getString("titulo"));
                }
            }
        }
    }
}
