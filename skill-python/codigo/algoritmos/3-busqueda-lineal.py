def buscar(lista, x):
    for posicion, valor in enumerate(lista):
        if valor == x:
            return posicion
    return -1


datos = [4, 8, 15, 16, 23]
print(buscar(datos, 15))
print(buscar(datos, 7))
