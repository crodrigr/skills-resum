notas = [4.0, 2.5, 3.8]

for posicion, nota in enumerate(notas, start=1):
    estado = "aprobada" if nota >= 3 else "reprobada"
    print(posicion, nota, estado)

print("Cantidad:", len(notas))
print("Promedio:", round(sum(notas) / len(notas), 2))
print("Mayor:", max(notas), "Menor:", min(notas))
