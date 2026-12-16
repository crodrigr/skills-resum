def calcular_propina(monto, porcentaje=10):
    return monto * porcentaje / 100


def dividir_entre(total, personas):
    return total / personas


def formatear(valor):
    return f"${valor:.2f}"


def main():
    monto = 80.0
    propina = calcular_propina(monto, 15)
    total = monto + propina
    print("Propina:", formatear(propina))
    print("Total:", formatear(total))
    print("Cada persona paga:", formatear(dividir_entre(total, 2)))


main()
