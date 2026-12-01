# Ejercicios para prácticar lógica de programación

### Ejercicio: Three Numbers Product

Implementá una función `findThreeNumbers(arr)` que reciba un array de números enteros y devuelva **tres números del array cuyo producto sea exactamente 30**.

### **Requisitos**

1. Debés devolver un array con los tres números encontrados.
2. Los tres números deben pertenecer al array original.
3. No podés utilizar el mismo índice más de una vez.
4. Si no existe ninguna combinación que cumpla la condición, devolvé `null`.
5. No es necesario que los números sean consecutivos.

### **Ejemplos**

```js
findThreeNumbers([1, 2, 3, 5, 6]) 
// [1, 5, 6]

findThreeNumbers([2, 3, 4, 5, 7])
// [2, 3, 5]

findThreeNumbers([1, 2, 4, 8])
// null

findThreeNumbers([-2, -3, 5, 1])
// [-2, -3, 5]
```

### **Restricciones**

- No utilizar librerías externas.
- Intentá resolverlo utilizando estructuras de control y arrays.
- Primero buscá una solución que funcione; después analizá cómo optimizarla.

**Objetivo:** practicar bucles anidados, combinaciones de elementos y condiciones lógicas.

No incluyo pistas ni solución inicial.