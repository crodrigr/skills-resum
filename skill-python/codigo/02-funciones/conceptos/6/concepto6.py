def formatear(valor):
    """Devuelve el valor como dinero con 2 decimales."""
    return f"${valor:.2f}"


propina = 2500
total = 27500
por_persona = 13750

print("Propina:", formatear(propina))
print("Total:", formatear(total))
print("Cada persona:", formatear(por_persona))
