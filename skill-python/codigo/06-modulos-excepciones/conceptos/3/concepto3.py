from collections import Counter, deque

votos = Counter(["a", "b", "a", "c", "a"])
print(votos["a"], votos["z"])
print(votos.most_common(1))

turnos = deque(["Ana", "Luis"])
turnos.append("Sara")
turnos.appendleft("Urgencia")
print(turnos.popleft())
print(list(turnos))
