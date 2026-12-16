with open("compras.txt", "w", encoding="utf-8") as archivo:
    archivo.write("pan\nleche\nhuevos\n")

with open("compras.txt", encoding="utf-8") as archivo:
    for numero, linea in enumerate(archivo, start=1):
        print(numero, linea.strip())
