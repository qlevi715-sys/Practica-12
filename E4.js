const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingresa un número: ", (n) => {
  let N = parseInt(n);

  for (let i = N; i >= 1; i--) {
    console.log(i);
  }

  rl.close();
});

rl.question("Ingresa un número: ", (n) => {
  let i = parseInt(n);

  while (i >= 1) {
    console.log(i);
    i--;
  }

  rl.close();
});

