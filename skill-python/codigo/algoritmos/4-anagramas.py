def contar(palabra):
    letras = {}
    for letra in palabra.lower():
        letras[letra] = letras.get(letra, 0) + 1
    return letras


def son_anagramas(a, b):
    return contar(a) == contar(b)


print(son_anagramas("roma", "amor"))
print(son_anagramas("casa", "saco"))
