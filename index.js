var nombre = "Yovanny Manuel";
var apellido = "Tatis Francisco";
var edad = "24";
var ciudad = "Puerto Plata";

console.log("Nombre:", nombre );
console.log("Apellido:",apellido);
console.log("Edad:", edad);
console.log("Ciudad:", ciudad);

/*Operaciones Matematicas */

var num1 = 10;
var num2 = 5;

console.log("Suma:", num1 + num2);
console.log("Resta:", num1 - num2);
console.log("Multiplicacion:", num1 + num2);
console.log("Division:", num1 / num2);

/*Conversor de Temperatura*/

var celsius = 30;
var fahrenheit = (celsius * 9/5) + 32;

console.log("Temperatura en Celsius:", celsius);
console.log(" Temperatura en Fahrenheit:", fahrenheit);

/*Calculo de Edad */

var actual = 2026;
var nacimiento = 2001;

console.log("Edad:", actual - nacimiento);

var edad = 15;

if (edad >= 18){
    console.log("Eres Mayor de edad");
}
else{
    console.log("Eres Menor de edad");
}

/*Sistema de Calificaciones */

var nota = 65;

console.log("Nota:", nota);

if (nota >= 90){console.log("Resultado: A");
}

else if (nota >= 80){
    console.log("Resultado: B");
}

else if (nota >= 70){
    console.log("Resultado: C");
}

else{
    console.log("Reprobado");
}

/*Dias de la Semana usando Switch */

var dia = 0;

switch (dia){
    case 1:
        console.log("Hoy es: Lunes"); break;
    
    case 2:
        console.log("Hoy es: Martes"); break;
    
    case 3:
        console.log("Hoy es: Miercoles"); break;
    
    case 4:
        console.log("Hoy es: Jueves"); break;    
    
    case 5:
        console.log("hoy es: Viernes"); break;
        
    case 6:
        console.log("Hoy es: Sabado"); break;
        
    case 7:
        console.log("Hoy es: Domingo"); break;
    
    default:
        console.log("Dia no Valido"); break;   
}

/*Ciclo Para Tabla de Multiplicar */

var numero = 5;

for (var i=1; i <= 10; i++){
    console.log(numero + "x" + i + "=" + (numero * i));
}

/*Numeros Pares */


for (var i=2; i <=100; i +=2){
    console.log(i);
}

/* programa de notas */

var notas = [85, 90, 78, 88,95];
var suma =0;

for (var i=0; i<notas.length; i++){
    suma += notas[i];
}

var promedio = suma / notas.length;

console.log("Promedio:" + promedio);

console.log("Notas:", notas);

if (promedio >= 70){
    console.log("Aprobado");
}else{
    console.log("Reprobado");
}