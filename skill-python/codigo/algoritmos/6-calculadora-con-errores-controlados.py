import operator

OPERACIONES = {"+": operator.add, "-": operator.sub, "*": operator.mul, "/": operator.truediv}


def calcular(entrada):
    try:
        a, op, b = entrada.split()
        resultado = OPERACIONES[op](float(a), float(b))
    except ValueError:
        print(f"{entrada!r}: formato invalido")
    except KeyError:
        print(f"{entrada!r}: operador desconocido")
    except ZeroDivisionError:
        print(f"{entrada!r}: no se divide entre cero")
    else:
        print(f"{entrada} = {resultado}")


for entrada in ("8 * 2", "7 / 0", "3 ^ 2", "hola"):
    calcular(entrada)
