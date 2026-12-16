VALORES = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}


def a_entero(romano):
    total = 0
    for i, letra in enumerate(romano):
        valor = VALORES[letra]
        if i + 1 < len(romano) and valor < VALORES[romano[i + 1]]:
            total -= valor
        else:
            total += valor
    return total


print(a_entero("XIV"))
print(a_entero("MCMXC"))
