function vogais(texto) {
  const vogais = 'aeiou';
  let contador = 0;
  const textoMinusculo = texto.toLowerCase();

  for (let char of textoMinusculo) {
    if (vogais.includes(char)) {
      contador++;
    }
  }

  return contador;
}

module.exports = vogais;