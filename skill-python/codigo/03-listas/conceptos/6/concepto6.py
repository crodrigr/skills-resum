punto = (4, 7)
x, y = punto
print(x, y)

correos = ["a@x.com", "b@x.com", "a@x.com"]
unicos = set(correos)
print(len(correos), len(unicos))
print(sorted(unicos))

lunes = {"ana", "luis"}
martes = {"luis", "sara"}
print(sorted(lunes & martes))   # en ambos
print(sorted(lunes | martes))   # en alguno
