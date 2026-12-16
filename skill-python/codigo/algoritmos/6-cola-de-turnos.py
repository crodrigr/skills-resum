from collections import deque

cola = deque()
cola.append("Ana")
cola.append("Luis")
cola.appendleft("Urgencia: Sara")

while cola:
    print("Atiendo a", cola.popleft())
