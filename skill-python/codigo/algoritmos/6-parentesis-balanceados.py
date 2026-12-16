from collections import deque

PAREJAS = {")": "(", "]": "[", "}": "{"}


def balanceado(texto):
    pila = deque()
    for c in texto:
        if c in "([{":
            pila.append(c)
        elif c in PAREJAS:
            if not pila or pila.pop() != PAREJAS[c]:
                return False
    return not pila


print(balanceado("{[()]}"))
print(balanceado("([)]"))
print(balanceado("(("))
