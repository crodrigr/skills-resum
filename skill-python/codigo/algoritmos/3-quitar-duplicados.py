datos = [3, 1, 3, 2, 1]
vistos = set()
unicos = []

for x in datos:
    if x not in vistos:
        vistos.add(x)
        unicos.append(x)

print(unicos)
