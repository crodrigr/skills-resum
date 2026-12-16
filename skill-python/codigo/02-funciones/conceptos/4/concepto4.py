def cobrar(monto, propina=10):
    return monto + monto * propina / 100


print(cobrar(20000))
print(cobrar(20000, 15))
print(cobrar(20000, propina=0))
