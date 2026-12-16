numeros = [10, 20]
it = iter(numeros)

print(next(it))
print(next(it))
print(next(it, "no hay mas"))

try:
    next(it)
except StopIteration:
    print("Iterador agotado")
