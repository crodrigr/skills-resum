precio = 12000
cantidad = 3

subtotal = precio * cantidad
if subtotal >= 30000:
    descuento = subtotal * 0.10
else:
    descuento = 0
total = subtotal - descuento

print(f"Subtotal: ${subtotal:.0f}")
print(f"Descuento: ${descuento:.0f}")
print(f"Total: ${total:.0f}")
