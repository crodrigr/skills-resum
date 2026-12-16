import catalogo


def comprar(producto, texto):
    try:
        cantidad = int(texto)
        precio = catalogo.precio(producto)
    except ValueError:
        print(f"'{texto}' no es una cantidad")
    except KeyError:
        print(f"'{producto}' no existe")
    else:
        print(f"{cantidad} x {producto} = ${cantidad * precio}")
    finally:
        print("---")


comprar("pan", "2")
comprar("pan", "dos")
comprar("queso", "1")
