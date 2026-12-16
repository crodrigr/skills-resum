def primero_unico(texto):
    conteo = {}
    for letra in texto:
        conteo[letra] = conteo.get(letra, 0) + 1
    for letra in texto:
        if conteo[letra] == 1:
            return letra
    return None


print(primero_unico("aabccbdee"))
