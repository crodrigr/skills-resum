suma = 0
pares = 0

for numero in range(1, 6):   # 1, 2, 3, 4, 5
    suma += numero
    if numero % 2 == 0:
        pares += 1
    print(f"numero={numero} suma={suma}")

print("Suma total:", suma)
print("Pares:", pares)
