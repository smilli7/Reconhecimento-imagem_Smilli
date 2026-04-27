def calculate_statistics(numbers: list) -> tuple:
    """
    Calcula estatísticas de uma lista de números.
    
    Args:
        numbers: Lista de números para análise
        
    Returns:
        Tupla contendo (total, média, máximo, mínimo)
    """
    total = sum(numbers)
    average = total / len(numbers)
    maximum = max(numbers)
    minimum = min(numbers)
    
    return total, average, maximum, minimum


# Dados de entrada
numbers_list = [23, 7, 45, 2, 67, 12, 89, 34, 56, 11]

# Calcular estatísticas
total, average, maximum, minimum = calculate_statistics(numbers_list)

# Exibir resultados
print(f"Total: {total}")
print(f"Média: {average:.2f}")
print(f"Maior: {maximum}")
print(f"Menor: {minimum}")