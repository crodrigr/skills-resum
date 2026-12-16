nombre = input("Nombre: ")
horas = int(input("Horas de estudio: "))
valor = float(input("Valor por hora: "))

total = horas * valor
print(f"{nombre} paga ${total:.2f}")
