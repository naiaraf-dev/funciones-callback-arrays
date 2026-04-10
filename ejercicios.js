// ============================================================
// EJERCICIO 01 – Funciones y Arrays
// ============================================================

// 1) Crear una función que reciba dos parámetros y retorne un valor.
function sumarDosNumeros(a, b) {
  return a + b;
}
console.log("Ej 01-1:", sumarDosNumeros(3, 7));

// ------------------------------------------------------------

// 2) Crear una función que se llame calcularAreaCuadrado que reciba un parámetro
//    que sea el lado del cuadrado, calcule el área y la retorne.
function calcularAreaCuadrado(lado) {
  return lado * lado;
}
console.log("Ej 01-2:", calcularAreaCuadrado(5));

// ------------------------------------------------------------

// 3) Crear una función por declaración, puede hacer lo que quieras.
function saludar(nombre) {
  return `¡Hola, ${nombre}! Bienvenido a la materia backend.`;
}
console.log("Ej 01-3:", saludar("Maxi"));

// ------------------------------------------------------------

// 4) Crear una función lambda por expresión que se llame autosuma,
//    recibe un parámetro que es un array de números y retorna la suma
//    del total de los números (utilizar foreach para recorrer el array).
const autosuma = function (numeros) {
  let total = 0;
  numeros.forEach((n) => {
    total += n;
  });
  return total;
};
console.log("Ej 01-4:", autosuma([1, 2, 3, 4, 5]));

// ------------------------------------------------------------

// 5) Crear una función flecha (arrow function) que reciba un nombre,
//    el año de nacimiento, y retorne un string que diga:
//    "Hola -nombre- este año tenes o cumplis -numero- años"
const calcularEdad = (nombre, anioNacimiento) => {
  const anioActual = new Date().getFullYear();
  const edad = anioActual - anioNacimiento;
  return `Hola ${nombre}, este año tenés o cumplís ${edad} años`;
};
console.log("Ej 01-5:", calcularEdad("Lucía", 1998));

// ------------------------------------------------------------

// 6) Crear una función lambda que se llame inscribirAlumno,
//    que reciba un array de alumnos y un nombre,
//    que agregue al alumno en la última posición del array.
const inscribirAlumno = function (alumnos, nombre) {
  alumnos.push(nombre);
  return alumnos;
};
const listaAlumnos = ["Ana", "Carlos", "María"];
console.log("Ej 01-6:", inscribirAlumno(listaAlumnos, "Pedro"));

// ------------------------------------------------------------

// 7) Crear una función que se llame buscador, que reciba un array con
//    nombres de alumnos y un nombre a buscar, y diga si encuentra el
//    nombre en la lista.
function buscador(alumnos, nombreBuscado) {
  const encontrado = alumnos.includes(nombreBuscado);
  if (encontrado) {
    console.log(`El alumno "${nombreBuscado}" fue encontrado en la lista.`);
  } else {
    console.log(`El alumno "${nombreBuscado}" NO está en la lista.`);
  }
  return encontrado;
}
buscador(["Ana", "Carlos", "María", "Pedro"], "María");
buscador(["Ana", "Carlos", "María", "Pedro"], "Lucas");

// ============================================================
// EJERCICIO 02 – Callbacks
// ============================================================

// 1) Definir una función que se llame Calculadora, que reciba un array
//    de números, y una callback.
//    A) Pasarle por argumento una función arrow que realice la suma de los elementos del array.
//    B) Pasarle por argumento una función arrow que realice la resta de los elementos del array.
//    C) Pasarle por argumento una función arrow que realice la multiplicación de los elementos.
function Calculadora(numeros, callback) {
  return callback(numeros);
}

// A) Suma
const sumar = (numeros) => numeros.reduce((acc, n) => acc + n, 0);
console.log("Ej 02-1A (suma):", Calculadora([10, 5, 3], sumar));

// B) Resta
const restar = (numeros) => numeros.reduce((acc, n) => acc - n);
console.log("Ej 02-1B (resta):", Calculadora([10, 5, 3], restar));

// C) Multiplicación
const multiplicar = (numeros) => numeros.reduce((acc, n) => acc * n, 1);
console.log("Ej 02-1C (multiplicación):", Calculadora([10, 5, 3], multiplicar));

// ------------------------------------------------------------

// 2) Definir una función llamada agregarSiEstaEntreCeroYDiez,
//    que reciba un número y un array. La función debe validar si el número
//    es mayor o igual a cero y menor o igual a 10. En caso favorable,
//    debe agregarlo en la primera posición del array, caso contrario
//    debe arrojar un error. Debe retornar el array con el resultado.
function agregarSiEstaEntreCeroYDiez(numero, array) {
  if (numero >= 0 && numero <= 10) {
    array.unshift(numero);
    return array;
  } else {
    throw new Error(
      `El número ${numero} es inválido: debe estar entre 0 y 10.`
    );
  }
}

try {
  console.log("Ej 02-2 (válido):", agregarSiEstaEntreCeroYDiez(7, [3, 5]));
  console.log("Ej 02-2 (inválido):", agregarSiEstaEntreCeroYDiez(15, [3, 5]));
} catch (e) {
  console.error("Ej 02-2 error:", e.message);
}

// ------------------------------------------------------------

// 3) Definir una función similar a la del punto 2, pero que en vez de un número
//    reciba un array con números y valide si cada uno de los elementos cumple
//    con la condición de estar entre cero y diez. Debe retornar un array con
//    los números que cumplan la condición.
function filtrarEntreCeroYDiez(numeros) {
  return numeros.filter((n) => n >= 0 && n <= 10);
}
console.log("Ej 02-3:", filtrarEntreCeroYDiez([3, 15, -1, 7, 10, 0, 22]));

// ------------------------------------------------------------

// 4) Momento de creatividad! – Definir una función que reciba tres parámetros,
//    algo, y dos callbacks, que internamente las ejecute y realice algún procedimiento.
function procesarTexto(texto, callbackTransformar, callbackMostrar) {
  const textoTransformado = callbackTransformar(texto);
  callbackMostrar(textoTransformado);
}

const aMayusculas = (texto) => texto.toUpperCase();
const mostrarConBorde = (texto) => console.log(`Ej 02-4: >>> ${texto} <<<`);

procesarTexto("hola profe", aMayusculas, mostrarConBorde);

// ------------------------------------------------------------

// 5) Realizar una función que se llame validarIngreso, que reciba una edad
//    y una callback. Esta función debe validar por medio de un operador ternario
//    si puede ingresar o no (la condición es que sea mayor a 18 años).
//    El resultado del operador ternario se debe pasar como argumento a la
//    ejecución de la callback.
function validarIngreso(edad, callback) {
  const resultado = edad > 18 ? "Acceso permitido ✅" : "Acceso denegado ❌";
  callback(resultado);
}

const mostrarResultado = (mensaje) => console.log("Ej 02-5:", mensaje);

validarIngreso(20, mostrarResultado);
validarIngreso(15, mostrarResultado);