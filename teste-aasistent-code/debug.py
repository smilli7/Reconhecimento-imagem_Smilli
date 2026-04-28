def calcular_media(numeros):
    if not numeros:
        return 0  # Evitar divisão por zero
    soma = 0
    for numero in numeros:
        soma += numero
    media = soma / len(numeros)
    return media

def encontrar_maior(numeros):
    if not numeros:
        return None  # Lista vazia
    maior = numeros[0]
    for numero in numeros:
        if numero > maior:
            maior = numero
    return maior

def contar_pares(numeros):
    contador = 0
    for numero in numeros:
        if numero % 2 == 0:
            contador += 1
    return contador

# Código principal
lista_numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

print("Média:", calcular_media(lista_numeros))
print("Maior:", encontrar_maior(lista_numeros))
print("Pares:", contar_pares(lista_numeros))

# Teste com lista vazia
resultado = calcular_media([])
print("Média de lista vazia:", resultado)