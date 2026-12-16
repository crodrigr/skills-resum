def comprar(texto):
    try:
        cantidad = int(texto)
        if cantidad <= 0:
            raise ValueError
    except ValueError:
        print(f"'{texto}' no es una cantidad valida")
    else:
        print("Compra de", cantidad, "unidades")
    finally:
        print("Fin del intento")


comprar("3")
comprar("cero")
comprar("-2")
