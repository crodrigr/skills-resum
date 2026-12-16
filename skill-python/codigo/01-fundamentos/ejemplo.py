total = 24000.0
personas = 3
propina = 10

if total >= 20000:
    descuento = total * 0.05
else:
    descuento = 0

final = total - descuento + total * propina / 100

for persona in range(1, personas + 1):
    print(f"Persona {persona} paga ${final / personas:.2f}")

print(f"Descuento: ${descuento:.2f}")
print(f"Total: ${final:.2f}")
