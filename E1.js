const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingresa un número: ", (n) => {
  let N = parseInt(n);
  let suma = 0;

  for (let i = 1; i <= N; i++) {
    suma += i;
  }

  console.log(`La suma de 1 a ${N} es: ${suma}`);
  rl.close();
});
