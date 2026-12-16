actual, siguiente = 0, 1

for i in range(10):
    print(actual, end=" ")
    actual, siguiente = siguiente, actual + siguiente

print()
