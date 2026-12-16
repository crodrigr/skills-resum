def dividir(a, b):
    try:
        return float(a) / float(b)
    except ZeroDivisionError:
        return "No se puede dividir entre cero"
    except ValueError:
        return "Eso no es un numero"


print(dividir("10", "4"))
print(dividir("10", "0"))
print(dividir("diez", "2"))
