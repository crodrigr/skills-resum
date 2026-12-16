def cargar(ruta):
    try:
        with open(ruta, encoding="utf-8") as archivo:
            return archivo.read().split()
    except FileNotFoundError:
        print("No existe", ruta)
        return []


datos = cargar("fantasma.txt")
print("Elementos:", len(datos))
