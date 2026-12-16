def busqueda_binaria(lista, x):
    inicio, fin = 0, len(lista) - 1
    while inicio <= fin:
        medio = (inicio + fin) // 2
        print("Reviso la posicion", medio, "=", lista[medio])
        if lista[medio] == x:
            return medio
        if lista[medio] < x:
            inicio = medio + 1
        else:
            fin = medio - 1
    return -1


print("Encontrado en", busqueda_binaria([2, 5, 8, 12, 16, 23, 38], 23))
