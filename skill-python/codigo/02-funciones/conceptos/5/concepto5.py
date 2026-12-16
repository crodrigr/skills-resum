def subtotal(precio, cantidad):
    return precio * cantidad


def con_descuento(valor, porcentaje):
    return valor - valor * porcentaje / 100


def main():
    total = con_descuento(subtotal(1500, 4), 10)
    print(f"Total: ${total:.2f}")


main()
