valores = [50000, 65000, 80000]

# Imperativo: paso a paso
total = 0
for v in valores:
    total += v
print("Imperativo:", total)

# Orientado a objetos: datos y operaciones juntos
class Factura:
    def __init__(self, valores): self.valores = valores
    def total(self): return sum(self.valores)
print("Objetos:", Factura(valores).total())

# Funcional: se combinan funciones sin cambiar variables
from functools import reduce
print("Funcional:", reduce(lambda a, b: a + b, valores))
