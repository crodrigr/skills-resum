datos = [8, 3, 15, 1, 9]
mayor = menor = datos[0]

for x in datos:
    if x > mayor:
        mayor = x
    if x < menor:
        menor = x

print("Mayor:", mayor, "Menor:", menor)
