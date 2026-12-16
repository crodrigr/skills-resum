def dos_suma(numeros, objetivo):
    vistos = {}
    for posicion, n in enumerate(numeros):
        falta = objetivo - n
        if falta in vistos:
            return vistos[falta], posicion
        vistos[n] = posicion
    return None


print(dos_suma([2, 11, 7, 15], 9))
