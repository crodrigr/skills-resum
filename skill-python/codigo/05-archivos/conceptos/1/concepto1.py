with open("saludo.txt", "w", encoding="utf-8") as archivo:
    archivo.write("Hola\nPython\n")

with open("saludo.txt", "r", encoding="utf-8") as archivo:
    contenido = archivo.read()

print(contenido)
print("Caracteres:", len(contenido))
