import java.io.File;

public class Concepto1 {
    public static void main(String[] args) throws Exception {
        File f = new File("demo.txt");
        System.out.println(f.exists());
        f.createNewFile();
        System.out.println(f.exists() + " bytes=" + f.length());
        System.out.println(f.delete());
    }
}
