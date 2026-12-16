datos = [1, 2, 3, 4, 5]
i, j = 0, len(datos) - 1

while i < j:
    datos[i], datos[j] = datos[j], datos[i]
    i += 1
    j -= 1

print(datos)
