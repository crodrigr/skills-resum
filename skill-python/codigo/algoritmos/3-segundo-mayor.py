datos = [10, 40, 25, 40, 5]
primero = segundo = None

for x in datos:
    if primero is None or x > primero:
        primero, segundo = x, primero
    elif x != primero and (segundo is None or x > segundo):
        segundo = x

print(segundo)
