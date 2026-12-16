with open("ventas.txt", "w", encoding="utf-8") as archivo:
    archivo.write("pan,3000\nleche,4200\npan,1500\n")

total = 0
with open("ventas.txt", encoding="utf-8") as archivo:
    for linea in archivo:
        producto, valor = linea.strip().split(",")
        total += int(valor)

with open("reporte.txt", "w", encoding="utf-8") as archivo:
    archivo.write(f"Total del dia: {total}\n")

with open("reporte.txt", encoding="utf-8") as archivo:
    print(archivo.read().strip())
