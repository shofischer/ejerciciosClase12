/*Ejercicio 8: Rojo y Verde
Para este ejercicio vamos a generar dos funciones:
a) Una va a sumar los valores en la diagonal marcada en rojo.
b) La otra va a marcar los valores de la diagonal marcada en verde.
Ambas funciones deben devolver un resultado único. Rojo: 505
Verde 505
IMPORTANTE: Para hacer este ejercicio, tendrán que investigar sobre el
método “push” en los Arrays. ¡Este método lo veremos en las próximas
clases, pero si desean pueden investigarlo para resolver este desafío!*/

let matriz = [];
let contador = 1;

for (let i = 0; i < 10; i++) {
    let fila = [];
    for (let j = 0; j < 10; j++) {
        fila.push(contador);
        contador++;
    }
    matriz.push(fila);
}    
//console.log(matriz); para verificar si la matriz de 10x10 se generó correctamente

function sumaDiagonalRoja(matriz) {
    let suma = 0;
    for (let i = 0; i < matriz.length; i++) {
        suma += matriz[i][i];
    }
    return suma;
}

function sumaDiagonalVerde(matriz) {
    let suma = 0;
    for (let i = 0; i < matriz.length; i++) {
        suma += matriz[i][matriz.length - 1 - i];
    }
    return suma;
}

console.log(`La suma de la diagonal roja es: ${sumaDiagonalRoja(matriz)}`);
console.log(`La suma de la diagonal verde es: ${sumaDiagonalVerde(matriz)}`);