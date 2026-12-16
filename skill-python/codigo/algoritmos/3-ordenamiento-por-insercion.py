datos = [5, 2, 4, 6, 1]

for i in range(1, len(datos)):
    actual = datos[i]
    j = i - 1
    while j >= 0 and datos[j] > actual:
        datos[j + 1] = datos[j]
        j -= 1
    datos[j + 1] = actual
    print(datos)
