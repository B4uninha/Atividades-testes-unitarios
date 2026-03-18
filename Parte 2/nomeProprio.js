function nomeProprio(nomeCompleto) {
  if (!nomeCompleto) return "";

  return nomeCompleto
    .split(' ') // Divide por espaços
    .filter(palavra => palavra.length > 0) // Remove espaços extras (opcional, mas boa prática)
    .map(palavra => {
      return palavra[0].toUpperCase() + palavra.slice(1).toLowerCase();
    })
    .join(' '); // Une novamente
}

module.exports = nomeProprio;