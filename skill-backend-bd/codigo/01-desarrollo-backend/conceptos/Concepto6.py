CITAS = []                                  # datos

def guardar(hora): CITAS.append(hora)       # capa de datos

def reservar(hora):                         # capa de negocio
    if hora in CITAS:
        return 409
    guardar(hora)
    return 201

def atender(peticion):                      # capa de presentación
    codigo = reservar(peticion["hora"])
    print(peticion["hora"], "->", codigo)

atender({"hora": "08:00"})
atender({"hora": "08:00"})
