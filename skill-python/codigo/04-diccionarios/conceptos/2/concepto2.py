precios = {"pan": 1500}

precios["leche"] = 1200     # no existía: se agrega
precios["pan"] = 1800       # existía: se cambia
precios["pan"] += 100

print(precios)
