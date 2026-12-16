tareas = ["leer"]

tareas.append("programar")
tareas.insert(0, "desayunar")
print(tareas)

tareas.remove("leer")
ultima = tareas.pop()
print("Saque:", ultima)
print(tareas)
