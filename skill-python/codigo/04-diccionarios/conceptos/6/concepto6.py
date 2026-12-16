texto = "sol luna sol mar sol"

frecuencia = {}
for palabra in texto.split():
    frecuencia[palabra] = frecuencia.get(palabra, 0) + 1

print(frecuencia)
mas_usada = max(frecuencia, key=frecuencia.get)
print(mas_usada, frecuencia[mas_usada])
