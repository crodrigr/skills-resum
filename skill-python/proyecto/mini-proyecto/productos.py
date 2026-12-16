"""Operaciones sobre el inventario: un diccionario codigo -> producto."""


class StockInsuficiente(Exception):
    """Se quiere vender mas de lo que hay."""


def registrar(inventario, codigo, nombre, precio, stock):
    if precio <= 0 or stock < 0:
        raise ValueError("El precio debe ser mayor que 0 y el stock no puede ser negativo.")
    inventario[codigo] = {"nombre": nombre, "precio": precio, "stock": stock}


def vender(inventario, codigo, cantidad):
    """Descuenta el stock y devuelve el total de la venta."""
    producto = inventario[codigo]          # KeyError si no existe
    if cantidad <= 0:
        raise ValueError("La cantidad debe ser mayor que 0.")
    if cantidad > producto["stock"]:
        raise StockInsuficiente(f"Solo quedan {producto['stock']}.")
    producto["stock"] -= cantidad
    return producto["precio"] * cantidad
