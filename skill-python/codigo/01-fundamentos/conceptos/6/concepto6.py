intentos = 0
saldo = 100

while saldo > 0:
    saldo -= 30
    intentos += 1
    print(f"Retiro {intentos}: saldo {saldo}")
    if intentos == 10:
        break

print("Sin saldo despues de", intentos, "retiros")
