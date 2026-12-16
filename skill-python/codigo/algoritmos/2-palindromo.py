def es_palindromo(texto):
    limpio = texto.lower().replace(" ", "")
    reves = ""
    for letra in limpio:
        reves = letra + reves
    return limpio == reves


print(es_palindromo("Anita lava la tina"))
print(es_palindromo("Python"))
