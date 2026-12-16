def suma_divisores(n):
    total = 0
    for d in range(1, n):
        if n % d == 0:
            total += d
    return total


for numero in range(2, 501):
    if suma_divisores(numero) == numero:
        print(numero)
