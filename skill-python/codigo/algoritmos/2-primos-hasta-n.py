def es_primo(n):
    if n < 2:
        return False
    for divisor in range(2, n):
        if n % divisor == 0:
            return False
    return True


def primos_hasta(limite):
    for numero in range(2, limite + 1):
        if es_primo(numero):
            print(numero, end=" ")
    print()


primos_hasta(30)
