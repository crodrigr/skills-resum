def dividir(a, b):
    try:
        return int(a) / int(b)
    except ValueError:
        return "Escribe solo numeros"
    except ZeroDivisionError:
        return "No se puede dividir entre cero"


print(dividir("10", "4"))
print(dividir("diez", "4"))
print(dividir("10", "0"))
