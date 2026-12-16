def es_par(n):
    return n % 2 == 0


def describir(n):
    if es_par(n):
        return f"{n} es par"
    return f"{n} es impar"


print(describir(4))
print(describir(7))
