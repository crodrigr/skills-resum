texto = "programacion en python"
conteo = {}

for letra in texto:
    if letra in "aeiou":
        conteo[letra] = conteo.get(letra, 0) + 1

print(conteo)
