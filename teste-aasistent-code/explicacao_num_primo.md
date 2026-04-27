# Explicação linha a linha do código `num_primos.py`

```python
def is_prime(n):
    if n <= 1:
        return False
    if n == 2:
        return True
    if n % 2 == 0:
        return False
    for i in range(3, int(n**0.5) + 1, 2):
        if n % i == 0:
            return False
    return True
```

1. `def is_prime(n):`
   - Define a função chamada `is_prime` que recebe um parâmetro `n`.
   - Este parâmetro representa o número que será verificado se é primo.

2. `    if n <= 1:`
   - Verifica se `n` é menor ou igual a 1.
   - Números menores ou iguais a 1 não são considerados primos.

3. `        return False`
   - Retorna `False` imediatamente quando `n` não é primo.

4. `    if n == 2:`
   - Verifica se `n` é igual a 2.
   - O número 2 é o menor número primo e o único primo par.

5. `        return True`
   - Retorna `True` porque 2 é primo.

6. `    if n % 2 == 0:`
   - Verifica se `n` é divisível por 2.
   - Isso testa se `n` é um número par maior que 2.

7. `        return False`
   - Retorna `False` porque qualquer número par maior que 2 não é primo.

8. `    for i in range(3, int(n**0.5) + 1, 2):`
   - Inicia um laço `for` para testar divisores ímpares de `n`.
   - Vai de 3 até a raiz quadrada de `n` (`int(n**0.5) + 1`), pulando de 2 em 2.
   - Testar até a raiz quadrada é suficiente para determinar primalidade.

9. `        if n % i == 0:`
   - Verifica se `n` é divisível pelo valor atual de `i`.
   - Se o resto da divisão for zero, então `n` tem um divisor além de 1 e ele mesmo.

10. `            return False`
    - Retorna `False` porque foi encontrado um divisor, então `n` não é primo.

11. `    return True`
    - Se nenhum divisor for encontrado no laço, retorna `True`.
    - Isso significa que `n` é primo.
