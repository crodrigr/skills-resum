contacto = {"nombre": "Ana", "telefono": "3001234567"}

print(contacto["nombre"])
print(contacto.get("correo"))
print(contacto.get("correo", "sin correo"))
print("telefono" in contacto)
print(len(contacto))
