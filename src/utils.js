// formatea un numero como precio en pesos chilenos
export function formatoPrecio(valor) {
  return '$' + valor.toLocaleString('es-CL')
}
