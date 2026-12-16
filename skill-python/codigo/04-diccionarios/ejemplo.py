inventario = {"lapiz": 10, "regla": 5}

inventario["borrador"] = 8
inventario["lapiz"] -= 3

producto = "tijeras"
if producto in inventario:
    print(inventario[producto])
else:
    print(producto, "no existe")

for nombre, cantidad in sorted(inventario.items()):
    print(f"{nombre}: {cantidad}")

print("Unidades:", sum(inventario.values()))
