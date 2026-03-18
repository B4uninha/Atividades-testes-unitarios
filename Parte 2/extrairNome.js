function extrairNome(email) {
  const indiceArroba = email.indexOf('@');

  if (indiceArroba === -1) {
    return email;
  }

  return email.slice(0, indiceArroba);
}

module.exports = extrairNome;