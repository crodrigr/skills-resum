base = {"tema": "claro", "idioma": "es"}
cambios = {"tema": "oscuro", "fuente": 14}

base.update(cambios)
print(base)

base.setdefault("idioma", "en")    # ya existe: no cambia
base.setdefault("sonido", True)    # no existe: la crea
print(base)
