/*Ejercicio 9: Última aparición de un modelo de auto
Se está realizando el desarrollo de una aplicación para control de gastos.
Cada día, el usuario ingresa sus gastos cotidianos.
La idea es solo registrar el total de los gastos, al finalizar la jornada.
Para simplificar, vamos a considerar que todos los meses tienen cuatro
semanas.
Los gastos estarán en una matriz de 4x7, cada fila representa una semana
y cada columna un día. Es decir, fila 0, semana 1, fila 1, semana 2, etc.
Columna 0, día 1, columna 1, día 2, etcétera.
a) Lo que nos solicitan es dar el total de gastos en una semana.
Recordemos que cada fila representa una semana, es decir, si nos
indican semana 2 tenemos que sumar la fila 1 de la matriz. Recordar
que las matrices comienzan siempre en posición 0.
b) La aplicación también tendrá una parte de estadísticas, para esto nos
solicitan dar el total de un día en particular, por ejemplo del día 3, acá
también tengamos en cuenta lo que ocurre con las filas, ya que las
columnas también comienzan en 0.
c) Por último, es necesario tener el total de gastos realizados en el mes.
✔ Pregunta para pensar, ¿es lo mismo recorrer por filas o por columnas
para resolver este último punto?
d) Obtener cuál fue la semana que más gastos se realizaron. Indicar el
día que más gastos se realizaron.
✔ Posibles matrices para comprobar los resultados.
Día 1 Día 2 Día 3 Día 4 Día 5 Día 6 Día 7
Semana 1 1135
2500
900 1600
2800 3650
1100
Semana 2 1750 1890 1900 1300 898 1750
2800
Semana 3 1700 1150 1690 1900 1770
4500 2560
Semana 4 800 1250 1430 2100 1980 1270 950*/
const prompt = require('prompt-sync')();
const semanas = 4;
const dias = 7;

// esta matriz es la que da el ejercicio para corroborar
/*let gastos = [
  [1135, 2500, 900, 1600, 2800, 3650, 1100],
  [1750, 1890, 1900, 1300, 898, 1750, 2800],
  [1700, 1150, 1690, 1900, 1770, 4500, 2560],
  [800, 1250, 1430, 2100, 1980, 1270, 950]
];*/

// con este for el usuario puede ingresar los gastos de cada día de cada semana

let gastos = [];
for (let i = 0; i < semanas; i++) {
  gastos[i] = [];
  for (let j = 0; j < dias; j++) {
    let gastoDiario = prompt(`Ingrese el gasto de la semana ${i + 1}, día ${j + 1}: `);
    gastos[i][j] = parseFloat(gastoDiario);
  }
} 

//console.log(gastos); aca puedo visualizar los gastos ingresados
//a) calcular el gasto semanal pidiendole al usuario definir la semana
function totalGastosSemana(matriz, semana) {
    // semana: número de semana (1 a 4)
    let total = 0;
    let fila = semana - 1; // Ajustar porque el índice empieza en 0
    for (let j = 0; j < matriz[fila].length; j++) {
        total += matriz[fila][j];
    }
    return total;
}

let semana = parseInt(prompt("Ingrese el número de semana que quiera consultar los gastos (1 a 4): "));
console.log(`El total de gastos de la semana ${semana} es: ${totalGastosSemana(gastos, semana)}`);

//b) calcular el gasto de un día en particular pidiendole al usuario definir el día
function totalGastosDia(matriz, dia) {
    // dia: número de día (1 a 7)
    let total = 0;
    let columna = dia - 1; // Ajustar porque el índice empieza en 0
    for (let i = 0; i < matriz.length; i++) {
        total += matriz[i][columna];
    }
    return total;
}

let dia = parseInt(prompt("Ingrese el número de día que quiera consultar los gastos del mes (1 a 7): "));
console.log(`El total de gastos en el mes para el día ${dia} es: ${totalGastosDia(gastos, dia)}`);

//c) calcular el gasto total del mes
/*✔ Pregunta para pensar, ¿es lo mismo recorrer por filas o por columnas
para resolver este último punto?*/
// la suma es conmutativa, en este caso no importa si recorremos por filas o por columnas
//como ejemplo creo dos funciones, una recorriendo por filas y otra por columnas
function totalGastosMes(gastos) {
    let total = 0;
    for (let i = 0; i < gastos.length; i++) {
        for (let j = 0; j < gastos[i].length; j++) {
            total += gastos[i][j];
        }
    }
    return total;
}
function totalGastosMes2(gastos) {
    let total = 0;
    for (let j = 0; j < gastos[0].length; j++) {
        for (let i = 0; i < gastos.length; i++) {
            total += gastos[i][j];
        }
    }
    return total;
}
console.log(`El total de gastos del mes es: ${totalGastosMes(gastos)}`);
console.log(`El total de gastos del mes es: ${totalGastosMes2(gastos)}`);

//d) Obtener cuál fue la semana que más gastos se realizaron. Indicar el
//día que más gastos se realizaron.

function semanaConMasGastos(matriz) {
    let maxSemana = 0;
    let maxGasto = 0;
    for (let i = 0; i < matriz.length; i++) {
        let totalSemana = totalGastosSemana(matriz, i + 1);
        if (totalSemana > maxGasto) {
            maxGasto = totalSemana;
            maxSemana = i + 1;
        }
    }
    return maxSemana;
}

console.log(`La semana con más gastos fue la semana ${semanaConMasGastos(gastos)}`);

/* por si piden tambien se puede calcular el dia con mas gastosfunction diaConMasGastos(matriz) {
    let maxDia = 0;
    let maxGasto = 0;
    for (let j = 0; j < dias; j++) {
        let totalDia = totalGastosDia(matriz, j + 1);
        if (totalDia > maxGasto) {
            maxGasto = totalDia;
            maxDia = j + 1;
        }
    }
    return maxDia;
}
    console.log(`El día con más gastos fue el día ${diaConMasGastos(gastos)}`);
*/