const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingresa un número: ", (n) => {
  let num = parseInt(n);
  let factorial = 1;

  for (let i = 1; i <= num; i++) {
    factorial *= i;
  }

  console.log(`El factorial de ${num} es: ${factorial}`);
  rl.close();
});
