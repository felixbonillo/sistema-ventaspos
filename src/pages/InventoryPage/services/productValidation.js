/**
 * Valida los datos de un producto antes de guardarlo.
 * Retorna un string con el mensaje de error o null si todo está correcto.
 */
export const validateProduct = (product) => {
  if (!product.name || product.name.trim() === "") {
    return "El nombre del producto es obligatorio";
  }

  // Convertir a número para validar, en caso de que aún sean strings del input.
  const price = parseFloat(product.priceUSD);
  const stock = parseInt(product.stock, 10);

  if (isNaN(price) || price < 0) {
    return "El precio debe ser un número válido y no puede ser negativo";
  }

  if (isNaN(stock) || stock < 0) {
    return "El stock debe ser un número entero válido y no puede ser negativo";
  }

  // Si pasa todas las validaciones
  return null;
};
