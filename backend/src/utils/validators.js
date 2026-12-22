function esIdValido(id) {
  return Number.isInteger(id) && id > 0;
}

function esTextoValido(texto) {
  return typeof texto === "string" && texto.trim() !== "";
}

function esFechaValida(fecha) {
  return typeof fecha === 'string' && !isNaN(new Date(fecha)) &&  /^\d{4}-\d{2}-\d{2}$/.test(fecha);
}

module.exports = {esFechaValida, esIdValido, esTextoValido};