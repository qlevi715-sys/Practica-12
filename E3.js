const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let pares = 0, impares = 0, contador = 1;

function pedirNumero() {
  if (contador <= 10) {
    rl.question(`Número ${contador}: `, (n) => {
      let num = parseInt(n);
      if (num % 2 === 0) pares++;
      else impares++;
      contador++;
      pedirNumero();
    });
  } else {
    console.log(`Pares: ${pares}`);
    console.log(`Impares: ${impares}`);
    rl.close();
  }
}

pedirNumero();
