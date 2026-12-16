colores = ["azul", "rojo", "azul", "verde"]

print("rojo" in colores)
print("negro" in colores)
print(colores.index("rojo"))
print(colores.count("azul"))

buscado = "negro"
if buscado in colores:
    print(colores.index(buscado))
else:
    print(buscado, "no esta")
