datos = [1, 2, 3, 4, 5]
k = 2 % len(datos)

rotada = datos[-k:] + datos[:-k]
print(rotada)
