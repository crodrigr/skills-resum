votos = ["rojo", "azul", "rojo", "verde", "rojo", "azul"]
conteo = {}

for color in votos:
    conteo[color] = conteo.get(color, 0) + 1

for color, total in sorted(conteo.items()):
    print(f"{color}: {total}")

print("Ganador:", max(conteo, key=conteo.get))
