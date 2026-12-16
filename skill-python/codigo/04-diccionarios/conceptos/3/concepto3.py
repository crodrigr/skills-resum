inventario = {"lapiz": 10, "borrador": 4, "regla": 7}

del inventario["borrador"]
cantidad = inventario.pop("lapiz")
print("Saque lapiz:", cantidad)
print(inventario.pop("tijeras", 0))
print(inventario.popitem())
print(inventario)
