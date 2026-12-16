"""Menu de la tienda."""
import archivo
import productos

RUTA = "tienda.txt"


def listar(inventario):
    if not inventario:
        print("No hay productos.")
    for codigo, p in inventario.items():
        print(f"{codigo} | {p['nombre']} | ${p['precio']:.2f} | quedan {p['stock']}")


def main():
    inventario = archivo.cargar(RUTA)
    while True:
        print("\n1. Registrar  2. Listar  3. Vender  4. Salir")
        opcion = input("Opcion: ").strip()
        try:
            if opcion == "1":
                codigo = input("Codigo: ").strip()
                nombre = input("Nombre: ").strip()
                precio = float(input("Precio: "))
                stock = int(input("Stock: "))
                productos.registrar(inventario, codigo, nombre, precio, stock)
                print("Producto registrado.")
            elif opcion == "2":
                listar(inventario)
            elif opcion == "3":
                codigo = input("Codigo: ").strip()
                cantidad = int(input("Cantidad: "))
                total = productos.vender(inventario, codigo, cantidad)
                print(f"Total: ${total:.2f}")
            elif opcion == "4":
                print("Hasta pronto.")
                break
            else:
                print("Opcion no valida.")
        except ValueError as error:
            print("Dato invalido:", error)
        except KeyError:
            print("No existe ese codigo.")
        except productos.StockInsuficiente as error:
            print(error)
        archivo.guardar(RUTA, inventario)


if __name__ == "__main__":
    main()
