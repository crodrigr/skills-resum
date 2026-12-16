"""Guarda y carga el inventario en un archivo de texto."""


def cargar(ruta):
    inventario = {}
    try:
        with open(ruta, encoding="utf-8") as archivo:
            for linea in archivo:
                codigo, nombre, precio, stock = linea.strip().split(";")
                inventario[codigo] = {"nombre": nombre, "precio": float(precio), "stock": int(stock)}
    except FileNotFoundError:
        pass                               # primera vez: inventario vacio
    return inventario


def guardar(ruta, inventario):
    with open(ruta, "w", encoding="utf-8") as archivo:
        for codigo, p in inventario.items():
            archivo.write(f"{codigo};{p['nombre']};{p['precio']};{p['stock']}\n")
