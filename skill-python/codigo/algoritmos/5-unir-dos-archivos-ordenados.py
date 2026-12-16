def guardar(ruta, numeros):
    with open(ruta, "w", encoding="utf-8") as f:
        for n in numeros:
            f.write(f"{n}\n")


def leer(ruta):
    with open(ruta, encoding="utf-8") as f:
        return [int(linea) for linea in f]


guardar("a.txt", [1, 4, 9])
guardar("b.txt", [2, 3, 10, 12])

a, b = leer("a.txt"), leer("b.txt")
i = j = 0
union = []
while i < len(a) and j < len(b):
    if a[i] <= b[j]:
        union.append(a[i])
        i += 1
    else:
        union.append(b[j])
        j += 1
union += a[i:] + b[j:]

guardar("union.txt", union)
print(leer("union.txt"))
