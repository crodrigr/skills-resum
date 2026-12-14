citas = ["08:00"]

def backend(hora):                      # reglas y datos
    if hora in citas:
        return "rechazada: hora ocupada"
    citas.append(hora)
    return "reservada"

def frontend(hora):                     # pantalla
    print("Se pide la cita de las", hora, "->", backend(hora))

frontend("08:00")
frontend("09:00")
