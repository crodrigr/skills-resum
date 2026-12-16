notas = {"Ana": 4.5, "Luis": 2.8, "Sara": 3.9}

for nombre in notas.keys():
    print(nombre)

print(sum(notas.values()))

for nombre, nota in notas.items():
    if nota >= 3:
        print(f"{nombre} aprobó con {nota}")
