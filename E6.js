const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let suma = 0;

function pedirNumero() {
  rl.question("Ingresa un número : ", (n) => {
    let num = parseInt(n);
    if (num < 0) {
      console.log(`La suma total es: ${suma}`);
      rl.close();
    } else {
      suma += num;
      pedirNumero();
    }
  });
}

pedirNumero();

