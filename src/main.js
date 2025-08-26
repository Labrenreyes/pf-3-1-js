
export function addTwoNumbers(a, b) {
  console.log(a + b);
}
// Funciones matemáticas
function sumar(a, b) {
  return a + b;
}

function restar(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b === 0) {
    return "No se puede dividir entre 0";
  }
  return a / b;
}

// Pedir la operación
const operacion = prompt("¿Qué operación deseas hacer? (sumar, restar, multiplicar, dividir)");

// Pedir los números
const num1 = Number(prompt("Ingresa el primer número:"));
const num2 = Number(prompt("Ingresa el segundo número:"));

let resultado;

switch (operacion) {
  case "sumar":
    resultado = sumar(num1, num2);
    break;
  case "restar":
    resultado = restar(num1, num2);
    break;
  case "multiplicar":
    resultado = multiplicar(num1, num2);
    break;
  case "dividir":
    resultado = dividir(num1, num2);
    break;
  default:
    resultado = "Operación no válida";
}

console.log("Resultado:", resultado);