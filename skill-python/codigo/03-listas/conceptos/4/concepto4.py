edades = [23, 17, 40, 31]

print(sorted(edades))
print(edades)                 # no cambió
edades.sort(reverse=True)
print(edades)                 # ahora sí

personas = [("Ana", 30), ("Luis", 19)]
print(sorted(personas, key=lambda p: p[1]))


def burbuja(lista):
    for i in range(len(lista) - 1):
        for j in range(len(lista) - 1 - i):
            if lista[j] > lista[j + 1]:
                lista[j], lista[j + 1] = lista[j + 1], lista[j]
    return lista


print(burbuja([5, 2, 9, 1]))
