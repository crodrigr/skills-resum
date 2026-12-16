notas = [4.0, 3.5]

with open("notas.txt", "w", encoding="utf-8") as archivo:
    for nota in notas:
        archivo.write(f"{nota}\n")

with open("notas.txt", "w", encoding="utf-8") as archivo:
    archivo.write("5.0\n")

with open("notas.txt", encoding="utf-8") as archivo:
    print(archivo.read().split())
