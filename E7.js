const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

let suma = 0, contador = 0;

function pedirCalificacion() {
  rl.question("Ingresa una calificación (negativa para salir): ", (n) => {
    let cal = parseFloat(n);

    if (cal >= 0) {
      suma += cal;
      contador++;
      pedirCalificacion();
    } else {
      if (contador > 0) {
        console.log(`Promedio: ${(suma / contador).toFixed(2)}`);
      } else {
        console.log("No se ingresaron calificaciones válidas.");
      }
      rl.close();
    }
  });
}

pedirCalificacion();
