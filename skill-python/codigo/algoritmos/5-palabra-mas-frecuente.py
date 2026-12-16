with open("texto.txt", "w", encoding="utf-8") as f:
    f.write("el sol y el mar\nel cielo\n")

frecuencia = {}
with open("texto.txt", encoding="utf-8") as f:
    for palabra in f.read().split():
        frecuencia[palabra] = frecuencia.get(palabra, 0) + 1

mas = max(frecuencia, key=frecuencia.get)
print(mas, frecuencia[mas])
