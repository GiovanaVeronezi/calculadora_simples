import readline from "readline"

const ArmazenandoNumeros = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

ArmazenandoNumeros.question("Digite o primeiro número: ", (num1) => {

  ArmazenandoNumeros.question("Digite a operação (+, -, *, /): ", (operacao) => {

    ArmazenandoNumeros.question("Digite o segundo número: ", (num2) => {

      const a = Number(num1);
      const b = Number(num2);

      let resultado;

      switch (operacao) {
        case "+":
          resultado = a + b;
          break;

        case "-":
          resultado = a - b;
          break;

        case "*":
          resultado = a * b;
          break;

        case "/":
          if (b === 0) {
            console.log("Não é possível dividir por zero.");
            ArmazenandoNumeros.close();
            return;
          }
          resultado = a / b;
          break;

        default:
          console.log("Operação inválida.");
          rl.close();
          return;
      }

      console.log(`Resultado: ${resultado}`);

      ArmazenandoNumeros.close();
    });
  });
});