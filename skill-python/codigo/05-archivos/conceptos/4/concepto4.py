def registrar(mensaje):
    with open("bitacora.txt", "a", encoding="utf-8") as archivo:
        archivo.write(mensaje + "\n")


registrar("Inicio")
registrar("Venta: pan")
registrar("Cierre")

with open("bitacora.txt", encoding="utf-8") as archivo:
    print(archivo.read(), end="")
