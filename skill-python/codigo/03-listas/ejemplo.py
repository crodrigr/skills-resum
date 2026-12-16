notas = [3.5, 4.8, 2.0]
notas.append(4.1)

print("Notas:", notas)
print("Ordenadas:", sorted(notas, reverse=True))

aprobadas = []
for nota in notas:
    if nota >= 3:
        aprobadas.append(nota)

print("Aprobadas:", aprobadas)
print("Promedio:", round(sum(notas) / len(notas), 2))
