precios = [3200, 1500, 4800, 900]
precios.append(2500)

caros = 0
for precio in precios:
    if precio > 2000:
        caros += 1

print("Ordenados:", sorted(precios))
print("Mas caro:", max(precios))
print("Mayores de 2000:", caros)
