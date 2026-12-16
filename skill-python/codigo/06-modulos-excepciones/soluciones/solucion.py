def leer_edad(texto):
    try:
        edad = int(texto)
        if edad < 0:
            raise ValueError
    except ValueError:
        return -1
    else:
        return edad


print(leer_edad("20"))
print(leer_edad("veinte"))
print(leer_edad("-3"))
