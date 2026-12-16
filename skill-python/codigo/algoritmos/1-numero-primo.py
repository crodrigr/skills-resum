numero = 29
es_primo = numero > 1
divisor = 2

while es_primo and divisor * divisor <= numero:
    if numero % divisor == 0:
        es_primo = False
    divisor += 1

if es_primo:
    print(numero, "es primo")
else:
    print(numero, "no es primo")
