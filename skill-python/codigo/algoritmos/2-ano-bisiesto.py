def es_bisiesto(anio):
    return (anio % 4 == 0 and anio % 100 != 0) or anio % 400 == 0


for anio in (2024, 1900, 2000, 2025):
    print(anio, es_bisiesto(anio))
