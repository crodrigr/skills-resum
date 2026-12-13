import java.sql.*;

public class Concepto3 {
    static final String URL = "jdbc:mysql://localhost:3306/medisalud";

    public static void main(String[] args) throws Exception {
        try (Connection c = DriverManager.getConnection(URL, "root", "curso_java_root");
             Statement s = c.createStatement()) {
            s.executeUpdate("DROP TABLE IF EXISTS tareas");
            s.executeUpdate("CREATE TABLE tareas (nombre VARCHAR(30), hecha BOOLEAN)");
            System.out.println(s.executeUpdate(
                    "INSERT INTO tareas VALUES ('leer', false), ('repasar', false)"));
            System.out.println(s.executeUpdate("UPDATE tareas SET hecha = true"));
            System.out.println(s.executeUpdate("DELETE FROM tareas WHERE nombre = 'leer'"));
        }
    }
}
